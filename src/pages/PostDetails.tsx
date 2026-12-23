import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router";
import { ArrowLeft, Bookmark, Heart, Pencil, Trash2 } from "lucide-react";
import Avatar from "../components/community/Avatar";
import ConfirmDialog from "../components/community/ConfirmDialog";
import LoginPrompt from "../components/LoginPrompt";
import PostImage from "../components/community/PostImage";
import PostText from "../components/community/PostText";
import TopicTag from "../components/community/TopicTag";
import {
  addComment,
  deleteComment,
  deletePost,
  getAgeColor,
  getComments,
  getPost,
  PREGNANCY_AGE,
  toggleLike,
  toggleSave,
  type Comment,
  type Post,
} from "../data/community";
import { timeAgo } from "../utils/timeAgo";
import { getCurrentUser, type User } from "../data/auth";

export default function PostDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const postId = Number(id);

  const [user, setUser] = useState<User | null>(null);
  const [post, setPost] = useState<Post | null>(null);
  const [comments, setComments] = useState<Comment[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [errorMessage, setErrorMessage] = useState("");
  const [commentText, setCommentText] = useState("");
  const [replyAnonymously, setReplyAnonymously] = useState(false);
  const [loginMessage, setLoginMessage] = useState("");
  const [commentError, setCommentError] = useState("");
  const [deletingPost, setDeletingPost] = useState(false);
  const [commentToDelete, setCommentToDelete] = useState<number | null>(null);

  useEffect(() => {
    window.scrollTo(0, 0);

    async function loadPage() {
      try {
        setUser(await getCurrentUser());
        setPost(await getPost(postId));
        setComments(await getComments(postId));
      } catch {
        setErrorMessage("This post could not be loaded. Check your connection and try again.");
      }
      setIsLoading(false);
    }
    loadPage();
  }, [postId]);

  if (isLoading) {
    return <p className="min-h-screen bg-community-background py-16 text-center font-community text-sm text-community-muted">Loading...</p>;
  }

  if (errorMessage !== "") {
    return <p className="min-h-screen bg-community-background px-4 py-16 text-center font-community text-rose-700">{errorMessage}</p>;
  }

  if (post === null) {
    return (
      <div className="min-h-screen bg-community-background px-4 py-16 text-center font-community text-community-text">
        <h1 className="text-xl font-semibold">This post doesn't exist anymore</h1>
        <Link to="/community" className="mt-4 inline-flex items-center gap-1 font-medium text-community-primary hover:underline">
          <ArrowLeft size={16} /> Back to community
        </Link>
      </div>
    );
  }

  const currentPost = post;

  async function refresh() {
    setPost(await getPost(postId));
    setComments(await getComments(postId));
  }

  const isMine = post.isMine;
  const isLiked = post.likedByMe;
  const isSaved = post.savedByMe;

  const mustReplyAnonymously = post.isAnonymous && isMine;

  async function handleLike() {
    if (user === null) {
      setLoginMessage("Log in to like posts");
      return;
    }
    await toggleLike(currentPost);
    await refresh();
  }

  async function handleSave() {
    if (user === null) {
      setLoginMessage("Log in to save posts");
      return;
    }
    await toggleSave(currentPost);
    await refresh();
  }

  async function confirmDeletePost() {
    try {
      await deletePost(currentPost);
      navigate("/community");
    } catch {
      setDeletingPost(false);
      setCommentError("The post could not be deleted. Please try again.");
    }
  }

  async function handleAddComment() {
    if (user === null) {
      setLoginMessage("Log in to reply");
      return;
    }
    if (commentText.trim() === "") {
      setCommentError("Write a reply before sending.");
      return;
    }
    try {
      await addComment(postId, commentText.trim(), user, replyAnonymously || mustReplyAnonymously);
      setCommentText("");
      setReplyAnonymously(false);
      await refresh();
    } catch {
      setCommentError("Your reply could not be sent. Please try again.");
    }
  }

  async function confirmDeleteComment() {
    if (commentToDelete === null) {
      return;
    }
    try {
      await deleteComment(commentToDelete);
    } catch {
      setCommentError("The reply could not be deleted. Please try again.");
    }
    setCommentToDelete(null);
    await refresh();
  }

  return (
    <div className="min-h-screen bg-community-background pb-16 font-community text-community-text">
      <div className="mx-auto max-w-[1000px] px-4 py-6 sm:px-6 sm:py-8">
        <Link to="/community" className="inline-flex items-center gap-1 text-sm font-medium text-community-primary hover:underline">
          <ArrowLeft size={16} /> Back to community
        </Link>

        <article className="mt-4 rounded-2xl border border-community-border bg-white p-4 sm:p-6">
          <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-2">
            <div className="flex min-w-0 items-center gap-3">
              <Avatar name={post.authorName} isAnonymous={post.isAnonymous} />
              <div className="min-w-0 leading-tight">
                <p className="truncate text-[15px] font-semibold">
                  {post.authorName}
                  {isMine && <span className="font-normal text-community-muted"> (you)</span>}
                </p>
                <p className="mt-0.5 text-[13px] text-community-muted">{timeAgo(post.createdAt)}</p>
              </div>
            </div>
            <div className="flex flex-wrap items-center gap-1.5">
              {post.age !== PREGNANCY_AGE && (
                <span className={"rounded-md px-2 py-0.5 text-xs font-medium " + getAgeColor(post.age)}>{post.age}</span>
              )}
              <TopicTag topic={post.topic} />
            </div>
          </div>

          <div className="mt-4">
            <PostText text={post.body} short={false} />
          </div>

          {post.imageUrl !== null && <PostImage src={post.imageUrl} />}

          <div className="mt-5 flex flex-wrap items-center gap-5 border-t border-community-border pt-3 text-sm font-medium text-community-muted">
            <button
              onClick={handleLike}
              className="flex cursor-pointer items-center gap-1.5 rounded-md hover:text-rose-500"
              aria-label="Like"
              aria-pressed={isLiked}
            >
              {isLiked ? <Heart size={19} className="fill-rose-400 text-rose-500" /> : <Heart size={19} />}
              {post.likeCount}
            </button>
            <button
              onClick={handleSave}
              aria-pressed={isSaved}
              className={
                isSaved
                  ? "flex cursor-pointer items-center gap-1.5 text-community-primary"
                  : "flex cursor-pointer items-center gap-1.5 hover:text-community-primary"
              }
            >
              {isSaved ? <Bookmark size={19} className="fill-community-primary" /> : <Bookmark size={19} />}
              {isSaved ? "Saved" : "Save"}
            </button>

            {isMine && (
              <div className="ml-auto flex gap-4">
                <Link to={"/community/edit/" + post.id} className="flex items-center gap-1.5 hover:text-community-text">
                  <Pencil size={16} /> Edit
                </Link>
                <button onClick={() => setDeletingPost(true)} className="flex cursor-pointer items-center gap-1.5 text-rose-600 hover:underline">
                  <Trash2 size={16} /> Delete
                </button>
              </div>
            )}
          </div>
        </article>

        <h2 className="mt-8 text-lg font-semibold">
          {comments.length} {comments.length === 1 ? "reply" : "replies"}
        </h2>

        {comments.length === 0 ? (
          <p className="mt-3 text-sm text-community-muted">No replies yet. Your experience could really help.</p>
        ) : (
          <div className="mt-3 divide-y divide-community-border rounded-2xl border border-community-border bg-white">
            {comments.map((comment) => {
              const isMyComment = comment.isMine;

              const showAuthorBadge = comment.isPostAuthor;

              return (
                <div key={comment.id} className="p-4">
                  <div className="flex items-center gap-3">
                    <Avatar name={comment.authorName} isAnonymous={comment.isAnonymous} />
                    <div className="min-w-0 leading-tight">
                      <p className="text-[15px] font-semibold">
                        {comment.authorName}
                        {showAuthorBadge && (
                          <span className="ml-2 rounded-md bg-community-light px-1.5 py-0.5 text-xs font-medium text-community-primary-hover">
                            Author
                          </span>
                        )}
                      </p>
                      <p className="mt-0.5 text-[13px] text-community-muted">{timeAgo(comment.createdAt)}</p>
                    </div>
                    {isMyComment && (
                      <button
                        onClick={() => setCommentToDelete(comment.id)}
                        className="ml-auto cursor-pointer text-community-muted hover:text-rose-600"
                        aria-label="Delete reply"
                      >
                        <Trash2 size={16} />
                      </button>
                    )}
                  </div>
                  <p className="mt-2 whitespace-pre-line wrap-anywhere text-[15px] text-community-body">{comment.body}</p>
                </div>
              );
            })}
          </div>
        )}

        {user === null ? (
          <div className="mt-4 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-community-border bg-white p-4">
            <p className="text-[15px] text-community-body">Log in to reply and share your experience.</p>
            <button
              onClick={() => setLoginMessage("Log in to reply")}
              className="h-10 cursor-pointer rounded-[10px] bg-community-primary px-5 text-sm font-semibold text-white hover:bg-community-primary-hover"
            >
              Log in to reply
            </button>
          </div>
        ) : (
          <div className="mt-4 rounded-2xl border border-community-border bg-white p-4">
            <textarea
              value={commentText}
              onChange={(e) => {
                setCommentText(e.target.value);
                setCommentError("");
              }}
              aria-label="Write a reply"
              maxLength={500}
              rows={3}
              placeholder="Write a reply..."
              className="w-full resize-none rounded-[10px] border border-community-border px-3 py-2.5 text-[15px] outline-none placeholder:text-community-muted focus:border-community-primary"
            />
            <div className="mt-1 flex justify-between gap-3 text-xs">
              <span className="text-rose-600">{commentError}</span>
              <span className="text-community-muted">{commentText.length}/500</span>
            </div>
            <div className="mt-3 flex flex-wrap items-center justify-between gap-3">
              {mustReplyAnonymously ? (
                <p className="text-sm text-community-muted">You're replying anonymously as the author.</p>
              ) : (
                <label className="flex cursor-pointer items-center gap-2 text-sm text-community-muted">
                  <input
                    type="checkbox"
                    checked={replyAnonymously}
                    onChange={(e) => setReplyAnonymously(e.target.checked)}
                    className="h-4 w-4 accent-community-primary"
                  />
                  Reply anonymously
                </label>
              )}
              <button
                onClick={handleAddComment}
                className="h-10 cursor-pointer rounded-[10px] bg-community-primary px-5 text-sm font-semibold text-white hover:bg-community-primary-hover"
              >
                Reply
              </button>
            </div>
          </div>
        )}
      </div>

      {loginMessage !== "" && <LoginPrompt message={loginMessage} onClose={() => setLoginMessage("")} />}

      {deletingPost && (
        <ConfirmDialog
          title="Delete post?"
          message="This post and its replies will be permanently deleted. This action cannot be undone."
          onConfirm={confirmDeletePost}
          onCancel={() => setDeletingPost(false)}
        />
      )}

      {commentToDelete !== null && (
        <ConfirmDialog
          title="Delete reply?"
          message="Are you sure you want to delete this reply?"
          onConfirm={confirmDeleteComment}
          onCancel={() => setCommentToDelete(null)}
        />
      )}
    </div>
  );
}
