import express from "express"
import User from "../models/user.js"
import OTP from "../models/OTP.js"
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import otpGenerator from "otp-generator";
import { passwordUpdated } from "../utils/mailTemplate/passwordChange.js";
import mailSender from "../utils/mailSender.js";
import Artwork from "../models/artWork.js";
import Comment from "../models/comment.js";
import { uploadImageToCloudinary } from "../utils/mailTemplate/imageUploader.js";
import artWork from "../models/artWork.js";
import { cloudinary } from "../config/cloudinary.js";


export const Signup= async (req, res)=>{

try{
// Destructure fields from the request body
const {firstName, lastName, email, password,confirmPassword, otp}= req.body;
//check all the request are their or not
if(!firstName || !lastName || !email || !password || !confirmPassword || !otp){
    return res.status(401).json({
        success:false,
        message:"All the field are required"
    })
}
//check password match or not
if(password!==confirmPassword){

    return res.status(401).json({
        success:false,
        message:"Paassword Does not match. Please try again."
    })

}

//check user already  existing or not
const existUser= await User.findOne({email});
if(existUser){
    return res.status(401).json({
        success:false,
        message:"You are a register User.Please Login"
    })
}


//find most recent otp
const  response= await OTP.find({email}).sort({createdAt:-1}).limit(1)
console.log(response);
if (response.length === 0) {
			// OTP not found for the email
			return res.status(400).json({
				success: false,
				message: "The OTP is not valid",
			});
		} else if (otp !== response[0].otp) {
			// Invalid OTP
			return res.status(400).json({
				success: false,
				message: "The OTP is not valid",
			});
		}
//hashpassword
const hashPassword= await bcrypt.hash(password,10)

//create Entry
const user= await User.create({
    firstName,
    lastName,
    email,
    password:hashPassword,
    // image:`https://api.dicebear.com/5.x/initials/svg?seed=${firstName} ${lastName}`

})

return res.status(200).json({
    success:true,
    message:"User registered Successfully"

})

}
catch(error){
console.error(error)
return res.status(501).json({
    success:false,
    message:"User can not be register.Please try again."
})

}



};



export const login= async (req, res)=>{

    try{
        //Destructure all the details
const {email, password}= req.body;

//validation of details
if(!email || !password){
    return res.status(401).json({
        success:false,
        message:"All the field are required."
    })
}
//find user provided user
const user= await User.findOne({email})
if(!user){
    return res.status(401).json({
        success:false,
        message:"User is not Found.Please Signup"
    })
}

//password validation
if ( await  bcrypt.compare(password, user.password)){

    //generate JWT Token
const token= jwt.sign(
    {email:user.email, id:user._id},
    process.env.JWT_SECRET,
    {
        expiresIn:"7d"
    }

)

//save token in db
user.token= token
user.password= undefined

//set cookies
const options = {
				expires: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000),
				httpOnly: true,
			};

            res.cookie("token",token,options,).status(200).json({
                success:true,
                message:"User Login Succes",
                token,
                user
            })

}
else{
return res.status(401).json({
				success: false,
				message: `Password is incorrect`,
			});

}



    }
    catch(error){
console.error(error);
		// Return 500 Internal Server Error status code with error message
		return res.status(500).json({
			success: false,
			message: `Login Failure Please Try Again`,
		});

    }


}


export const sendOtp= async (req, res)=>{

    try{
        //extract value
        const {email}= req.body;
if(!email){
    return res.status(403).json({
        success:false,
        message:"Email filed can not be empty."
    })
}
        //find user provided email
        const checkUserPresent= await User.findOne({email})
if(checkUserPresent){

    res.status(403).json({
        success:false,
        message:"You are already registered User"
    })
}

const otp= otpGenerator.generate(6,{
    upperCaseAlphabets:false,
    lowerCaseAlphabets:false,
    specialChars:false
})

const otpbody= OTP.create({email,otp});
console.log(otp);
return res.status(201).json({
    success:true,
    message:"Otp send Successfully",
    otp
})

    }

    catch(error){
console.log(error.message);
		return res.status(500).json({ success: false, error: error.message });


    }



}


// Controller for Changing Password

export const changePassword= async(req, res)=>{
    try{
//find uer details
const userDetails= await User.findById(req.user.id);

//Destructure oldpassword, currentpassword, confirmpassword

const {oldPassword,newPassword,confirmPassword}= req.body;

//validate old password
const isPasswordMatch= await bcrypt.compare(oldPassword,userDetails.password);

if(!isPasswordMatch){

    return res.status(401).json({
        success:false,
        message:"The password is incorrect"
    })
}
// Match new password and confirm new password
if(newPassword!==confirmPassword){
    return res.status(401).json({
        success:false,
        message:"Password and confirm password does not match"
    })
}

//updatePassword
const encryptedPassword= await bcrypt.hash(newPassword,10);
const updatedUserDetails= await User.findByIdAndUpdate(
    req.user.id,
    {password:encryptedPassword},
    {new: true}

)

//Send notification Email
//PENDING
// try{
// const emailResponse= await mailSender(
//     updatedUserDetails.email,
//     passwordUpdated(updatedUserDetails.email,`Password updated successfully for ${updatedUserDetails.firstName} ${updatedUserDetails.lastName}`)
// )
// console.log("Email sent successfully:", emailResponse.response);
// }
// catch(error){

// console.error("Error occurred while sending email:", error);
// 			return res.status(500).json({
// 				success: false,
// 				message: "Error occurred while sending email",
// 				error: error.message,
// 			});

// }

// Return success response
		return res.status(200).json(
            { success: true, message: "Password updated successfully" });



    }

    catch(error){
        console.error("Error occurred while changing password:", error);
			return res.status(500).json({
				success: false,
				message: "Error occurred while changing Password",
				error: error.message,
			});
    }
}



export const editProfile = async (req, res) => {
  try {
    const userId = req.user._id;
    const { firstName, lastName } = req.body;

    // Validate fields
    if (!firstName?.trim() || !lastName?.trim()) {
      return res.status(400).json({
        success: false,
        message: "First name and last name are required",
      });
    }

    // Update user
    const updateUser = await User.findByIdAndUpdate(
      userId,
      {
        $set: {
          firstName: firstName.trim(),
          lastName: lastName.trim(),
        },
      },
      {
        new: true,
        runValidators: true,
      }
    ).select("-password");

    if (!updateUser) {
      return res.status(404).json({
        success: false,
        message: "User not found",
      });
    }

    return res.status(200).json({
      success: true,
      message: "Profile updated successfully",
      user: updateUser,
    });

  } catch (error) {
    console.error("EDIT PROFILE ERROR:", error);

    return res.status(500).json({
      success: false,
      message: "Profile could not be updated. Please try again.",
    });
  }
};



export const deleteUser = async (req, res) => {
  try {
    // Get authenticated user's ID
    const userId = req.user._id;

    // Find user
    const user = await User.findById(userId);

    if (!user) {
      return res.status(404).json({
        success: false,
        message: "User not found",
      });
    }

    // Find all artwork uploaded by this user
    const artworks = await Artwork.find({ artist: userId })
      .select("_id imagePublicId");

    // Get artwork IDs
    const artworkIds = artworks.map((art) => art._id);

    // Collect Cloudinary image IDs
    const imagePublicIds = artworks
      .map((art) => art.imagePublicId)
      .filter(Boolean);

    // Delete comments:
    // 1. Comments written by this user
    // 2. Comments on this user's artwork
    await Comment.deleteMany({
      $or: [
        { user: userId },
        { artwork: { $in: artworkIds } },
      ],
    });

    // Delete likes:
    // 1. Likes given by this user
    // 2. Likes on this user's artwork
    // await Like.deleteMany({
    //   $or: [
    //     { user: userId },
    //     { artwork: { $in: artworkIds } },
    //   ],
    // });

    // Delete user's artwork
    await Artwork.deleteMany({ artist: userId });

    // Delete user's saved artwork references
    // Adjust field name according to your User schema
    await User.updateMany(
      { savedArtwork: userId },
      { $pull: { savedArtwork: { $in: artworkIds } } }
    );

    // Delete user account
    await User.findByIdAndDelete(userId);

    // Delete images from Cloudinary
    const cloudinaryResults = await Promise.allSettled(
      imagePublicIds.map((publicId) =>
        uploadImageToCloudinary.uploader.destroy(publicId)
      )
    );

    const failedImages = cloudinaryResults.filter(
      (result) => result.status === "rejected"
    );

    return res.status(200).json({
      success: true,
      message: "Account and associated data deleted successfully",
      deletedArtworkCount: artworkIds.length,
      cloudinaryCleanupFailed: failedImages.length,
    });

  } catch (error) {
    console.error("DELETE USER ERROR:", error);

    return res.status(500).json({
      success: false,
      message: "Account could not be deleted. Please try again.",
    });
  }
}


// export const newPassword = async(req, res)=>{

// }




export const imageUpload = async (req, res) => {
  try {
    // Check if image exists
    const img = req.files?.img;
const userid= req.user._id;

    if (!img) {
      return res.status(400).json({
        success: false,
        message: "Image is required",
      });
    }

      // Find user
    const userImage = await User.findById(userid);

    if (!userImage) {
      return res.status(404).json({
        success: false,
        message: "User not found",
      });
    }

    // Check if user already has an image
    if (userImage.image) {
      return res.status(400).json({
        success: false,
        message: "You have already uploaded a profile image. Delete it first.",
      });
    }


    // Upload image to Cloudinary
    const uploadedImage = await uploadImageToCloudinary(
      img,
      process.env.FOLDER_NAME || "artify/artworks",
      1200,
      "auto"
    );

    

     const userImg = await User.findByIdAndUpdate(
            userid,
            {
                image: uploadedImage.secure_url,
                imagePublicId: uploadedImage.public_id,
            },
            { new: true, runValidators: true }
        ).select("-password");

    return res.status(201).json({
      success: true,
      message: "Image uploaded successfully",
      data: userImg,
    });

  } catch (error) {
    console.error("Image upload Error:", error);

    return res.status(500).json({
      success: false,
      message: error.message || "Could not upload image. Please try again",
    });
  }
};



export const removeImg = async (req, res) => {
    try {
        const userId = req.user?._id;

        if (!userId) {
            return res.status(401).json({
                success: false,
                message: "User authentication required",
            });
        }

        // Find user
        const user = await User.findById(userId);

        if (!user || !user.imagePublicId) {
            return res.status(404).json({
                success: false,
                message: "Profile image not found",
            });
        }

        // Delete image from Cloudinary
        try {
            await cloudinary.uploader.destroy(user.imagePublicId);
        } catch (cloudError) {
            console.error(
                "Cloudinary delete failed:",
                cloudError.message
            );

            return res.status(500).json({
                success: false,
                message: "Failed to delete image from Cloudinary",
            });
        }

        // Remove image details from user document
        user.image = "";
        user.imagePublicId = "";

        await user.save();

        return res.status(200).json({
            success: true,
            message: "Profile image deleted successfully",
        });

    } catch (error) {
        console.error("Remove Image Error:", error);

        return res.status(500).json({
            success: false,
            message: error.message || "Could not delete profile image",
        });
    }
};



export const getTopTenArtists = async (req, res) => {
  try {
    const artists = await Artwork.aggregate([
      // Group artworks by artist
      {
        $group: {
          _id: "$artist",
          artworkCount: { $sum: 1 },
        },
      },

      // Highest artwork count first
      {
        $sort: {
          artworkCount: -1,
        },
      },

      // Get only top 10 artists
      {
        $limit: 10,
      },
    ]);

    // Populate artist details
    const populatedArtists = await Artwork.populate(artists, {
      path: "_id",
      model: User,
      select: "firstName lastName image",
    });

    const result = populatedArtists
      .filter((artist) => artist._id)
      .map((artist) => ({
        artistId: artist._id._id,
        artistName: `${artist._id.firstName || ""} ${artist._id.lastName || ""}`.trim(),
        image: artist._id.image || "",
        artworkCount: artist.artworkCount,
      }));

    return res.status(200).json({
      success: true,
      message: "Top 10 artists fetched successfully",
      data: result,
    });

  } catch (error) {
    console.error("GET TOP ARTISTS ERROR:", error);

    return res.status(500).json({
      success: false,
      message: "Unable to fetch top artists",
    });
  }
};
