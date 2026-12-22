import { useState } from "react";
import { Link, useNavigate } from "react-router";
import { Bookmark, Ellipsis, Heart, MessageCircle, Pencil, Trash2 } from "lucide-react";
import { getAgeColor, PREGNANCY_AGE, type Post } from "../../data/community";
import { timeAgo } from "../../utils/timeAgo";
import Avatar from "./Avatar";
import PostImage from "./PostImage";
import PostText from "./PostText";
import TopicTag from "./TopicTag";

type PostCardProps = {
  post: Post;
  onLike: (post: Post) => void;
  onSave: (post: Post) => void;
  onDelete: (post: Post) => void;
};

export default function PostCard({ post, onLike, onSave, onDelete }: PostCardProps) {
  const navigate = useNavigate();
  const [menuOpen, setMenuOpen] = useState(false);

  const isMine = post.isMine;
  const isLiked = post.likedByMe;
  const isSaved = post.savedByMe;
  const commentCount = post.commentCount;

  let replyText = commentCount + " replies";
  if (commentCount === 0) {
    replyText = "Reply";
  }
  if (commentCount === 1) {
    replyText = "1 reply";
  }

  return (
    <article className="rounded-2xl border border-community-border bg-white p-4 transition-colors hover:border-community-primary/40 sm:p-6">

      <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-2">
        <div className="flex min-w-0 items-center gap-3">
          <Avatar name={post.authorName} isAnonymous={post.isAnonymous} />
          <div className="min-w-0 leading-tight">
            <p className="truncate text-[15px] font-semibold text-community-text">
              {post.authorName}
              {isMine && <span className="font-normal text-community-muted"> (you)</span>}
            </p>
            <p className="mt-0.5 text-[13px] text-community-muted">{timeAgo(post.createdAt)}</p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-1.5">
          {post.age !== PREGNANCY_AGE && (
            <span className={"rounded-md px-2 py-0.5 text-xs font-medium text-community-text " + getAgeColor(post.age)}>
              {post.age}
            </span>
          )}
          <TopicTag topic={post.topic} />

          {isMine && (
            <div
              className="relative"
              onKeyDown={(e) => {
                if (e.key === "Escape") {
                  setMenuOpen(false);
                }
              }}
            >
              <button
                onClick={() => setMenuOpen(!menuOpen)}
                className="cursor-pointer rounded-md p-1 text-community-muted hover:bg-community-light"
                aria-label="Post options"
                aria-expanded={menuOpen}
              >
                <Ellipsis size={18} />
              </button>

              {menuOpen && <div className="fixed inset-0 z-10" onClick={() => setMenuOpen(false)} />}

              {menuOpen && (
                <div className="absolute right-0 z-20 mt-1 w-36 rounded-lg border border-community-border bg-white p-1 shadow-sm">
                  <Link
                    to={"/community/edit/" + post.id}
                    className="flex items-center gap-2 rounded-md px-3 py-2 text-sm text-community-text hover:bg-community-light"
                  >
                    <Pencil size={14} /> Edit post
                  </Link>
                  <button
                    onClick={() => {
                      setMenuOpen(false);
                      onDelete(post);
                    }}
                    className="flex w-full cursor-pointer items-center gap-2 rounded-md px-3 py-2 text-sm text-rose-600 hover:bg-rose-50"
                  >
                    <Trash2 size={14} /> Delete
                  </button>
                </div>
              )}
            </div>
          )}
        </div>
      </div>

      <div onClick={() => navigate("/community/" + post.id)} className="mt-3 cursor-pointer">
        <PostText text={post.body} short={true} />
      </div>

      {post.imageUrl !== null && <PostImage src={post.imageUrl} />}

      <div className="mt-4 flex items-center gap-5 border-t border-community-border pt-3 text-sm font-medium text-community-muted">
        <button
          onClick={() => onLike(post)}
          className="flex cursor-pointer items-center gap-1.5 rounded-md hover:text-rose-500"
          aria-label="Like"
          aria-pressed={isLiked}
        >
          {isLiked ? <Heart size={19} className="fill-rose-400 text-rose-500" /> : <Heart size={19} />}
          {post.likeCount}
        </button>

        <Link to={"/community/" + post.id} className="flex items-center gap-1.5 hover:text-community-text">
          <MessageCircle size={19} />
          {replyText}
        </Link>

        <button
          onClick={() => onSave(post)}
          aria-pressed={isSaved}
          className={
            isSaved
              ? "ml-auto flex cursor-pointer items-center gap-1.5 text-community-primary"
              : "ml-auto flex cursor-pointer items-center gap-1.5 hover:text-community-primary"
          }
        >
          {isSaved ? <Bookmark size={19} className="fill-community-primary" /> : <Bookmark size={19} />}
          {isSaved ? "Saved" : "Save"}
        </button>
      </div>
    </article>
  );
}
