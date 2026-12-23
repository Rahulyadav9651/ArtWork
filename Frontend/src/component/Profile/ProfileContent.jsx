
import React, { useEffect, useState, useRef } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  Pencil,
  X,
  Save,
  Trash2,
  Upload,
  Camera,
} from "lucide-react";
import Cropper from "react-easy-crop";
import toast from "react-hot-toast";

import {
  updateProfile,
  userImg,
  deleteUserImg,
} from "../../services/opertions/authAPI";

const inputClass =
  "mt-1 w-full rounded-lg border border-[#51445F] bg-[#211C2D] px-3 py-2 text-sm text-[#F4EAF7] outline-none transition focus:border-[#B89ACB] focus:ring-2 focus:ring-[#B89ACB]/20";

const fields = [
  { label: "First Name", name: "firstName" },
  { label: "Email", name: "email", disabled: true },
  { label: "Last Name", name: "lastName" },
  {
    label: "Profession",
    name: "profession",
    disabled: true,
    fixedValue: "Artist",
  },
];

// Convert selected crop area into JPEG Blob
const getCroppedImage = async (imageSrc, pixelCrop) => {
  const image = new Image();
  image.src = imageSrc;

  await new Promise((resolve, reject) => {
    image.onload = resolve;
    image.onerror = reject;
  });

  const canvas = document.createElement("canvas");
  const ctx = canvas.getContext("2d");

  canvas.width = pixelCrop.width;
  canvas.height = pixelCrop.height;

  ctx.drawImage(
    image,
    pixelCrop.x,
    pixelCrop.y,
    pixelCrop.width,
    pixelCrop.height,
    0,
    0,
    pixelCrop.width,
    pixelCrop.height
  );

  return new Promise((resolve, reject) => {
    canvas.toBlob(
      (blob) => {
        if (!blob) {
          reject(new Error("Image cropping failed"));
          return;
        }
        resolve(blob);
      },
      "image/jpeg",
      0.92
    );
  });
};

const ProfileContent = () => {
  const dispatch = useDispatch();

  const { user } = useSelector((state) => state.profile);
  const { token } = useSelector((state) => state.auth);

  const fileRef = useRef(null);

  const [isEditing, setIsEditing] = useState(false);
  const [loading, setLoading] = useState(false);

  const [formData, setFormData] = useState({
    firstName: user?.firstName || "",
    lastName: user?.lastName || "",
    email: user?.email || "",
  });

  // Profile image states
  const [image, setImage] = useState(null);
  const [preview, setPreview] = useState(user?.image || "");

  // Cropper states
  const [showCropper, setShowCropper] = useState(false);
  const [crop, setCrop] = useState({ x: 0, y: 0 });
  const [zoom, setZoom] = useState(1);
  const [croppedAreaPixels, setCroppedAreaPixels] = useState(null);

  // Sync profile details
  useEffect(() => {
    if (user) {
      setFormData({
        firstName: user.firstName || "",
        lastName: user.lastName || "",
        email: user.email || "",
      });

      setPreview(user.image || "");
    }
  }, [user]);

  // Clean up temporary image URLs
  useEffect(() => {
    return () => {
      if (preview?.startsWith("blob:")) {
        URL.revokeObjectURL(preview);
      }
    };
  }, [preview]);

  if (!user) return null;

  // Personal details
  const changeHandler = (e) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleCancel = () => {
    setFormData({
      firstName: user.firstName || "",
      lastName: user.lastName || "",
      email: user.email || "",
    });

    setIsEditing(false);
  };

  const handleSave = async () => {
    if (
      !formData.firstName.trim() ||
      !formData.lastName.trim()
    ) {
      toast.error("First name and last name are required");
      return;
    }

    setLoading(true);

    try {
      const success = await dispatch(
        updateProfile(
          {
            firstName: formData.firstName.trim(),
            lastName: formData.lastName.trim(),
          },
          token
        )
      );

      if (success) {
        setIsEditing(false);
      }
    } catch (error) {
      console.error("PROFILE UPDATE ERROR:", error);
    } finally {
      setLoading(false);
    }
  };

  // Select image and open cropper
  const handleImageChange = (e) => {
    const file = e.target.files?.[0];

    if (!file) return;

    const allowedTypes = [
      "image/jpeg",
      "image/png",
      "image/webp",
    ];

    if (!allowedTypes.includes(file.type)) {
      toast.error("Please select JPG, PNG or WebP image.");
      e.target.value = "";
      return;
    }

    if (file.size > 5 * 1024 * 1024) {
      toast.error("Image size must be below 5 MB.");
      e.target.value = "";
      return;
    }

    const imageUrl = URL.createObjectURL(file);

    setImage(file);
    setPreview(imageUrl);

    setCrop({ x: 0, y: 0 });
    setZoom(1);
    setCroppedAreaPixels(null);
    setShowCropper(true);

    // Allows selecting the same image again
    e.target.value = "";
  };

  // Upload cropped image
  const handleCropUpload = async () => {
    if (!preview || !croppedAreaPixels) {
      toast.error("Please select an image crop.");
      return;
    }

    setLoading(true);

    try {
      const croppedBlob = await getCroppedImage(
        preview,
        croppedAreaPixels
      );

      const croppedFile = new File(
        [croppedBlob],
        "profile-image.jpg",
        { type: "image/jpeg" }
      );

      const response = await dispatch(
        userImg(croppedFile, token)
      );

      if (response?.success) {
        setImage(croppedFile);
        setPreview(URL.createObjectURL(croppedBlob));
        setShowCropper(false);
        setCroppedAreaPixels(null);
      }
    } catch (error) {
      console.error("IMAGE UPLOAD ERROR:", error);
      toast.error("Failed to upload profile image.");
    } finally {
      setLoading(false);
    }
  };

  // Cancel cropping
  const handleCropCancel = () => {
    setShowCropper(false);
    setImage(null);
    setCroppedAreaPixels(null);

    // Restore existing profile image
    setPreview(user.image || "");
  };

  // Remove profile image
  const handleRemove = async () => {
    if (!preview) {
      toast.error("No profile image to remove.");
      return;
    }

    setLoading(true);

    try {
      const response = await dispatch(deleteUserImg(token));

      if (response?.success) {
        setImage(null);
        setPreview("");
      }
    } catch (error) {
      console.error("REMOVE IMAGE ERROR:", error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="w-full max-w-5xl text-[#F4EAF7]">

      {/* Page heading */}
      <p className="text-sm font-medium uppercase tracking-widest">
        Your Creative Space
      </p>

      <div className="mt-1.5 rounded-xl bg-[#292334] p-4">
        <h1 className="text-3xl font-bold sm:text-4xl">
          My Profile
        </h1>

        <p className="mt-1 text-[#F4EAF7]/80">
          Manage your artist identity.
        </p>
      </div>

      {/* Profile summary */}
      <div className="mt-4 flex flex-col items-center gap-5 rounded-2xl bg-[#211C2D] p-4 sm:flex-row sm:gap-5 sm:p-6">

  {/* Avatar */}
  <div className="relative flex h-24 w-24 shrink-0 items-center justify-center rounded-full bg-[#B89ACB] text-3xl font-semibold uppercase sm:h-27 sm:w-27 sm:text-5xl">

    {preview ? (
      <img
        src={preview}
        alt="Profile"
        className="h-full w-full rounded-full object-cover"
      />
    ) : (
      <>
        {user.firstName?.[0]}
        {user.lastName?.[0]}
      </>
    )}

    <button
      type="button"
      onClick={() => fileRef.current?.click()}
      disabled={loading}
      className="absolute bottom-0 right-0 flex h-10 w-10 items-center justify-center rounded-full bg-[#F5F0FA] text-[#251F33] transition hover:bg-[#A9A1B5] disabled:opacity-50"
    >
      <Camera size={21} />
    </button>

    <input
      ref={fileRef}
      type="file"
      accept="image/png,image/jpeg,image/webp"
      onChange={handleImageChange}
      className="hidden"
    />
  </div>

  {/* User information */}
  <div className="min-w-0 w-full flex-1 text-center sm:w-auto sm:text-left">
    <h2 className="truncate text-xl font-medium sm:text-2xl lg:text-3xl">
      {user.firstName} {user.lastName}
    </h2>

    <p className="text-xs font-medium">
      Artist &amp; Creator
    </p>

    <p className="mt-1 text-sm sm:text-base lg:text-lg">
      Creating art, sharing inspiration.
    </p>
  </div>

  {/* Image actions */}
  <div className="flex w-full min-w-0 flex-col items-center gap-4 border-t border-[#B89ACB]/60 pt-5 sm:w-auto sm:shrink-0 sm:flex-row sm:items-center sm:gap-5 sm:border-l sm:border-t-0 sm:py-2 sm:pl-4 sm:pt-2 lg:pl-6">

  <div className="w-full min-w-0">
    <h3 className="text-center font-semibold text-[#F5F0FA] sm:text-left">
      Update Profile Image
    </h3>

    <p className="mt-2 text-center text-sm text-[#A9A1B5] sm:text-left">
      JPG, PNG or WebP (Max 5 MB)
    </p>

    <div className="mt-3 flex w-full flex-col items-center justify-center gap-3 sm:flex-row sm:flex-wrap sm:justify-start">

      <button
        type="button"
        onClick={() => fileRef.current?.click()}
        disabled={loading}
        className="flex w-full max-w-[180px] cursor-pointer items-center justify-center gap-2 rounded-xl bg-[#804DA9] px-4 py-2.5 text-sm font-medium text-white transition hover:bg-[#9561BD] disabled:opacity-50 sm:w-auto sm:px-5 sm:text-base"
      >
        <Upload size={18} />
        Upload Image
      </button>

      <button
        type="button"
        onClick={handleRemove}
        disabled={loading || !preview}
        className="flex w-full max-w-[180px] cursor-pointer items-center justify-center gap-2 rounded-xl border border-[#A99AB8] px-4 py-2.5 text-sm text-[#F5F0FA] transition hover:bg-[#332B40] disabled:cursor-not-allowed disabled:opacity-50 sm:w-auto sm:px-5 sm:text-base"
      >
        <Trash2 size={18} />
        Remove
      </button>

    </div>
  </div>
</div>


</div>

      {/* Personal details */}
      <div className="mt-6 rounded-2xl border border-[#51445F] bg-[#30283E] p-5 sm:p-6">

        <div className="flex items-center justify-between">
          <h2 className="font-serif text-xl font-bold">
            Personal Details
          </h2>

          {!isEditing ? (
            <button
              type="button"
              onClick={() => setIsEditing(true)}
              className="flex cursor-pointer items-center gap-2 rounded-md px-2 py-1 text-base transition hover:bg-white/10"
            >
              <Pencil size={15} />
              Edit
            </button>
          ) : (
            <div className="flex gap-2">

              <button
                type="button"
                onClick={handleCancel}
                disabled={loading}
                className="flex cursor-pointer items-center gap-2 rounded-lg px-3 py-2 text-sm text-[#D9A3B4] transition hover:bg-white/10 disabled:opacity-50"
              >
                <X size={15} />
                Cancel
              </button>

              <button
                type="button"
                onClick={handleSave}
                disabled={loading}
                className="flex cursor-pointer items-center gap-2 rounded-lg bg-[#B89ACB] px-4 py-2 text-sm font-semibold text-[#211C2D] transition hover:bg-[#CDB4DD] disabled:cursor-not-allowed disabled:opacity-50"
              >
                <Save size={15} />
                {loading ? "Saving..." : "Save"}
              </button>

            </div>
          )}
        </div>

        {/* Fields */}
        <div className="mt-5 grid grid-cols-1 gap-x-6 gap-y-5 sm:grid-cols-2">

          {fields.map((field) => {
            const value =
              field.fixedValue ?? formData[field.name];

            return (
              <div key={field.name} className="min-w-0">

                <label
                  htmlFor={field.name}
                  className="text-sm text-[#F4EAF7]/60"
                >
                  {field.label}
                </label>

                {isEditing && !field.disabled ? (
                  <input
                    id={field.name}
                    type="text"
                    name={field.name}
                    value={value}
                    onChange={changeHandler}
                    className={inputClass}
                  />
                ) : (
                  <p className="mt-2 break-words text-sm font-medium">
                    {value || "Not provided"}
                  </p>
                )}

              </div>
            );
          })}

        </div>
      </div>

      {/* Image cropper modal */}
      {showCropper && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/80 p-4">

          <div className="w-full max-w-lg rounded-2xl border border-[#51445F] bg-[#1D1A2B] p-5 shadow-2xl">

            <h2 className="mb-5 text-xl font-semibold text-white">
              Crop Profile Image
            </h2>

            {/* Cropper area */}
            <div className="relative h-80 w-full overflow-hidden rounded-xl bg-black">

              <Cropper
                image={preview}
                crop={crop}
                zoom={zoom}
                aspect={1}
                cropShape="round"
                showGrid={false}
                onCropChange={setCrop}
                onZoomChange={setZoom}
                onCropComplete={(_, croppedPixels) =>
                  setCroppedAreaPixels(croppedPixels)
                }
              />

            </div>

            {/* Zoom control */}
            <div className="mt-5">
              <label className="mb-2 block text-sm text-[#A9A1B5]">
                Zoom
              </label>

              <input
                type="range"
                min={1}
                max={3}
                step={0.1}
                value={zoom}
                onChange={(e) =>
                  setZoom(Number(e.target.value))
                }
                className="w-full accent-[#804DA9]"
              />
            </div>

            {/* Crop actions */}
            <div className="mt-6 flex justify-end gap-3">

              <button
                type="button"
                onClick={handleCropCancel}
                disabled={loading}
                className="rounded-lg border border-[#51445F] px-5 py-2 text-white transition hover:bg-[#332B40] disabled:opacity-50"
              >
                Cancel
              </button>

              <button
                type="button"
                onClick={handleCropUpload}
                disabled={loading || !croppedAreaPixels}
                className="rounded-lg bg-[#804DA9] px-5 py-2 font-medium text-white transition hover:bg-[#9561BD] disabled:cursor-not-allowed disabled:opacity-50"
              >
                {loading ? "Uploading..." : "Crop & Upload"}
              </button>

            </div>
          </div>
        </div>
      )}

    </div>
  );
};

export default ProfileContent;
