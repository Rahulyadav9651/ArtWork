import React, { useState, useEffect } from "react";
import {
  ChevronLeft,
  ChevronRight,
  Heart,
  Share2,
} from "lucide-react";
import { FaRegShareFromSquare } from "react-icons/fa6";
import { useNavigate } from "react-router-dom";

const CategoryCard = ({ data = [] }) => {
  const [page, setPage] = useState(1);
  const navigate = useNavigate();

  const itemsPerPage = 6;
  const totalPages = Math.ceil(data.length / itemsPerPage);

  // Reset page when category/data changes
  useEffect(() => {
    setPage(1);
  }, [data]);

  // Pagination
  const startIndex = (page - 1) * itemsPerPage;
  const currentData = data.slice(
    startIndex,
    startIndex + itemsPerPage
  );

  const previousPage = () => {
    setPage((prev) => Math.max(prev - 1, 1));
  };

  const nextPage = () => {
    setPage((prev) => Math.min(prev + 1, totalPages));
  };

  return (
    <div className="flex w-full min-w-0 flex-col gap-4 sm:gap-6 lg:gap-8">

      {/* Artwork Grid */}
      <div className="m-2 grid min-w-0 cursor-pointer grid-cols-2 gap-2 sm:m-4 sm:grid-cols-2 sm:gap-4 lg:m-5 xl:grid-cols-3">

        {currentData.map((artwork) => (
          <div
            key={artwork._id}
            className="group relative min-w-0 overflow-hidden rounded-lg"
            onClick={() => navigate(`/pagesDetails/${artwork._id}`)}
          >
            {/* Artwork Image */}
            <img
              src={artwork.imageUrl}
              alt={artwork.title || "Artwork"}
              className="h-36 w-full rounded-lg object-cover transition-transform duration-300 group-hover:scale-105 sm:h-52 md:h-60 lg:h-64"
            />

            {/* Like Count */}
            <div className="absolute right-1.5 top-1.5 z-10 rounded-full bg-black/70 px-2 py-1 sm:right-3 sm:top-3 sm:px-3 sm:py-1.5">
              <span className="flex items-center gap-1 text-xs text-white sm:text-sm">
                <Heart size={14} />
                {artwork.likes?.length || 0}
              </span>
            </div>

            {/* Bottom Overlay */}
            <div className="absolute bottom-0 left-0 right-0 flex items-center justify-between bg-gradient-to-t from-black/80 to-transparent p-2 sm:p-3">

              {/* Artist Name */}
              <div className="flex min-w-0 items-center gap-1.5 font-medium text-white sm:gap-2">

                <div className="flex h-7 w-7 shrink-0 items-center justify-center overflow-hidden rounded-full bg-[#E85B19] font-serif text-xs sm:h-9 sm:w-9 sm:text-sm">

                  {artwork?.artist?.image ? (
                    <img
                      src={artwork.artist.image}
                      alt="Artist"
                      className="h-full w-full rounded-full object-cover"
                    />
                  ) : (
                    <span>
                      {artwork?.artist?.firstName?.[0]}
                      {artwork?.artist?.lastName?.[0]}
                    </span>
                  )}

                </div>

                <span className="truncate text-[10px] sm:text-sm">
                  {artwork.artist?.firstName}{" "}
                  {artwork.artist?.lastName}
                </span>

              </div>

              {/* Share Button */}

            </div>
          </div>
        ))}

      </div>

      {/* Pagination */}
      {totalPages > 1 && (
        <div className="flex flex-wrap items-center justify-center gap-1.5 px-2 sm:gap-3">

          <button
            type="button"
            onClick={previousPage}
            disabled={page === 1}
            className="rounded-full p-1.5 transition hover:bg-gray-200 disabled:cursor-not-allowed disabled:opacity-40 sm:p-2"
            aria-label="Previous page"
          >
            <ChevronLeft size={20} className="sm:h-[22px] sm:w-[22px]" />
          </button>

          {Array.from({ length: totalPages }, (_, index) => (
            <button
              type="button"
              key={index + 1}
              onClick={() => setPage(index + 1)}
              className={`rounded-lg px-2.5 py-1.5 text-xs transition sm:px-3 sm:py-2 sm:text-sm ${
                page === index + 1
                  ? "bg-orange-600 text-white"
                  : "bg-gray-100 hover:bg-gray-200"
              }`}
            >
              {index + 1}
            </button>
          ))}

          <button
            type="button"
            onClick={nextPage}
            disabled={page === totalPages}
            className="rounded-full p-1.5 transition hover:bg-gray-200 disabled:cursor-not-allowed disabled:opacity-40 sm:p-2"
            aria-label="Next page"
          >
            <ChevronRight size={20} className="sm:h-[22px] sm:w-[22px]" />
          </button>

        </div>
      )}

    </div>
  );
};

export default CategoryCard;