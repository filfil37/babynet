import { useEffect, useRef, useState, type ChangeEvent, type FormEvent } from "react";
import { Link, useNavigate, useParams, useSearchParams } from "react-router";
import { ImagePlus, Info, X } from "lucide-react";
import Avatar from "../components/community/Avatar";
import {
  addPost,
  ageGroups,
  getPost,
  PREGNANCY_AGE,
  showNewPostFirst,
  topics,
  updatePost,
  type Post,
} from "../data/community";
import { getCurrentUser, type User } from "../data/auth";

const MAX_LENGTH = 1500;
const MAX_IMAGE_SIZE = 5 * 1024 * 1024;
const ALLOWED_TYPES = ["image/jpeg", "image/png", "image/webp"];

const selectStyle =
  "h-11 w-full cursor-pointer disabled:cursor-default disabled:bg-community-background disabled:text-community-muted rounded-[10px] border border-community-border bg-white px-3 text-[15px] outline-none focus:border-community-primary";

function releasePreview(url: string | null) {
  if (url !== null && url.startsWith("blob:")) {
    URL.revokeObjectURL(url);
  }
}

export default function PostForm() {
  const { id } = useParams();
  const [user, setUser] = useState<User | null>(null);
  const [editingPost, setEditingPost] = useState<Post | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    window.scrollTo(0, 0);

    async function loadPage() {
      try {
        setUser(await getCurrentUser());
        if (id !== undefined) {
          setEditingPost(await getPost(Number(id)));
        }
      } catch {
      }
      setIsLoading(false);
    }
    loadPage();
  }, [id]);

  if (isLoading) {
    return <p className="min-h-screen bg-community-background py-16 text-center font-community text-sm text-community-muted">Loading...</p>;
  }

  if (user === null) {
    return <Message title="Log in to create a post" text="Join BabyNet to connect with other parents." />;
  }

  if (id !== undefined && (editingPost === null || !editingPost.isMine)) {
    return <Message title="You can only edit your own posts" text="Go back to the community to see all posts." />;
  }

  return <PostFormContent user={user} editingPost={editingPost} />;
}

type PostFormContentProps = {
  user: User;
  editingPost: Post | null;
};

function PostFormContent({ user, editingPost }: PostFormContentProps) {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();

  const [body, setBody] = useState(editingPost ? editingPost.body : "");
  const [age, setAge] = useState(() => {
    const startAge = editingPost ? editingPost.age : searchParams.get("age") ?? "";
    return startAge === PREGNANCY_AGE ? "" : startAge;
  });
  const [topic, setTopic] = useState(editingPost ? editingPost.topic : searchParams.get("topic") ?? "");
  const [isAnonymous, setIsAnonymous] = useState(editingPost ? editingPost.isAnonymous : false);
  const [imageUrl, setImageUrl] = useState<string | null>(editingPost ? editingPost.imageUrl : null);
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [error, setError] = useState("");
  const [imageError, setImageError] = useState("");
  const [isSaving, setIsSaving] = useState(false);

  const isPregnancy = topic === "Pregnancy";

  const latestImage = useRef<string | null>(null);

  useEffect(() => {
    latestImage.current = imageUrl;
  }, [imageUrl]);

  useEffect(() => {
    return () => {
      releasePreview(latestImage.current);
    };
  }, []);

  function handleImageChange(e: ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    e.target.value = "";
    if (!file) {
      return;
    }

    if (!ALLOWED_TYPES.includes(file.type)) {
      setImageError("Please choose a JPG, PNG or WebP photo.");
      return;
    }
    if (file.size > MAX_IMAGE_SIZE) {
      setImageError("This photo is too large. The limit is 5 MB.");
      return;
    }

    releasePreview(imageUrl);
    setImageUrl(URL.createObjectURL(file));
    setImageFile(file);
    setImageError("");
  }

  function removeImage() {
    releasePreview(imageUrl);
    setImageUrl(null);
    setImageFile(null);
  }

  function handleClose() {
    navigate("/community");
  }

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();

    if (body.trim() === "") {
      setError("Write something before posting.");
      return;
    }
    if (!isPregnancy && age === "") {
      setError("Choose an age group.");
      return;
    }
    if (topic === "") {
      setError("Choose a topic.");
      return;
    }

    const postAge = isPregnancy ? PREGNANCY_AGE : age;
    const data = { body: body.trim(), age: postAge, topic, isAnonymous };
    setIsSaving(true);

    try {
      if (editingPost) {
        const keptImageUrl = imageFile !== null ? null : imageUrl;
        await updatePost(editingPost, data, keptImageUrl, imageFile, user);
      } else {
        await addPost(data, imageFile, user);
        showNewPostFirst(postAge, topic);
      }
      navigate("/community");
    } catch {
      setError("Your post could not be saved. Please try again.");
      setIsSaving(false);
    }
  }

  return (
    <div className="min-h-screen bg-community-background font-community text-community-text">
      <div className="mx-auto max-w-[680px] px-4 py-6 sm:py-10">
        <form onSubmit={handleSubmit} className="rounded-2xl border border-community-border bg-white p-5 sm:p-7">

          <div className="flex items-center justify-between">
            <h1 className="text-xl font-bold">{editingPost ? "Edit post" : "New post"}</h1>
            <button
              type="button"
              onClick={handleClose}
              className="cursor-pointer rounded-lg p-1.5 text-community-muted hover:bg-community-light"
              aria-label="Close"
            >
              <X size={20} />
            </button>
          </div>

          <div className="mt-4 flex items-center gap-3">
            <Avatar name={user.name} isAnonymous={isAnonymous} />
            <div className="leading-tight">
              <p className="text-[15px] font-semibold">{isAnonymous ? "Anonymous parent" : user.name}</p>
              <p className="text-[13px] text-community-muted">Posting to Community</p>
            </div>
          </div>

          <textarea
            value={body}
            onChange={(e) => {
              setBody(e.target.value);
              setError("");
            }}
            maxLength={MAX_LENGTH}
            rows={6}
            placeholder="What would you like to ask or share with other parents?"
            className="mt-4 w-full resize-y rounded-[10px] border border-community-border px-3 py-2.5 text-base outline-none placeholder:text-community-muted focus:border-community-primary"
          />
          <p className="mt-1 text-right text-xs text-community-muted">
            {body.length}/{MAX_LENGTH}
          </p>

          <div className="mt-3 grid gap-3 sm:grid-cols-2">
            <select
              value={isPregnancy ? PREGNANCY_AGE : age}
              disabled={isPregnancy}
              onChange={(e) => {
                setAge(e.target.value);
                setError("");
              }}
              className={selectStyle}
              aria-label="Age group"
            >
              {isPregnancy ? (
                <option value={PREGNANCY_AGE}>No child's age needed</option>
              ) : (
                <>
                  <option value="">Choose an age group</option>

                  {ageGroups.slice(1).map((group) => (
                    <option key={group.label}>{group.label}</option>
                  ))}
                </>
              )}
            </select>
            <select
              value={topic}
              onChange={(e) => {
                setTopic(e.target.value);
                setError("");
              }}
              className={selectStyle}
              aria-label="Topic"
            >
              <option value="">Choose a topic</option>

              {topics.slice(1).map((t) => (
                <option key={t}>{t}</option>
              ))}
            </select>
          </div>
          {!isPregnancy && (
            <p className="mt-1.5 text-xs text-community-muted">Expecting? Choose the Pregnancy topic, no age needed.</p>
          )}

          {imageUrl === null ? (
            <div className="mt-4">
              <label className="flex cursor-pointer items-center justify-center gap-2 rounded-[10px] border border-dashed border-community-border py-4 text-sm font-medium text-community-primary focus-within:ring-2 focus-within:ring-community-primary hover:bg-community-light">
                <ImagePlus size={18} />
                Add photo

                <input type="file" accept=".jpg,.jpeg,.png,.webp" onChange={handleImageChange} className="sr-only" />
              </label>
              <p className="mt-1.5 text-center text-xs text-community-muted">1 photo · JPG, PNG or WebP · Max 5 MB</p>
            </div>
          ) : (
            <div className="mt-4">
              <div className="relative">
                <img src={imageUrl} alt="Selected photo" className="max-h-72 w-full rounded-xl object-cover" />
                <button
                  type="button"
                  onClick={removeImage}
                  className="absolute right-2 top-2 cursor-pointer rounded-full bg-white/90 p-1.5 text-community-text hover:bg-white"
                  aria-label="Remove photo"
                >
                  <X size={16} />
                </button>
              </div>
              <label className="mt-2 inline-flex cursor-pointer items-center gap-1.5 rounded-md text-sm font-medium text-community-primary focus-within:ring-2 focus-within:ring-community-primary hover:underline">
                <ImagePlus size={16} />
                Replace photo
                <input type="file" accept=".jpg,.jpeg,.png,.webp" onChange={handleImageChange} className="sr-only" />
              </label>
            </div>
          )}
          {imageError !== "" && <p className="mt-2 text-sm text-rose-600">{imageError}</p>}

          <div className="mt-5 flex items-center justify-between gap-4">
            <div>
              <p className="text-[15px] font-semibold">Post anonymously</p>
              <p className="text-sm text-community-muted">Your name won't be shown.</p>
            </div>
            <button
              type="button"
              role="switch"
              aria-checked={isAnonymous}
              onClick={() => setIsAnonymous(!isAnonymous)}
              className={
                isAnonymous
                  ? "flex h-6 w-11 shrink-0 cursor-pointer items-center justify-end rounded-full bg-community-primary p-0.5"
                  : "flex h-6 w-11 shrink-0 cursor-pointer items-center justify-start rounded-full bg-slate-300 p-0.5"
              }
            >
              <span className="h-5 w-5 rounded-full bg-white" />
            </button>
          </div>

          {isAnonymous && imageUrl !== null && (
            <p className="mt-3 flex items-start gap-2 rounded-lg bg-pastel-yellow px-3 py-2 text-sm text-[#7a5a0d]">
              <Info size={16} className="mt-0.5 shrink-0" />
              Photos can sometimes reveal who you are. Make sure yours doesn't.
            </p>
          )}

          {error !== "" && <p className="mt-4 rounded-lg bg-rose-50 px-4 py-2 text-sm text-rose-700">{error}</p>}

          <button
            type="submit"
            disabled={isSaving}
            className="mt-6 h-12 w-full cursor-pointer rounded-[10px] bg-community-primary text-[15px] font-semibold text-white hover:bg-community-primary-hover disabled:cursor-wait disabled:opacity-70"
          >
            {isSaving ? "Saving..." : editingPost ? "Save changes" : "Post"}
          </button>
        </form>
      </div>
    </div>
  );
}

function Message({ title, text }: { title: string; text: string }) {
  return (
    <div className="min-h-screen bg-community-background px-4 py-16 font-community text-community-text">
      <div className="mx-auto max-w-md rounded-2xl border border-community-border bg-white p-8 text-center">
        <h1 className="text-xl font-semibold">{title}</h1>
        <p className="mt-1 text-sm text-community-muted">{text}</p>
        <Link
          to="/community"
          className="mt-5 inline-block rounded-[10px] bg-community-primary px-5 py-2.5 text-[15px] font-semibold text-white hover:bg-community-primary-hover"
        >
          Back to community
        </Link>
      </div>
    </div>
  );
}
