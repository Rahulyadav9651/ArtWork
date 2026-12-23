import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import {
  Star,
  Heart,
  MessageCircleMore,
  Share2,
  Bookmark,
  Eye,
  CalendarDays,
  MessageCircle,
  ArrowRight,
} from "lucide-react";
import { toast } from "react-hot-toast";
import { getArtworkByid, artByArtist } from "../../services/opertions/ArtWork";
import { likeCount, setLike } from "../../services/opertions/Likes";
import Comments from "../pages/Comments";

const PageDetails = () => {
  const { id } = useParams();
  const dispatch = useDispatch();

  const { token } = useSelector((state) => state.auth);
  const { user } = useSelector((state) => state.profile);

  const [cardDetails, setCardDetails] = useState(null);
  const [liked, setLiked] = useState(false);
  const [likesCount, setLikesCount] = useState(0);
  const [likeLoading, setLikeLoading] = useState(false);
  const [loading, setLoading] = useState(true);
  const [saved, setSaved] = useState(false);
  const [allArt, setAllArt] = useState([]);
  const [visibleImage, setVisibleImage] = useState(4); // number of images shown

  const artistId = cardDetails?.artist?._id;

  const {commentCount}= useSelector((state)=>state.art);
 
console.log("artistId", cardDetails)

  // Fetch artwork details
  useEffect(() => {
    if (!id) return;
    let cancelled = false;

    const fetchDetails = async () => {
      try {
        setLoading(true);
        const result = await dispatch(getArtworkByid(id));
        if (!cancelled) setCardDetails(result || null);
      } catch (error) {
        console.error("Fetch artwork error:", error);
        if (!cancelled) toast.error("Unable to fetch artwork details");
      } finally {
        if (!cancelled) setLoading(false);
      }
    };

    fetchDetails();
    return () => {
      cancelled = true;
    };
  }, [id, dispatch]);

  // Fetch artist's artworks (runs only when the artist changes)
  useEffect(() => {
    if (!artistId) return;
    let cancelled = false;

    const Artistcard = async () => {
      try {
        const response = await dispatch(artByArtist(artistId));
        if (!cancelled) {
          setAllArt(Array.isArray(response) ? response : []);
          setVisibleImage(4);
        }
      } catch (error) {
        console.error("Error fetching artist artwork:", error);
      }
    };

    Artistcard();
    return () => {
      cancelled = true;
    };
  }, [artistId, dispatch]);

  // FIX: visibleImage is a number, so just add/reset it
  const ImageHandler = () => {
    setVisibleImage((prev) => Math.min(prev + 4, allArt.length));
  };

  const LessHandler = () => {
    setVisibleImage(4);
  };

  // Initialize likes from artwork details
  useEffect(() => {
    if (!cardDetails) return;

    const artworkLikes = cardDetails.likes || [];
    setLikesCount(artworkLikes.length);

    const isAlreadyLiked = user?._id
      ? artworkLikes.some((like) => {
          const likedUserId = typeof like === "object" ? like._id : like;
          return likedUserId?.toString() === user._id.toString();
        })
      : false;

    setLiked(isAlreadyLiked);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [cardDetails?._id, user?._id]);

  // Fetch latest like count and liked status
  useEffect(() => {
    if (!cardDetails?._id) return;
    let cancelled = false;

    const fetchLike = async () => {
      try {
        const result = await dispatch(
          likeCount({ id: cardDetails._id, token })
        );

        if (!cancelled && result?.success) {
          setLikesCount(result.likesCount);
          setLiked(result.isLiked);
        }
      } catch (error) {
        console.error("Fetch like count error:", error);
      }
    };

    fetchLike();
    return () => {
      cancelled = true;
    };
  }, [dispatch, cardDetails?._id, token]);

  // Toggle like
  const HandleLike = async () => {
    if (!token) {
      toast.error("Please login first to like this artwork");
      return;
    }

    if (!cardDetails?._id || likeLoading) return;

    const previousLiked = liked;
    const previousCount = likesCount;

    // Optimistic update
    setLiked(!previousLiked);
    setLikesCount(
      previousLiked ? Math.max(0, previousCount - 1) : previousCount + 1
    );

    setLikeLoading(true);

    try {
      const result = await dispatch(
        setLike({ id: cardDetails._id, token })
      );

      if (!result?.success) {
        setLiked(previousLiked);
        setLikesCount(previousCount);
        return;
      }

      // Update using actual backend response
      setLiked(result.liked);
      setLikesCount(result.likesCount);
    } catch (error) {
      setLiked(previousLiked);
      setLikesCount(previousCount);
      console.error("HandleLike error:", error);
      toast.error("Unable to update like");
    } finally {
      setLikeLoading(false);
    }
  };

  const handleShare = async () => {
    const url = window.location.href;

    try {
      if (navigator.share) {
        await navigator.share({ title: cardDetails?.title, url });
      } else {
        await navigator.clipboard.writeText(url);
        alert("Link copied!");
      }
    } 
    
    
    
    catch (error) {
      if (error.name !== "AbortError") {
        console.error("Share failed:", error);
      }
    }
  };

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

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#FCF8F1]">
        <div className="h-10 w-10 animate-spin rounded-full border-4 border-[#ED5B0B] border-t-transparent" />
      </div>
    );
  }

  if (!cardDetails) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#FCF8F1]">
        <p className="text-lg font-semibold text-[#59483F]">
          Artwork not found.
        </p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#FCF8F1] text-[#29231F]">
      <section className="mx-auto flex max-w-6xl flex-col gap-6 px-4 py-8 sm:px-6 lg:flex-row lg:items-start lg:gap-10 lg:py-12">
        {/* Artwork Image */}
        <div className="group flex w-full items-center justify-center overflow-hidden rounded-2xl border border-[#EEE1D4] bg-white shadow-sm lg:sticky lg:top-6 lg:w-1/2">
          <img
            src={cardDetails.imageUrl}
            alt={cardDetails.title || "Artwork"}
            className="h-[350px] w-full cursor-zoom-in object-contain sm:h-[480px] lg:h-[520px]"
          />
        </div>

        {/* Artwork Details */}
        <div className="flex w-full flex-col lg:w-1/2">
          <p className="inline-flex w-fit items-center gap-1.5 rounded-full bg-[#FFE6CE] px-3 py-1.5 text-sm font-semibold text-[#D94D12]">
            <Star size={16} />
            {cardDetails.category}
          </p>

          <h1 className="mt-4 text-2xl font-bold tracking-tight text-[#211C1A] sm:text-3xl">
            {cardDetails.title}
          </h1>

          <div className="mt-3 h-1 w-16 rounded-full bg-[#D94D12]" />

          <p className="mt-4 whitespace-pre-line text-base leading-7 text-[#59483F] sm:text-lg">
            {cardDetails.description}
          </p>

          {/* Tags */}
          <div className="mt-4 flex flex-wrap gap-2">
            {cardDetails.tags?.flat(Infinity).map((tag, index) => {
              const cleanTag = String(tag).replace(/["[\]]/g, "").trim();

              return cleanTag ? (
                <span
                  key={index}
                  className="rounded-full bg-orange-100 px-3 py-1 text-xs font-medium text-orange-700"
                >
                  {cleanTag}
                </span>
              ) : null;
            })}
          </div>

          {/* Artist Details */}
          <div className="mt-6 flex items-center gap-3 rounded-xl bg-[#FDEBD9] p-3">
            {cardDetails.artist?.image ? (
              <img
                src={cardDetails.artist.image}
                alt="Artist"
                className="h-12 w-12 rounded-full object-cover"
              />
            ) : (
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[#EAC5A8] text-base font-semibold uppercase text-[#493B30]">
                {cardDetails.artist?.firstName?.[0]}
                {cardDetails.artist?.lastName?.[0]}
              </div>
            )}

            <p className="text-base font-medium text-[#29231F]">
              {cardDetails.artist?.firstName} {cardDetails.artist?.lastName}
            </p>
          </div>

          {/* Like Button */}
          <div className="mt-6 flex w-full items-center justify-between">
            <button
              type="button"
              onClick={HandleLike}
              disabled={likeLoading}
              className={`flex items-center gap-2 rounded-full px-8 py-3 font-semibold text-white transition-all duration-200 ${
                liked ? "bg-[#C84618]" : "bg-[#ED5B0B] hover:bg-[#D94D12]"
              } ${
                likeLoading ? "cursor-not-allowed opacity-60" : "cursor-pointer"
              }`}
            >
              <Heart
                size={21}
                fill={liked ? "white" : "none"}
                strokeWidth={2}
              />

              <span>
                {likesCount} {likesCount === 1 ? "Like" : "Likes"}
              </span>
            </button>

            <div className="flex items-center justify-between gap-2 rounded-full border border-black/20 px-8 py-3">
              <MessageCircleMore size={18} />
             {commentCount} Comment
            </div>

            <div
              className="flex h-12 w-12 cursor-pointer items-center justify-center gap-2 rounded-full border border-black/20"
              onClick={handleShare}
            >
              <Share2 size={20} />
            </div>

            <div
              className={`flex h-12 w-12 cursor-pointer items-center justify-center gap-2 rounded-full border border-black/20 ${
                saved ? "text-[#E85B19]" : "text-[#59483F]"
              }`}
              onClick={() => setSaved((prev) => !prev)}
            >
              <Bookmark size={22} fill={saved ? "currentColor" : "none"} />
            </div>
          </div>

          {/* Artwork metadata */}
          <div className="mt-5 flex flex-wrap items-center gap-x-7 gap-y-3 border-t border-[#EEDFD3] pt-4 text-sm text-[#74675D]">
            <span className="flex items-center gap-2">
              <CalendarDays size={19} />
              Uploaded {formatDate(cardDetails.createdAt)}
            </span>

            <span className="flex items-center gap-2">
              <Eye size={20} />
              {2 * likesCount} Views
            </span>
          </div>
        </div>
      </section>

      {/* Comments and related artworks */}
      <section className="mt-1 grid grid-cols-1 items-start gap-5 xl:grid-cols-[2fr_1fr]">
        {/* Comments */}
        <div className="rounded-2xl border border-[#F0DFD1] bg-white p-5 shadow-sm sm:p-7">

<div className="flex gap-2.5 items-center font-bold font-serif text-2xl ">
  <MessageCircle size={20}  className="text-[#E85B19]"/>
 <p>Comments {commentCount} </p>
</div>
<Comments id={id}/>
        </div>

        <aside className="rounded-2xl border border-[#F0DFD1] bg-white p-5 shadow-sm">
          <div className="mb-4 flex justify-between">
            <h2 className="font-serif text-xl font-bold">Related Artworks</h2>

            {/* View More / View Less (single copy) */}
            <div className="flex items-center gap-4">
              {visibleImage < allArt.length && (
                <p
                  className="flex cursor-pointer items-center gap-1 text-sm font-semibold text-[#E85B19] hover:underline"
                  onClick={ImageHandler}
                >
                  View More <ArrowRight size={14} />
                </p>
              )}

              {visibleImage > 4 && (
                <p
                  className="cursor-pointer text-sm font-semibold text-[#E85B19] hover:underline"
                  onClick={LessHandler}
                >
                  View Less
                </p>
              )}
            </div>
          </div>

          <div>
            {allArt.length > 0 ? (
              <div className="grid cursor-pointer grid-cols-2 gap-3">
                {allArt.slice(0, visibleImage).map((item) => (
                  <div key={item._id} className="group min-w-0 text-left">
                    <div className="overflow-hidden rounded-xl bg-[#FCF8F1]">
                      <img
                        src={item.imageUrl}
                        alt={item.title}
                        loading="lazy"
                        className="h-32 w-full object-cover transition duration-300 group-hover:scale-105"
                      />
                    </div>

                    <h3 className="mt-2 truncate text-sm font-semibold transition group-hover:text-[#E85B19]">
                      {item.title}
                    </h3>

                    <span className="mt-1 flex items-center gap-1 text-xs text-[#74675D]">
                      <Heart size={14} className="text-[#E85B19]" />
                      {Array.isArray(item.likes)
                        ? item.likes.length
                        : item.likes || 0}
                    </span>
                  </div>
                ))}
              </div>
            ) : (
              <p className="py-5 text-center text-sm text-[#82756B]">
                No related artworks available.
              </p>
            )}
          </div>
        </aside>
      </section>


    </div>
  );
};

export default PageDetails;
