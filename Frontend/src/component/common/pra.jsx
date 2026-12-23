
// import React, { useState } from "react";
// import {
//   Search,
//   Upload,
//   Heart,
//   Pencil,
//   Trash2,
//   CalendarDays,
//   Image,
//   Palette,
//   MoreVertical,
//   Eye,
//   ChevronLeft,
//   ChevronRight,
// } from "lucide-react";

// const MyArtwork = ({ myArtData = [], onEdit, onDelete, onUpload }) => {
//   const [search, setSearch] = useState("");
//   const [activeCategory, setActiveCategory] = useState("All Artwork");
//   const [menuOpen, setMenuOpen] = useState(null);
//   const [currentPage, setCurrentPage] = useState(1);

//   const categories = [
//     "All Artwork",
//     "Digital",
//     "Traditional",
//     "Sketches",
//   ];

//   const filteredArtwork = myArtData.filter((art) => {
//     const matchesSearch = art.title
//       ?.toLowerCase()
//       .includes(search.toLowerCase());

//     const matchesCategory =
//       activeCategory === "All Artwork" ||
//       art.category?.toLowerCase() === activeCategory.toLowerCase();

//     return matchesSearch && matchesCategory;
//   });

//   const itemsPerPage = 6;
//   const totalPages = Math.ceil(filteredArtwork.length / itemsPerPage);

//   const displayedArtwork = filteredArtwork.slice(
//     (
//       currentPage - 1) * itemsPerPage,
//     currentPage * itemsPerPage
//   );

//   return (
//     <div className="min-h-screen bg-[#1B1525] text-[#F4EAF7] p-5 md:p-8">

//       {/* Top Search */}
//       <div className="flex items-center justify-between gap-4 mb-10">
//         <div className="relative w-full max-w-[500px]">
//           <Search
//             className="absolute left-4 top-1/2 -translate-y-1/2 text-[#C99BE0]"
//             size={21}
//           />
//           <input
//             type="text"
//             placeholder="Search your artwork..."
//             value={search}
//             onChange={(e) => {
//               setSearch(e.target.value);
//               setCurrentPage(1);
//             }}
//             className="w-full rounded-full border border-[#51405F] bg-[#30243B] py-3 pl-12 pr-5 text-sm outline-none placeholder:text-[#B8A9C6] focus:border-[#C17AE0]"
//           />
//         </div>

//         <button className="rounded-full p-2 hover:bg-[#30243B]">
//           <span className="text-xl">🔔</span>
//         </button>
//       </div>

//       {/* Heading */}
//       <div className="flex flex-wrap items-center justify-between gap-5 mb-7">
//         <div>
//           <p className="text-xs tracking-[3px] text-[#C99BE0] uppercase mb-2">
//             Your creative collection
//           </p>

//           <h1 className="font-serif text-4xl md:text-5xl font-bold">
//             My Artwork
//           </h1>

//           <p className="mt-3 text-sm text-[#B8A9C6]">
//             Manage, edit and showcase your artistic creations.
//           </p>
//         </div>

//         <button
//           onClick={onUpload}
//           className="flex items-center gap-2 rounded-xl bg-[#C17AE0] px-5 py-3 font-semibold text-[#21182D] transition hover:bg-[#D9B3ED] hover:scale-105"
//         >
//           <Upload size={19} />
//           Upload Artwork
//         </button>
//       </div>

//       {/* Categories */}
//       <div className="flex flex-wrap gap-2 mb-7">
//         {categories.map((category) => (
//           <button
//             key={category}
//             onClick={() => {
//               setActiveCategory(category);
//               setCurrentPage(1);
//             }}
//             className={`rounded-xl px-5 py-3 text-sm transition ${
//               activeCategory === category
//                 ? "bg-[#A968C6] text-white shadow-lg shadow-purple-900/30"
//                 : "bg-[#30243B] text-[#CDB6D9] hover:bg-[#493453]"
//             }`}
//           >
//             {category}
//           </button>
//         ))}
//       </div>

//       {/* Artwork Count */}
//       <div className="mb-5 flex items-center justify-between">
//         <p className="text-sm text-[#B8A9C6]">
//           Showing <span className="text-white">{filteredArtwork.length}</span> artworks
//         </p>
//       </div>

//       {/* Artwork Grid */}
//       {displayedArtwork.length > 0 ? (
//         <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 xl:grid-cols-3">
//           {displayedArtwork.map((art) => (
//             <div
//               key={art._id}
//               className="group overflow-hidden rounded-2xl border border-[#51405F] bg-[#30243B] shadow-lg shadow-black/20 transition duration-300 hover:-translate-y-1 hover:border-[#B77BD3]"
//             >
//               {/* Image */}
//               <div className="relative h-[220px] overflow-hidden">
//                 <img
//                   src={art.image}
//                   alt={art.title}
//                   className="h-full w-full object-cover transition duration-500 group-hover:scale-110"
//                 />

//                 <span className="absolute left-3 top-3 rounded-full bg-[#75458E]/90 px-3 py-1 text-xs font-medium text-white">
//                   {art.category || "Artwork"}
//                 </span>

//                 <button
//                   className="absolute right-3 top-3 rounded-full bg-[#21182D]/70 p-2 text-white hover:text-pink-400"
//                   aria-label="Favorite artwork"
//                 >
//                   <Heart size={19} />
//                 </button>
//               </div>

//               {/* Details */}
//               <div className="p-4">
//                 <div className="flex items-center justify-between gap-2">
//                   <h3 className="truncate font-semibold text-[#F4EAF7]">
//                     {art.title}
//                   </h3>

//                   <button
//                     onClick={() =>
//                       setMenuOpen(menuOpen === art._id ? null : art._id)
//                     }
//                     className="rounded-lg p-1 text-[#CDB6D9] hover:bg-[#493453]"
//                   >
//                     <MoreVertical size={20} />
//                   </button>
//                 </div>

//                 <div className="mt-3 flex flex-wrap items-center justify-between gap-3">
//                   <p className="flex items-center gap-2 text-xs text-[#B8A9C6]">
//                     <CalendarDays size={15} />
//                     {art.createdAt
//                       ? new Date(art.createdAt).toLocaleDateString()
//                       : "Recently uploaded"}
//                   </p>

//                   <div className="flex gap-2">
//                     <button
//                       onClick={() => onEdit?.(art)}
//                       className="flex items-center gap-1.5 rounded-lg border border-[#B77BD3] px-3 py-1.5 text-xs text-[#D9B3ED] transition hover:bg-[#59376B]"
//                     >
//                       <Pencil size={14} />
//                       Edit
//                     </button>

//                     <button
//                       onClick={() => onDelete?.(art)}
//                       className="flex items-center gap-1.5 rounded-lg border border-[#FF5C83] px-3 py-1.5 text-xs text-[#FF829F] transition hover:bg-[#63283E]"
//                     >
//                       <Trash2 size={14} />
//                       Delete
//                     </button>
//                   </div>
//                 </div>

//                 {/* More menu */}
//                 {menuOpen === art._id && (
//                   <div className="mt-3 flex flex-col rounded-xl border border-[#51405F] bg-[#21182D] p-2">
//                     <button
//                       onClick={() => {
//                         setMenuOpen(null);
//                         onEdit?.(art);
//                       }}
//                       className="flex items-center gap-2 rounded-lg p-2 text-sm hover:bg-[#493453]"
//                     >
//                       <Eye size={16} /> View / Edit Details
//                     </button>

//                     <button
//                       onClick={() => {
//                         setMenuOpen(null);
//                         onDelete?.(art);
//                       }}
//                       className="flex items-center gap-2 rounded-lg p-2 text-sm text-[#FF829F] hover:bg-[#493453]"
//                     >
//                       <Trash2 size={16} /> Delete Artwork
//                     </button>
//                   </div>
//                 )}
//               </div>
//             </div>
//           ))}
//         </div>
//       ) : (
//         <div className="rounded-2xl border border-dashed border-[#51405F] bg-[#30243B]/50 py-20 text-center">
//           <Palette size={45} className="mx-auto mb-4 text-[#B77BD3]" />
//           <h3 className="text-xl font-semibold">No artwork found</h3>
//           <p className="mt-2 text-sm text-[#B8A9C6]">
//             Upload your first artwork or try another search.
//           </p>
//         </div>
//       )}

//       {/* Pagination */}
//       {totalPages > 1 && (
//         <div className="mt-10 flex justify-center gap-3">
//           <button
//             disabled={currentPage === 1}
//             onClick={() => setCurrentPage((p) => p - 1)}
//             className="rounded-lg bg-[#30243B] p-3 text-[#D9B3ED] disabled:opacity-40"
//           >
//             <ChevronLeft size={18} />
//           </button>

//           {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
//             <button
//               key={page}
//               onClick={() => setCurrentPage(page)}
//               className={`rounded-lg px-4 py-2 ${
//                 currentPage === page
//                   ? "bg-[#C17AE0] text-[#21182D]"
//                   : "bg-[#30243B] text-[#F4EAF7]"
//               }`}
//             >
//               {page}
//             </button>
//           ))}

//           <button
//             disabled={currentPage === totalPages}
//             onClick={() => setCurrentPage((p) => p + 1)}
//             className="rounded-lg bg-[#30243B] p-3 text-[#D9B3ED] disabled:opacity-40"
//           >
//             <ChevronRight size={18} />
//           </button>
//         </div>
//       )}
//     </div>
//   );
// };

// export default MyArtwork;



// import React, { useState } from "react";
// import {
//   Heart,
//   MessageCircle,
//   ArrowRight,
//   Sparkles,
//   X,
//   Send,
//   Clock3,
// } from "lucide-react";
// import { useNavigate } from "react-router-dom";

// const LatestArtworks = ({
//   artworks = [],
//   currentUserId,
//   onLike,
//   onAddComment,
//   onArtworkClick,
//   onArtistClick,
// }) => {
//   const navigate = useNavigate();

//   const [likedArtworks, setLikedArtworks] = useState({});
//   const [selectedArtwork, setSelectedArtwork] = useState(null);
//   const [commentText, setCommentText] = useState("");
//   const [localComments, setLocalComments] = useState({});

//   const getLikeCount = (likes) => {
//     if (Array.isArray(likes)) return likes.length;
//     return Number(likes) || 0;
//   };

//   const hasLiked = (art) => {
//     if (likedArtworks[art._id] !== undefined) {
//       return likedArtworks[art._id];
//     }

//     if (!Array.isArray(art.likes) || !currentUserId) {
//       return false;
//     }

//     return art.likes.some((like) =>
//       String(like?._id || like) === String(currentUserId)
//     );
//   };

//   const handleLike = async (art) => {
//     const alreadyLiked = hasLiked(art);

//     setLikedArtworks((prev) => ({
//       ...prev,
//       [art._id]: !alreadyLiked,
//     }));

//     try {
//       if (onLike) {
//         await onLike(art._id, !alreadyLiked);
//       }
//     } catch (error) {
//       setLikedArtworks((prev) => ({
//         ...prev,
//         [art._id]: alreadyLiked,
//       }));
//       console.error("Like error:", error);
//     }
//   };

//   const handleCommentSubmit = async (e) => {
//     e.preventDefault();

//     const text = commentText.trim();
//     if (!text || !selectedArtwork) return;

//     try {
//       if (onAddComment) {
//         await onAddComment(selectedArtwork._id, text);
//       } else {
//         setLocalComments((prev) => ({
//           ...prev,
//           [selectedArtwork._id]: [
//             ...(prev[selectedArtwork._id] || []),
//             { text, _id: Date.now() },
//           ],
//         }));
//       }

//       setCommentText("");
//     } catch (error) {
//       console.error("Comment error:", error);
//     }
//   };

//   const getCommentCount = (art) =>
//     (art.comments?.length || 0) +
//     (localComments[art._id]?.length || 0);

//   const formatDate = (date) => {
//     if (!date) return "Recently uploaded";

//     const days = Math.floor(
//       (Date.now() - new Date(date).getTime()) / 86400000
//     );

//     if (days <= 0) return "Today";
//     if (days === 1) return "1 day ago";
//     if (days < 30) return `${days} days ago`;

//     return new Date(date).toLocaleDateString();
//   };

//   return (
//     <section className="relative overflow-hidden bg-[#FCF8F1] px-5 py-16 sm:px-8 lg:px-12">

//       {/* Decorative background */}
//       <div className="pointer-events-none absolute -right-20 top-20 h-72 w-72 rounded-full bg-[#FCE5CE]/50 blur-3xl" />

//       <div className="relative mx-auto max-w-7xl">

//         {/* Section heading */}
//         <div className="mb-10 flex flex-col justify-between gap-5 sm:flex-row sm:items-end">

//           <div>
//             <span className="inline-flex items-center gap-2 rounded-full bg-[#FCE7D5] px-4 py-2 text-sm font-semibold text-[#C84618]">
//               <Sparkles size={16} />
//               Fresh Uploads
//             </span>

//             <h2 className="mt-4 font-serif text-4xl font-bold text-[#211C1A] sm:text-5xl">
//               Latest <span className="text-[#C84618]">Artworks</span>
//             </h2>

//             <p className="mt-3 text-sm text-[#74675D] sm:text-base">
//               Discover the newest creations from our talented artists.
//             </p>

//             <div className="mt-5 h-1 w-16 rounded-full bg-[#E85B19]" />
//           </div>

//           <button
//             onClick={() => navigate("/explore")}
//             className="group flex w-fit items-center gap-2 rounded-full border border-[#C84618] px-6 py-3 text-sm font-semibold text-[#C84618] transition hover:bg-[#C84618] hover:text-white"
//           >
//             View All Artworks
//             <ArrowRight
//               size={18}
//               className="transition-transform group-hover:translate-x-1"
//             />
//           </button>
//         </div>

//         {/* Artwork cards */}
//         {artworks.length > 0 ? (
//           <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">

//             {artworks.slice(0, 8).map((art) => {
//               const liked = hasLiked(art);
//               const likeCount =
//                 getLikeCount(art.likes) +
//                 (likedArtworks[art._id] !== undefined
//                   ? (liked ? 1 : -1) -
//                     (Array.isArray(art.likes) && currentUserId &&
//                     art.likes.some((like) =>
//                       String(like?._id || like) === String(currentUserId)
//                     ) ? 1 : 0)
//                   : 0);

//               return (
//                 <article
//                   key={art._id}
//                   className="group overflow-hidden rounded-[22px] border border-[#EEE1D4] bg-white shadow-[0_5px_20px_rgba(80,48,20,0.05)] transition duration-300 hover:-translate-y-2 hover:shadow-xl"
//                 >
//                   {/* Artwork image */}
//                   <div
//                     onClick={() =>
//                       onArtworkClick
//                         ? onArtworkClick(art)
//                         : navigate(`/artwork/${art._id}`)
//                     }
//                     className="relative m-3 h-64 cursor-pointer overflow-hidden rounded-xl bg-[#F2E9DE]"
//                   >
//                     <img
//                       src={art.imageUrl}
//                       alt={art.title}
//                       loading="lazy"
//                       className="h-full w-full object-cover transition duration-500 group-hover:scale-110"
//                     />

//                     <span className="absolute right-3 top-3 rounded-full bg-white/95 px-3 py-1.5 text-xs font-semibold text-[#493B30] shadow-sm">
//                       <Clock3 size={12} className="mr-1 inline" />
//                       {formatDate(art.createdAt)}
//                     </span>

//                     {/* Like button */}
//                     <button
//                       onClick={(e) => {
//                         e.stopPropagation();
//                         handleLike(art);
//                       }}
//                       className={`absolute bottom-3 right-3 flex items-center gap-2 rounded-full px-3 py-2 text-sm font-semibold shadow-md transition ${
//                         liked
//                           ? "bg-[#C84618] text-white"
//                           : "bg-white/95 text-[#3B302A] hover:bg-[#C84618] hover:text-white"
//                       }`}
//                       aria-label={liked ? "Unlike artwork" : "Like artwork"}
//                     >
//                       <Heart
//                         size={17}
//                         fill={liked ? "currentColor" : "none"}
//                       />
//                       {Math.max(0, likeCount)}
//                     </button>
//                   </div>

//                   {/* Artwork details */}
//                   <div className="px-4 pb-4">

//                     <h3
//                       onClick={() =>
//                         onArtworkClick
//                           ? onArtworkClick(art)
//                           : navigate(`/artwork/${art._id}`)
//                       }
//                       className="cursor-pointer truncate font-serif text-xl font-bold text-[#29231F] hover:text-[#C84618]"
//                     >
//                       {art.title}
//                     </h3>

//                     <p className="mt-2 line-clamp-1 text-sm text-[#82756B]">
//                       {art.description}
//                     </p>

//                     {/* Artist and comment details */}
//                     <div className="mt-5 flex items-center justify-between border-t border-[#F0E7DE] pt-4">

//                       <button
//                         onClick={() =>
//                           onArtistClick?.(art.artist)
//                         }
//                         className="flex min-w-0 items-center gap-3 text-left"
//                       >
//                         <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#FCE7D5] font-bold text-[#C84618]">
//                           {art.artist?.firstName?.charAt(0) || "A"}
//                         </div>

//                         <div className="min-w-0">
//                           <p className="truncate text-sm font-semibold text-[#29231F]">
//                             {art.artist
//                               ? `${art.artist.firstName} ${art.artist.lastName}`
//                               : "Unknown Artist"}
//                           </p>
//                           <p className="text-xs text-[#A09287]">
//                             Artify Artist
//                           </p>
//                         </div>
//                       </button>

//                       {/* Comment button */}
//                       <button
//                         onClick={() => {
//                           setSelectedArtwork(art);
//                           setCommentText("");
//                         }}
//                         className="flex shrink-0 items-center gap-2 rounded-full px-2 py-2 text-sm font-medium text-[#74675D] transition hover:bg-[#FFF0E5] hover:text-[#C84618]"
//                         aria-label="View comments"
//                       >
//                         <MessageCircle size={19} />
//                         {getCommentCount(art)}
//                       </button>
//                     </div>
//                   </div>
//                 </article>
//               );
//             })}
//           </div>
//         ) : (
//           <div className="rounded-2xl border border-dashed border-[#E8C9B5] bg-white/70 px-5 py-16 text-center">
//             <Sparkles className="mx-auto text-[#F36B16]" size={34} />
//             <h3 className="mt-4 font-serif text-2xl font-bold text-[#29231F]">
//               No artworks yet
//             </h3>
//             <p className="mt-2 text-sm text-[#82756B]">
//               Be the first to share your creativity!
//             </p>
//           </div>
//         )}

//       </div>

//       {/* Comments modal */}
//       {selectedArtwork && (
//         <div
//           className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-sm"
//           onClick={() => setSelectedArtwork(null)}
//         >
//           <div
//             className="w-full max-w-lg overflow-hidden rounded-2xl bg-[#FCF8F1] shadow-2xl"
//             onClick={(e) => e.stopPropagation()}
//           >
//             <div className="flex items-center justify-between border-b border-[#EEE1D4] p-5">
//               <div>
//                 <h3 className="font-serif text-xl font-bold text-[#29231F]">
//                   Comments
//                 </h3>
//                 <p className="mt-1 text-xs text-[#82756B]">
//                   {selectedArtwork.title}
//                 </p>
//               </div>

//               <button
//                 onClick={() => setSelectedArtwork(null)}
//                 className="rounded-full p-2 text-[#74675D] hover:bg-[#FCE7D5]"
//                 aria-label="Close comments"
//               >
//                 <X size={21} />
//               </button>
//             </div>

//             <div className="max-h-80 space-y-4 overflow-y-auto p-5">
//               {[
//                 ...(selectedArtwork.comments || []),
//                 ...(localComments[selectedArtwork._id] || []),
//               ].length > 0 ? (
//                 [
//                   ...(selectedArtwork.comments || []),
//                   ...(localComments[selectedArtwork._id] || []),
//                 ].map((comment, index) => (
//                   <div key={comment._id || index} className="flex gap-3">
//                     <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#FCE7D5] font-bold text-[#C84618]">
//                       {comment.user?.firstName?.charAt(0) || "U"}
//                     </div>
//                     <div className="min-w-0 flex-1 rounded-xl bg-white p-3">
//                       <p className="text-sm font-semibold text-[#29231F]">
//                         {comment.user
//                           ? `${comment.user.firstName} ${comment.user.lastName || ""}`
//                           : "User"}
//                       </p>
//                       <p className="mt-1 break-words text-sm text-[#74675D]">
//                         {comment.text || comment.comment}
//                       </p>
//                     </div>
//                   </div>
//                 ))
//               ) : (
//                 <div className="py-10 text-center">
//                   <MessageCircle className="mx-auto text-[#C84618]" size={30} />
//                   <p className="mt-3 font-semibold text-[#29231F]">
//                     No comments yet
//                   </p>
//                   <p className="mt-1 text-sm text-[#82756B]">
//                     Start the conversation!
//                   </p>
//                 </div>
//               )}
//             </div>

//             <form
//               onSubmit={handleCommentSubmit}
//               className="flex items-center gap-3 border-t border-[#EEE1D4] p-4"
//             >
//               <input
//                 value={commentText}
//                 onChange={(e) => setCommentText(e.target.value)}
//                 placeholder="Write a comment..."
//                 className="min-w-0 flex-1 rounded-full border border-[#E8D7C7] bg-white px-4 py-3 text-sm text-[#29231F] outline-none placeholder:text-[#A09287] focus:border-[#F36B16]"
//               />

//               <button
//                 type="submit"
//                 disabled={!commentText.trim()}
//                 className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#F36B16] text-white transition hover:bg-[#C84618] disabled:cursor-not-allowed disabled:opacity-40"
//                 aria-label="Send comment"
//               >
//                 <Send size={18} />
//               </button>
//             </form>
//           </div>
//         </div>
//       )}
//     </section>
//   );
// };

// export default LatestArtworks;



import { useRef, useState } from "react";
import { Camera, Upload, Trash2 } from "lucide-react";

function ProfileImageUpload() {
    const fileRef = useRef(null);
    const [image, setImage] = useState(null);

    const handleImageChange = (e) => {
        const file = e.target.files?.[0];

        if (!file) return;

        const allowedTypes = [
            "image/jpeg",
            "image/png",
            "image/webp"
        ];

        if (!allowedTypes.includes(file.type)) {
            alert("Please select JPG, PNG or WebP image.");
            return;
        }

        if (file.size > 5 * 1024 * 1024) {
            alert("Image size must be below 5 MB.");
            return;
        }

        setImage(URL.createObjectURL(file));
    };

    const handleRemove = () => {
        if (image) URL.revokeObjectURL(image);
        setImage(null);

        if (fileRef.current) {
            fileRef.current.value = "";
        }
    };

    return (
        <div className="flex flex-col md:flex-row items-center gap-8
            rounded-2xl bg-[#1D1A2B] p-6 md:p-8
            border border-[#30283F]">

            {/* Profile Image */}
            <div className="relative shrink-0">
                <img
                    src={image || "/default-avatar.png"}
                    alt="Profile"
                    className="w-32 h-32 rounded-full object-cover
                    border-4 border-[#C9A5DC]"
                />

                <button
                    type="button"
                    onClick={() => fileRef.current?.click()}
                    className="absolute bottom-0 right-0
                    flex h-11 w-11 items-center justify-center
                    rounded-full bg-[#C9A5DC] text-[#251F33]
                    hover:bg-[#B78ACF] transition"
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

            {/* User Details */}
            <div className="flex-1 text-center md:text-left">
                <h2 className="text-3xl font-bold text-[#F5F0FA]">
                    Rahul Yadav
                </h2>

                <p className="mt-1 text-sm font-medium text-[#D5C7E0]">
                    Artist & Creator
                </p>

                <p className="mt-3 text-lg text-[#E8E0F0]">
                    Creating art, sharing inspiration.
                </p>
            </div>

            {/* Upload Section */}
            <div className="w-full md:w-auto md:min-w-[330px]
                border-t border-[#62566F] pt-6
                md:border-t-0 md:border-l md:pt-0 md:pl-8">

                <h3 className="font-semibold text-[#F5F0FA]">
                    Update Profile Image
                </h3>

                <p className="mt-2 text-sm text-[#A9A1B5]">
                    JPG, PNG or WebP (Max 5 MB)
                </p>

                <div className="mt-5 flex flex-wrap gap-3">

                    <button
                        type="button"
                        onClick={() => fileRef.current?.click()}
                        className="flex items-center gap-2 rounded-xl
                        bg-[#804DA9] px-5 py-3 font-medium
                        text-white transition hover:bg-[#9561BD]"
                    >
                        <Upload size={18} />
                        Upload Image
                    </button>

                    <button
                        type="button"
                        onClick={handleRemove}
                        className="flex items-center gap-2 rounded-xl
                        border border-[#A99AB8] px-5 py-3
                        text-[#F5F0FA] transition
                        hover:bg-[#332B40]"
                    >
                        <Trash2 size={18} />
                        Remove
                    </button>

                </div>
            </div>
        </div>
    );
}

export default ProfileImageUpload;



