import React, { useCallback, useEffect, useState, memo } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Send, MessageSquareReply, UserRoundPen, Trash, Check, X } from "lucide-react";
import {
  addComment,
  deleteComment,
  editComment,
  fetchComment,
} from "../../services/opertions/comments";
import { setCommentCount } from "../../Slices/slice/arworkSlice";
import toast from "react-hot-toast";

/* ---------- helpers ---------- */
const getInitials = (name = "") =>
  name
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((w) => w[0]?.toUpperCase() || "")
    .join("");

const formatDate = (iso) =>
  iso ? iso.split("T")[0].split("-").reverse().join("-") : "";

/* ---------- single comment ---------- */
const CommentItem = memo(function CommentItem({
  item,
  canModify,
  onDelete,
  onEdit,
}) {
  const [isEditing, setIsEditing] = useState(false);
  const [draft, setDraft] = useState(item.text);
  const [saving, setSaving] = useState(false);

  const startEdit = () => {
    setDraft(item.text);
    setIsEditing(true);
  };

  const cancelEdit = () => {
    setIsEditing(false);
    setDraft(item.text);
  };

  const saveEdit = async () => {
    const text = draft.trim();
    if (!text) return;
    if (text === item.text) return cancelEdit(); // nothing changed, skip API call

    setSaving(true);
    const ok = await onEdit(item._id, text);
    setSaving(false);
    if (ok) setIsEditing(false);
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter") {
      e.preventDefault();
      saveEdit();
    } else if (e.key === "Escape") {
      cancelEdit();
    }
  };

  return (
    <div className="flex gap-3 py-2">
      {item.profileImage ? (
        <img
          src={item.profileImage}
          alt={`${item.userName || "User"}'s profile`}
          className="h-11 w-11 flex-shrink-0 rounded-full object-cover"
        />
      ) : (
        <div className="flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-full bg-[#F5D7C1] text-sm font-bold font-serif text-[#A7471D]">
          {getInitials(item.userName)}
        </div>
      )}

      <div className="min-w-0 flex-1">
        <div className="flex flex-wrap items-center gap-3">
          <h4 className="font-semibold">{item.userName}</h4>
          <span className="text-xs text-[#82756B]">{formatDate(item.createdAt)}</span>
          {item.isEdited && <span className="text-xs italic text-[#82756B]">(edited)</span>}

          {/* <button
            type="button"
            className="ml-3 flex items-center gap-1 text-sm font-medium text-[#E85B19] hover:underline"
          >
            <MessageSquareReply size={15} />
            <span className="text-[#74675D]">Reply</span>
          </button> */}
        </div>

        {isEditing ? (
          <div className="mt-2 flex items-center gap-2">
            <input
              autoFocus
              type="text"
              value={draft}
              disabled={saving}
              onChange={(e) => setDraft(e.target.value)}
              onKeyDown={handleKeyDown}
              className="min-w-0 flex-1 rounded-full border border-[#F0DFD1] bg-[#FCF8F1] px-4 py-2"
            />
            <button
              type="button"
              onClick={saveEdit}
              disabled={saving || !draft.trim()}
              className="flex items-center gap-1 rounded-full bg-[#ED5B0B] px-3 py-1.5 text-sm font-semibold text-white hover:bg-[#C84618] disabled:opacity-50"
            >
              <Check size={15} /> {saving ? "Saving..." : "Save"}
            </button>
            <button
              type="button"
              onClick={cancelEdit}
              disabled={saving}
              className="flex items-center gap-1 rounded-full border border-[#F0DFD1] px-3 py-1.5 text-sm text-[#74675D] hover:bg-[#FCF8F1]"
            >
              <X size={15} /> Cancel
            </button>
          </div>
        ) : (
          <div className="flex flex-wrap items-center gap-x-5">
            <p className="mt-1 break-words text-[#59483F]">{item.text}</p>

            {canModify && (
              <>
                <button
                  type="button"
                  onClick={startEdit}
                  className="flex items-center gap-2 text-sm hover:text-[#E85B19]"
                >
                  <UserRoundPen size={18} /> Edit
                </button>
                <button
                  type="button"
                  onClick={() => onDelete(item._id)}
                  className="flex items-center gap-2 text-sm hover:text-red-600"
                >
                  <Trash size={18} /> Delete
                </button>
              </>
            )}
          </div>
        )}
      </div>
    </div>
  );
});

/* ---------- main component ---------- */
const Comments = ({ id }) => {
  const dispatch = useDispatch();
  const { user } = useSelector((state) => state.profile);
  const { token } = useSelector((state) => state.auth);

  const [comment, setComment] = useState("");
  const [comments, setComments] = useState([]);
  const [posting, setPosting] = useState(false);

  const loadComments = useCallback(async () => {
    const response = await dispatch(fetchComment(id));
    if (Array.isArray(response)) setComments(response);
  }, [dispatch, id]);

  useEffect(() => {
    if (id) loadComments();
  }, [id, loadComments]);

  // Keep the count in sync from ONE place (always a number)
  useEffect(() => {
    dispatch(setCommentCount(comments.length));
  }, [comments.length, dispatch]);

  const submitHandler = async (e) => {
    e.preventDefault();
    const text = comment.trim();
    if (!text || posting) return;
if (!token) {
  toast.error("Please log in to add a comment.");
  return;
}
    setPosting(true);
    await dispatch(addComment(id, text, token));
    setComment("");
    await loadComments(); // show the new comment immediately
    setPosting(false);
  };

const deleteHandler = async (commentId) => {
  const result = await dispatch(deleteComment(commentId, token));

  if (result?.success) {
    setFatchComment((prev) =>
      prev.filter((item) => item._id !== commentId)
    );

    dispatch(setCommentCount(FatchComment.length - 1));
  }
};


  // const deleteHandler = useCallback(
  //   async (commentId) => {
  //     if (!window.confirm("Delete this comment?")) return;
  //     const result = await dispatch(deleteComment(commentId, token));
  //     if (result?.success) {
  //       setComments((prev) => prev.filter((c) => c._id !== commentId));
  //     }
  //   },
  //   [dispatch, token]
  // );

  const editHandler = useCallback(
    async (commentId, text) => {
      const result = await dispatch(editComment(commentId, text, token));
      if (result?.success) {
        setComments((prev) =>
          prev.map((c) =>
            c._id === commentId ? { ...c, text, isEdited: true } : c
          )
        );
        return true;
      }
      return false;
    },
    [dispatch, token]
  );

  // Adjust the field name to whatever your backend returns (user / userId / author)
  const isOwner = (item) =>
    !!user?._id && (item.user === user._id || item.userId === user._id);

  return (
    <div className="mt-3">
      {/* Add comment */}
      <form
        onSubmit={submitHandler}
        className="flex flex-wrap items-center gap-2 border-[#F0DFD1] pb-5"
      >
        {user?.image ? (
          <img
            src={user.image}
            alt="Profile"
            className="h-11 w-11 rounded-full object-cover"
          />
        ) : (
          <div className="flex h-11 w-11 items-center justify-center rounded-full bg-[#F5D7C1] font-bold font-serif text-[#A7471D]">
            {(user?.firstName?.[0] || "") + (user?.lastName?.[0] || "")}
          </div>
        )}

        <input
          type="text"
          value={comment}
          placeholder="Add a comment..."
          onChange={(e) => setComment(e.target.value)}
          className="min-w-0 flex-1 rounded-full border border-[#F0DFD1] bg-[#FCF8F1] px-5 py-3"
        />

        <button
          type="submit"
          disabled={posting || !comment.trim()}
          className="flex items-center gap-1 rounded-full bg-[#ED5B0B] px-5 py-2 font-semibold text-white transition hover:bg-[#C84618] disabled:cursor-not-allowed disabled:opacity-50"
        >
          <Send size={17} />
          {posting ? "Posting..." : "Post"}
        </button>
      </form>

      {/* Comment list */}
      <div className="divide-y divide-[#F0DFD1]">
        {comments.length > 0 ? (
          comments.map((item) => (
            <CommentItem
              key={item._id}
              item={item}
              canModify={isOwner(item)}
              onDelete={deleteHandler}
              onEdit={editHandler}
            />
          ))
        ) : (
          <p className="py-8 text-center text-sm text-[#82756B]">
            No comments yet. Be the first to comment!
          </p>
        )}
      </div>
    </div>
  );
};

export default Comments;
