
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





import React, { useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Bookmark,
  CalendarDays,
  CheckCircle2,
  ChevronDown,
  Eye,
  Heart,
  Maximize2,
  MessageCircle,
  Palette,
  Send,
  Share2,
  Star,
  X,
} from "lucide-react";

const ArtworkDetails = ({
  artwork,
  relatedArtworks = [],
  comments: initialComments = [],
  onLike,
  onComment,
  onFollow,
  onArtworkClick,
  currentUser,
}) => {
  const navigate = useNavigate();

  const [activeImage, setActiveImage] = useState(0);
  const [showFullImage, setShowFullImage] = useState(false);
  const [liked, setLiked] = useState(false);
  const [saved, setSaved] = useState(false);
  const [following, setFollowing] = useState(false);
  const [commentText, setCommentText] = useState("");
  const [comments, setComments] = useState(initialComments);
  const [sortOrder, setSortOrder] = useState("latest");
  const [showAllDescription, setShowAllDescription] = useState(false);

  if (!artwork) {
    return (
      <div className="min-h-screen bg-[#FCF8F1] flex items-center justify-center">
        <p className="text-[#74675D]">Artwork not found.</p>
      </div>
    );
  }

  const artist = artwork.artist || {};

  const artistName =
    `${artist.firstName || ""} ${artist.lastName || ""}`.trim() ||
    "Unknown Artist";

  // Support normal tags and nested/stringified tag values.
  const tags = useMemo(() => {
    const rawTags = Array.isArray(artwork.tags)
      ? artwork.tags
      : typeof artwork.tags === "string"
      ? [artwork.tags]
      : [];

    return rawTags
      .flat(Infinity)
      .map((tag) => {
        let value = String(tag).replace(/["[\]]/g, "").trim();

        // Handle a tag that itself contains a JSON array.
        try {
          const parsed = JSON.parse(value);
          if (Array.isArray(parsed)) return parsed;
        } catch {
          // It is already a normal tag.
        }

        return value;
      })
      .flat(Infinity)
      .filter(Boolean);
  }, [artwork.tags]);

  const galleryImages = useMemo(() => {
    const images = [
      artwork.imageUrl,
      ...(Array.isArray(artwork.galleryImages)
        ? artwork.galleryImages
        : []),
    ];

    return [...new Set(images.filter(Boolean))];
  }, [artwork.imageUrl, artwork.galleryImages]);

  const likeCount = Array.isArray(artwork.likes)
    ? artwork.likes.length
    : Number(artwork.likes || 0);

  const commentCount = comments.length || artwork.commentCount || 0;

  const sortedComments = [...comments].sort((a, b) => {
    const dateA = new Date(a.createdAt || 0).getTime();
    const dateB = new Date(b.createdAt || 0).getTime();

    return sortOrder === "latest" ? dateB - dateA : dateA - dateB;
  });

  const handleLike = async () => {
    const nextLiked = !liked;
    setLiked(nextLiked);

    try {
      await onLike?.(artwork._id, nextLiked);
    } catch (error) {
      setLiked(!nextLiked);
      console.error("Like failed:", error);
    }
  };

  const handleComment = async (e) => {
    e.preventDefault();

    if (!commentText.trim()) return;

    const newComment = {
      _id: Date.now().toString(),
      text: commentText.trim(),
      content: commentText.trim(),
      user: currentUser || {},
      createdAt: new Date().toISOString(),
    };

    try {
      await onComment?.(artwork._id, commentText.trim());
      setComments((prev) => [newComment, ...prev]);
      setCommentText("");
    } catch (error) {
      console.error("Comment failed:", error);
    }
  };

  const handleShare = async () => {
    const url = window.location.href;

    try {
      if (navigator.share) {
        await navigator.share({
          title: artwork.title,
          url,
        });
      } else {
        await navigator.clipboard.writeText(url);
        alert("Artwork link copied!");
      }
    } catch (error) {
      if (error.name !== "AbortError") {
        console.error("Share failed:", error);
      }
    }
  };

  const handleFollow = async () => {
    const nextFollowing = !following;
    setFollowing(nextFollowing);

    try {
      await onFollow?.(artist._id, nextFollowing);
    } catch (error) {
      setFollowing(!nextFollowing);
      console.error("Follow failed:", error);
    }
  };

  const getCommentUser = (comment) =>
    comment.user || comment.author || {};

  const getCommentText = (comment) =>
    comment.text || comment.content || "";

  const getInitials = (name) =>
    name
      .split(" ")
      .map((part) => part[0])
      .join("")
      .slice(0, 2)
      .toUpperCase();

  const formatDate = (date) => {
    if (!date) return "Recently";

    const days = Math.floor(
      (Date.now() - new Date(date).getTime()) / 86400000
    );

    if (days <= 0) return "Today";
    if (days === 1) return "1 day ago";
    if (days < 30) return `${days} days ago`;

    return new Date(date).toLocaleDateString();
  };

  const handleRelatedClick = (item) => {
    if (onArtworkClick) {
      onArtworkClick(item);
    } else if (item._id) {
      navigate(`/artwork/${item._id}`);
    }
  };

  return (
    <div className="min-h-screen bg-[#FCF8F1] text-[#29231F]">
      {/* Navbar */}
      <nav className="sticky top-0 z-30 border-b border-[#F0DFD1] bg-[#FCF8F1]/95 backdrop-blur-md">
        <div className="mx-auto flex max-w-[1500px] items-center justify-between gap-5 px-5 py-4 lg:px-10">
          <div
            onClick={() => navigate("/")}
            className="flex cursor-pointer items-center gap-2"
          >
            <Palette size={34} className="text-[#E85B19]" />
            <span className="font-serif text-3xl font-bold text-[#512D22]">
              Artify
            </span>
          </div>

          <div className="hidden items-center gap-8 font-medium md:flex">
            <button onClick={() => navigate("/")}>Home</button>
            <button onClick={() => navigate("/explore")}>Explore</button>
            <button onClick={() => navigate("/upload")}>Upload</button>
            <button onClick={() => navigate("/leaderboard")}>
              Leaderboard
            </button>
          </div>

          <div className="hidden items-center gap-3 rounded-full border border-[#F0DFD1] bg-white/70 px-4 py-3 md:flex">
            <span className="text-[#82756B]">⌕</span>
            <input
              placeholder="Search artworks..."
              className="w-44 bg-transparent text-sm outline-none"
            />
          </div>

          <div className="flex items-center gap-3">
            <button className="relative rounded-full p-2 hover:bg-[#FCEBDD]">
              <span className="text-xl">♧</span>
              <span className="absolute right-0 top-0 flex h-4 w-4 items-center justify-center rounded-full bg-[#E85B19] text-[10px] text-white">
                2
              </span>
            </button>

            {currentUser?.profileImage ? (
              <img
                src={currentUser.profileImage}
                alt="Profile"
                className="h-10 w-10 rounded-full object-cover"
              />
            ) : (
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#F5D7C1] font-semibold text-[#A7471D]">
                {getInitials(
                  `${currentUser?.firstName || "A"} ${
                    currentUser?.lastName || "U"
                  }`
                )}
              </div>
            )}
          </div>
        </div>
      </nav>

      <main className="mx-auto max-w-[1500px] px-5 py-7 lg:px-10">
        {/* Back button */}
        <button
          onClick={() => navigate(-1)}
          className="mb-5 inline-flex items-center gap-2 rounded-full border border-[#E85B19] bg-white px-5 py-2.5 text-sm font-semibold text-[#E85B19] transition hover:bg-[#E85B19] hover:text-white"
        >
          <ArrowLeft size={17} />
          Back to Explore
        </button>

        {/* Main artwork and details */}
        <section className="grid grid-cols-1 gap-8 xl:grid-cols-2">
          {/* Left: Artwork gallery */}
          <div className="min-w-0">
            <div className="group relative overflow-hidden rounded-2xl bg-white shadow-sm">
              {galleryImages.length > 0 ? (
                <img
                  src={galleryImages[activeImage]}
                  alt={artwork.title}
                  className="h-[350px] w-full cursor-zoom-in object-contain sm:h-[480px] lg:h-[540px]"
                  onClick={() => setShowFullImage(true)}
                />
              ) : (
                <div className="flex h-[350px] items-center justify-center text-[#82756B] sm:h-[480px]">
                  No artwork image available
                </div>
              )}

              <button
                onClick={() => setShowFullImage(true)}
                className="absolute right-4 top-4 rounded-full bg-[#29231F]/70 p-3 text-white transition hover:bg-[#E85B19]"
                aria-label="View full image"
              >
                <Maximize2 size={20} />
              </button>
            </div>

            {/* Thumbnail gallery */}
            {galleryImages.length > 1 && (
              <div className="mt-4 flex items-center justify-center gap-3">
                <button
                  onClick={() =>
                    setActiveImage(
                      (prev) =>
                        (prev - 1 + galleryImages.length) %
                        galleryImages.length
                    )
                  }
                  className="rounded-full border border-[#F0DFD1] bg-white p-3 hover:text-[#E85B19]"
                  aria-label="Previous image"
                >
                  <ArrowLeft size={19} />
                </button>

                <div className="flex flex-1 gap-3 overflow-x-auto py-1">
                  {galleryImages.map((image, index) => (
                    <button
                      key={`${image}-${index}`}
                      onClick={() => setActiveImage(index)}
                      className={`h-20 w-24 flex-shrink-0 overflow-hidden rounded-xl border-2 transition sm:h-24 sm:w-32 ${
                        activeImage === index
                          ? "border-[#E85B19] p-0.5"
                          : "border-transparent"
                      }`}
                    >
                      <img
                        src={image}
                        alt={`Artwork view ${index + 1}`}
                        className="h-full w-full rounded-lg object-cover"
                      />
                    </button>
                  ))}
                </div>

                <button
                  onClick={() =>
                    setActiveImage(
                      (prev) => (prev + 1) % galleryImages.length
                    )
                  }
                  className="rounded-full border border-[#F0DFD1] bg-white p-3 hover:text-[#E85B19]"
                  aria-label="Next image"
                >
                  <ArrowRight size={19} />
                </button>
              </div>
            )}
          </div>

          {/* Right: Artwork information */}
          <div className="min-w-0">
            <div className="mb-3 inline-flex items-center gap-2 rounded-full bg-[#FFE6CE] px-4 py-2 text-sm font-semibold text-[#D94D12]">
              <Star size={16} fill="currentColor" />
              {artwork.category || "Digital Artwork"}
            </div>

            <h1 className="font-serif text-4xl font-bold tracking-tight text-[#211C1A] sm:text-5xl">
              {artwork.title || "Untitled Artwork"}
            </h1>

            <div className="mt-3 h-1 w-12 rounded-full bg-[#E85B19]" />

            <div className="mt-5">
              <p className="whitespace-pre-line text-base leading-7 text-[#59483F] sm:text-lg">
                {showAllDescription
                  ? artwork.description
                  : (artwork.description || "").split(/\s+/).length > 45
                  ? (artwork.description || "")
                      .split(/\s+/)
                      .slice(0, 45)
                      .join(" ") + "..."
                  : artwork.description || "No description available."}
              </p>

              {(artwork.description || "").split(/\s+/).length > 45 && (
                <button
                  onClick={() =>
                    setShowAllDescription((prev) => !prev)
                  }
                  className="mt-2 flex items-center gap-1 text-sm font-semibold text-[#E85B19] hover:underline"
                >
                  {showAllDescription ? "Read Less" : "Read More"}
                  <ChevronDown
                    size={16}
                    className={showAllDescription ? "rotate-180" : ""}
                  />
                </button>
              )}
            </div>

            {/* Tags */}
            {tags.length > 0 && (
              <div className="mt-5 flex flex-wrap gap-2">
                {tags.map((tag, index) => (
                  <span
                    key={`${tag}-${index}`}
                    className="rounded-full bg-[#FFE8D2] px-4 py-2 text-sm font-medium text-[#C84618]"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            )}

            {/* Artist card */}
            <div className="mt-6 flex flex-wrap items-center justify-between gap-4 rounded-2xl bg-[#FDEBD9] p-4">
              <div className="flex items-center gap-3">
                {artist.profileImage ? (
                  <img
                    src={artist.profileImage}
                    alt={artistName}
                    className="h-16 w-16 rounded-full object-cover"
                  />
                ) : (
                  <div className="flex h-16 w-16 items-center justify-center rounded-full bg-[#EAC5A8] font-semibold text-[#873E20]">
                    {getInitials(artistName)}
                  </div>
                )}

                <div>
                  <h3 className="font-serif text-lg font-bold">
                    {artistName}
                  </h3>
                  <p className="text-sm text-[#74675D]">
                    Visual Artist
                  </p>
                </div>

                <CheckCircle2
                  size={18}
                  className="text-blue-500"
                />
              </div>

              <button
                onClick={() =>
                  artist._id && navigate(`/artist/${artist._id}`)
                }
                className="rounded-full border border-[#E85B19] bg-white px-5 py-2.5 font-semibold text-[#E85B19] transition hover:bg-[#E85B19] hover:text-white"
              >
                View Profile <ArrowUpRight className="ml-1 inline" size={16} />
              </button>
            </div>

            {/* Engagement actions */}
            <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-4">
              <button
                onClick={handleLike}
                className={`flex items-center justify-center gap-2 rounded-full px-4 py-3 font-semibold transition ${
                  liked
                    ? "bg-[#C84618] text-white"
                    : "bg-[#ED5B0B] text-white hover:bg-[#C84618]"
                }`}
              >
                <Heart size={21} fill={liked ? "white" : "none"} />
                {likeCount + (liked ? 1 : 0)} Like
              </button>

              <button
                onClick={() =>
                  document
                    .getElementById("comments")
                    ?.scrollIntoView({ behavior: "smooth" })
                }
                className="flex items-center justify-center gap-2 rounded-full border border-[#F0DFD1] bg-white px-3 py-3 font-semibold shadow-sm hover:border-[#E85B19]"
              >
                <MessageCircle size={21} />
                {commentCount} Comment
              </button>

              <button
                onClick={handleShare}
                className="flex items-center justify-center rounded-full border border-[#F0DFD1] bg-white p-3 shadow-sm hover:text-[#E85B19]"
                aria-label="Share artwork"
              >
                <Share2 size={21} />
              </button>

              <button
                onClick={() => setSaved((prev) => !prev)}
                className={`flex items-center justify-center rounded-full border border-[#F0DFD1] bg-white p-3 shadow-sm ${
                  saved ? "text-[#E85B19]" : "text-[#59483F]"
                }`}
                aria-label="Save artwork"
              >
                <Bookmark size={21} fill={saved ? "currentColor" : "none"} />
              </button>
            </div>

            {/* Artwork metadata */}
            <div className="mt-5 flex flex-wrap items-center gap-x-7 gap-y-3 border-t border-[#EEDFD3] pt-4 text-sm text-[#74675D]">
              <span className="flex items-center gap-2">
                <CalendarDays size={19} />
                Uploaded {formatDate(artwork.createdAt)}
              </span>

              <span className="flex items-center gap-2">
                <Eye size={20} />
                {artwork.views || 0} Views
              </span>
            </div>

            
          </div>
        </section>

        {/* Comments and related artworks */}
        <section className="mt-9 grid grid-cols-1 items-start gap-5 xl:grid-cols-[2fr_1fr]">
          {/* Comments */}
          <div
            id="comments"
            className="rounded-2xl border border-[#F0DFD1] bg-white p-5 shadow-sm sm:p-7"
          >
            <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
              <h2 className="flex items-center gap-3 font-serif text-2xl font-bold">
                <MessageCircle className="text-[#E85B19]" />
                Comments ({commentCount})
              </h2>

              <select
                value={sortOrder}
                onChange={(e) => setSortOrder(e.target.value)}
                className="rounded-full border border-[#F0DFD1] bg-white px-4 py-2 text-sm outline-none focus:border-[#E85B19]"
              >
                <option value="latest">Sort by: Latest</option>
                <option value="oldest">Sort by: Oldest</option>
              </select>
            </div>

            {/* Add comment */}
            <form
              onSubmit={handleComment}
              className="flex flex-wrap items-center gap-3 border-b border-[#F0DFD1] pb-5"
            >
              {currentUser?.profileImage ? (
                <img
                  src={currentUser.profileImage}
                  alt="Your profile"
                  className="h-11 w-11 rounded-full object-cover"
                />
              ) : (
                <div className="flex h-11 w-11 items-center justify-center rounded-full bg-[#F5D7C1] font-semibold text-[#A7471D]">
                  {getInitials(
                    `${currentUser?.firstName || "Y"} ${
                      currentUser?.lastName || "U"
                    }`
                  )}
                </div>
              )}

              <input
                value={commentText}
                onChange={(e) => setCommentText(e.target.value)}
                placeholder="Add a comment..."
                className="min-w-0 flex-1 rounded-full border border-[#F0DFD1] bg-[#FCF8F1] px-5 py-3 outline-none transition focus:border-[#E85B19]"
              />

              <button
                type="submit"
                disabled={!commentText.trim()}
                className="flex items-center gap-2 rounded-full bg-[#ED5B0B] px-5 py-3 font-semibold text-white transition hover:bg-[#C84618] disabled:cursor-not-allowed disabled:opacity-50"
              >
                <Send size={17} />
                Post
              </button>
            </form>

            {/* Comment list */}
            <div className="divide-y divide-[#F0DFD1]">
              {sortedComments.length > 0 ? (
                sortedComments.map((comment) => {
                  const commentUser = getCommentUser(comment);
                  const name =
                    `${commentUser.firstName || ""} ${
                      commentUser.lastName || ""
                    }`.trim() || "User";

                  return (
                    <div
                      key={comment._id}
                      className="flex gap-3 py-5"
                    >
                      {commentUser.profileImage ? (
                        <img
                          src={commentUser.profileImage}
                          alt={name}
                          className="h-11 w-11 flex-shrink-0 rounded-full object-cover"
                        />
                      ) : (
                        <div className="flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-full bg-[#F5D7C1] text-sm font-semibold text-[#A7471D]">
                          {getInitials(name)}
                        </div>
                      )}

                      <div className="min-w-0 flex-1">
                        <div className="flex flex-wrap items-center gap-3">
                          <h4 className="font-semibold">{name}</h4>
                          <span className="text-xs text-[#82756B]">
                            {/* {formatDate(comment.split('-').slice(0,3).join('-'))} */}
                          {formatDate(comment.split('-').slice(0, 3).join('-'))}
                          </span>
                        </div>

                        <p className="mt-1 break-words text-[#59483F]">
                          {getCommentText(comment)}
                        </p>

                        <button className="mt-2 flex items-center gap-1 text-sm font-medium text-[#E85B19] hover:underline">
                          <Heart size={15} />
                          {comment.likes?.length || 0}
                          <span className="ml-2 text-[#74675D]">Reply</span>
                        </button>
                      </div>
                    </div>
                  );
                })
              ) : (
                <p className="py-8 text-center text-sm text-[#82756B]">
                  No comments yet. Be the first to comment!
                </p>
              )}
            </div>
          </div>

          {/* Related artworks */}
          <aside className="rounded-2xl border border-[#F0DFD1] bg-white p-5 shadow-sm">
            <div className="mb-5 flex items-center justify-between gap-2">
              <h2 className="font-serif text-xl font-bold">
                Related Artworks
              </h2>

              <button
                onClick={() => navigate("/explore")}
                className="flex items-center gap-1 text-sm font-semibold text-[#E85B19] hover:underline"
              >
                View All <ArrowRight size={15} />
              </button>
            </div>

            {relatedArtworks.length > 0 ? (
              <div className="grid grid-cols-2 gap-3">
                {relatedArtworks.map((item) => (
                  <button
                    key={item._id}
                    onClick={() => handleRelatedClick(item)}
                    className="group min-w-0 text-left"
                  >
                    <div className="overflow-hidden rounded-xl bg-[#FCF8F1]">
                      <img
                        src={item.imageUrl}
                        alt={item.title}
                        className="h-28 w-full object-cover transition duration-300 group-hover:scale-105"
                      />
                    </div>

                    <h3 className="mt-2 truncate text-sm font-semibold group-hover:text-[#E85B19]">
                      {item.title}
                    </h3>

                    <span className="mt-1 flex items-center gap-1 text-xs text-[#74675D]">
                      <Heart size={14} className="text-[#E85B19]" />
                      {Array.isArray(item.likes)
                        ? item.likes.length
                        : item.likes || 0}
                    </span>
                  </button>
                ))}
              </div>
            ) : (
              <p className="py-5 text-center text-sm text-[#82756B]">
                No related artworks available.
              </p>
            )}
          </aside>
        </section>
      </main>

      {/* Full-size image modal */}
      {showFullImage && galleryImages[activeImage] && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-4"
          onClick={() => setShowFullImage(false)}
        >
          <button
            onClick={() => setShowFullImage(false)}
            className="absolute right-5 top-5 rounded-full bg-white/15 p-3 text-white hover:bg-[#E85B19]"
            aria-label="Close image"
          >
            <X size={24} />
          </button>

          <img
            src={galleryImages[activeImage]}
            alt={artwork.title}
            onClick={(e) => e.stopPropagation()}
            className="max-h-[90vh] max-w-full rounded-lg object-contain"
          />
        </div>
      )}
    </div>
  );
};

export default ArtworkDetails;



