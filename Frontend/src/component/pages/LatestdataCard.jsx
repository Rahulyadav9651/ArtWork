// import React, { useState } from 'react'

// import {Heart, Split} from "lucide-react"
// import { useNavigate } from 'react-router-dom';

// const LatestdataCard = ({data}) => {
// const navigate= useNavigate();
//     const [liked, setLiked]= useState(false);
// const description= data.description || ""
// const word= description.trim().split(/\s+/);
// const isLongest= word.length>16;
// const [expend, setExpend]= useState(false);

// const displayDescription= expend || !isLongest ? description : word.slice(0,16).join(" ")+"...";

// const HandleLike=()=>{
    
// }

//     //console.log("fde",data)
//   return (
//     <div className=' group overflow-hidden border border-[#EEE1D4] bg-white rounded-2xl ' onClick={()=>navigate(`/pagesDetails/${data._id}`)}>
//       <div className='relative m-3 h-64 cursor-pointer overflow-hidden rounded-xl bg-[#F2E9DE]'>

//  <img
//           src={data.imageUrl}
//           alt={data.title || "Artwork"}
//           loading="lazy"
//           className="h-full w-full object-cover"
//         />
// <p className='absolute top-0.5 left-0.5 bg-[#FCE7D5] px-2 py-1.5 rounded-full text-sm '>{data.category}</p>
//         <button className={`absolute bottom-3 right-3 flex items-center gap-2 rounded-full cursor-pointe ${liked  ? "bg-[#E85B19] text-white"
//               : "bg-white/95 text-[#493B30] hover:bg-[#E85B19] hover:text-white"}   `} onClick={()=>setLiked((prev)=>!prev)}><Heart size={22}/> </button>

//       </div>
//       <div className='px-4 pb-4'>
// <div className='flex flex-col '>
//      <h3 className='truncate font-serif text-lg font-normal text-[#29231F]'>{data.title || "Untitled"}</h3>
//     <div>
//       <p className='text-sm leading-6  text-[#82756B]'>{displayDescription}</p>
//       {
//         isLongest && (
//           <button className='mt-1 text-sm font-semibold  text-[#E85B19] transition hover:text-[#C84618] hover:underline cursor-pointer' onClick={()=>setExpend((prev)=>!prev)}>{expend ?"Read Less":"Read More"}</button>
//         )
//       }
//     </div>
//     {/* tags */}
// <div className="flex flex-wrap gap-2 mt-1">
//   {data.tags?.flat(Infinity).map((tag, index) => {
//     const cleanTag = String(tag).replace(/["[\]]/g, "").trim();

//     return cleanTag ? (
//       <span
//         key={index}
//         className="rounded-full bg-orange-100 px-3 py-1 text-xs font-medium text-orange-700"
//       >
//         {cleanTag}
//       </span>
//     ) : null;
//   })}
// </div>

// <div className='flex  justify-between mt-1'>
//   <p className='text-lg font-serif font-medium'>{data?.artist?.firstName} {data?.artist?.lastName}</p>

// </div>
// <p className='text-sm font-normal'>Artify Artist</p>

// </div>


//       </div>
//     </div>
//   )
// }

// export default LatestdataCard




import React, { useEffect, useMemo, useState } from "react";
import { Heart } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import toast from "react-hot-toast";
// import Footer from "./Footer";
  import { TfiCommentsSmiley } from "react-icons/tfi";
import { setLike } from "../../services/opertions/Likes";

const LatestdataCard = ({ data }) => {
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const { user } = useSelector((state) => state.profile);
  const { token } = useSelector((state) => state.auth);
//const {commentCount}= useSelector((state)=>state.art);
  const [liked, setLiked] = useState(false);
  const [likeCount, setLikeCount] = useState(
    data?.likes?.length || 0
  );
  const [likeLoading, setLikeLoading] = useState(false);
  const [expanded, setExpanded] = useState(false);
  //const {commentCount}= useSelector((state)=>state.art)
 
//console.log("fds",commentCount)
  // Get artwork likes and initialize the card
  useEffect(() => {
    const likes = data?.likes || [];

    setLikeCount(likes.length);

    const isLiked = user?._id
      ? likes.some((like) => {
          const likedUserId = like?._id || like;
          return String(likedUserId) === String(user._id);
        })
      : false;

    setLiked(isLiked);
  }, [data?._id, data?.likes, user?._id]);

  // Description
  const description = data?.description || "";

  const words = useMemo(
    () => description.trim().split(/\s+/).filter(Boolean),
    [description]
  );

  const isLongDescription = words.length > 16;

  const displayedDescription =
    expanded || !isLongDescription
      ? description
      : words.slice(0, 16).join(" ") + "...";

  // Normalize tags
  const tags = useMemo(() => {
    return (data?.tags || [])
      .flat(Infinity)
      .flatMap((tag) => {
        if (typeof tag !== "string") return [];

        try {
          const parsed = JSON.parse(tag);
          return Array.isArray(parsed) ? parsed : [parsed];
        } catch {
          return [tag.replace(/["[\]]/g, "").trim()];
        }
      })
      .filter(Boolean);
  }, [data?.tags]);

  // Handle Like
  const HandleLike = async () => {
    if (!token) {
      toast.error("Please login first to like this artwork");
      return;
    }

    if (likeLoading) return;

    const previousLiked = liked;
    const previousCount = likeCount;

    setLikeLoading(true);

    // Optimistic update
    setLiked(!previousLiked);

    setLikeCount(
      previousLiked
        ? Math.max(0, previousCount - 1)
        : previousCount + 1
    );

    try {
      const result = await dispatch(
        setLike({
          id: data._id,
          token,
        })
      );

      if (!result?.success) {
        setLiked(previousLiked);
        setLikeCount(previousCount);
        return;
      }

      // Sync with backend
      setLiked(result.liked);
      setLikeCount(result.likesCount);

    } catch (error) {
      setLiked(previousLiked);
      setLikeCount(previousCount);

      console.error("HandleLike error:", error);

    } finally {
      setLikeLoading(false);
    }
  };

console.log("latestData", data);

  return (
    <div className="flex flex-col">
    <div className="group flex h-full flex-col overflow-hidden rounded-2xl border border-[#EEE1D4] bg-white transition duration-300 hover:-translate-y-1 hover:shadow-lg">

      {/* Artwork Image */}
      <div
        className="relative m-3 h-64 shrink-0 cursor-pointer overflow-hidden rounded-xl bg-[#F2E9DE]"
        onClick={() => navigate(`/pagesDetails/${data._id}`)}
      >
        <img
          src={data.imageUrl}
          alt={data.title || "Artwork"}
          loading="lazy"
          className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
        />

        {/* Category */}
        {data.category && (
          <p className="absolute left-3 top-3 rounded-full bg-[#FCE7D5] px-3 py-1 text-xs font-medium text-[#493B30]">
            {data.category}
          </p>
        )}

        {/* Like Button and Count */}
        <div className="absolute bottom-3 right-3 z-10 flex items-center gap-2 rounded-full bg-white/95 px-3 py-2 shadow-md">

          <button
            type="button"
            disabled={likeLoading}
            aria-label={liked ? "Unlike artwork" : "Like artwork"}
            aria-pressed={liked}
            onClick={(e) => {
              e.stopPropagation();
              HandleLike();
            }}
            className={`flex h-6 w-6 items-center justify-center transition ${
              liked
                ? "text-[#ED4956]"
                : "text-[#493B30] hover:text-[#FD1D1D]"
            } ${
              likeLoading
                ? "cursor-not-allowed opacity-60"
                : "cursor-pointer"
            }`}
          >
            <Heart
              size={22}
              fill={liked ? "currentColor" : "none"}
            />
          </button>

          <span  onClick={(e)=>e.stopPropagation()} className="min-w-3 text-sm font-semibold text-[#493B30]">
            {likeCount}
          </span>
        </div>
      </div>

      {/* Artwork Details */}
      <div className="flex flex-1 flex-col px-4 pb-4">

        <div className="flex flex-1 flex-col gap-2">

          <h3 className="truncate font-serif text-lg font-normal text-[#29231F]">
            {data.title || "Untitled"}
          </h3>

          {/* Description */}
          <div>
            <p className="text-sm leading-6 text-[#82756B]">
              {displayedDescription}
            </p>

            {isLongDescription && (
              <button
                type="button"
                onClick={() => setExpanded((prev) => !prev)}
                className="mt-1 cursor-pointer text-sm font-semibold text-[#E85B19] hover:text-[#C84618] hover:underline"
              >
                {expanded ? "Read Less" : "Read More"}
              </button>
            )}
          </div>

          {/* Tags */}
          <div className="flex flex-wrap gap-2">
            {tags.map((tag, index) => (
              <span
                key={`${tag}-${index}`}
                className="rounded-full bg-orange-100 px-3 py-1 text-xs font-medium text-orange-700"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>

        {/* Artist */}
        <div className="mt-auto border-t border-[#EEE1D4] pt-3">


          <p className="flex gap-2.5 font-serif text-lg font-medium text-[#29231F] items-center ">

<div className="flex h-10 w-10 shrink-0 items-center justify-center overflow-hidden rounded-full bg-[#E85B19] font-serif font-semibold text-white">
  {data?.artist?.image ? (
    <img
      src={data.artist.image}
      alt={`${data?.artist?.firstName || ""} profile`}
      className="h-full w-full object-cover"
    />
  ) : (
    <span>
      {data?.artist?.firstName?.[0]}
      {data?.artist?.lastName?.[0]}
    </span>
  )}
</div>
      
            {data?.artist?.firstName} {data?.artist?.lastName}

{
  data.commentsCount > 0 && (
    <div className="flex items-center gap-1.5 rounded-full bg-[#F9E5D5] px-2.5 py-1 text-lg font-semibold text-[#9B431F] shadow-sm">
      <TfiCommentsSmiley
        size={17}
        className="fill-[#E85B19] text-[#E85B19]"
      />
      <span>{data.commentsCount}</span>
    </div>
  )
}

          </p>

          <p className="text-sm text-[#82756B] mt-1.5">
            Artify Artist
          </p>
        </div>
{/* <p>{commentCount}</p> */}
      </div>
    </div>

    </div>
   
  );
};

export default LatestdataCard;
