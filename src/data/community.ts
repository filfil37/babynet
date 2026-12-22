import { Baby, Blocks, Milk, UsersRound, Volleyball } from "lucide-react";
import { supabase } from "../lib/supabase";

export type User = {
  id: string;
  name: string;
};

export type Post = {
  id: number;
  authorName: string;
  isAnonymous: boolean;
  isMine: boolean;
  body: string;
  imageUrl: string | null;
  age: string;
  topic: string;
  createdAt: Date;
  likeCount: number;
  commentCount: number;
  likedByMe: boolean;
  savedByMe: boolean;
};

export type Comment = {
  id: number;
  postId: number;
  authorName: string;
  isAnonymous: boolean;
  isMine: boolean;
  isPostAuthor: boolean;
  body: string;
  createdAt: Date;
};

export type NewPost = {
  body: string;
  age: string;
  topic: string;
  isAnonymous: boolean;
};

export const ageGroups = [
  { label: "All", name: "All ages", color: "bg-community-light", icon: UsersRound },
  { label: "0–6 m", name: "0–6 months", color: "bg-pastel-pink", icon: Milk },
  { label: "6–12 m", name: "6–12 months", color: "bg-pastel-blue", icon: Baby },
  { label: "1–2 y", name: "1–2 years", color: "bg-pastel-yellow", icon: Blocks },
  { label: "2–3 y", name: "2–3 years", color: "bg-pastel-lavender", icon: Volleyball },
];

// Pregnancy posts have no child's age, so this value is saved instead.
export const PREGNANCY_AGE = "Expecting";

export const sortOptions = ["Newest", "Popular", "Unanswered"];

export const topics = [
  "All",
  "Pregnancy",
  "Breastfeeding",
  "Nutrition",
  "Sleep",
  "Health",
  "Development",
  "Behavior",
  "Parent wellbeing",
  "Other",
];

export function getAgeColor(age: string): string {
  const group = ageGroups.find((g) => g.label === age);
  if (group) {
    return group.color;
  }
  return "bg-community-light";
}

export const savedView = {
  age: "All",
  topic: "All",
  tab: "All posts",
  search: "",
  sort: "Newest",
  visibleCount: 10,
  scrollY: 0,
};

export function showNewPostFirst(age: string, topic: string) {
  savedView.tab = "All posts";
  savedView.search = "";
  savedView.sort = "Newest";
  savedView.visibleCount = 10;
  savedView.scrollY = 0;
  if (savedView.age !== age) {
    savedView.age = "All";
  }
  if (savedView.topic !== topic) {
    savedView.topic = "All";
  }
}

export async function getCurrentUser(): Promise<User | null> {
  const { data } = await supabase.auth.getSession();
  const user = data.session?.user;
  if (!user) {
    return null;
  }
  const name = user.user_metadata.name ?? user.email?.split("@")[0] ?? "Parent";
  return { id: user.id, name: name };
}

export async function logIn(email: string, password: string) {
  const { error } = await supabase.auth.signInWithPassword({ email, password });
  if (error) throw error;
}

export async function logOut() {
  await supabase.auth.signOut();
}

function toPost(row: any): Post {
  return {
    id: row.id,
    authorName: row.author_name ?? "Anonymous parent",
    isAnonymous: row.is_anonymous,
    isMine: row.is_mine === true,
    body: row.body,
    imageUrl: row.image_url,
    age: row.age,
    topic: row.topic,
    createdAt: new Date(row.created_at),
    likeCount: row.like_count,
    commentCount: row.comment_count,
    likedByMe: row.liked_by_me,
    savedByMe: row.saved_by_me,
  };
}

function toComment(row: any): Comment {
  return {
    id: row.id,
    postId: row.post_id,
    authorName: row.author_name ?? "Anonymous parent",
    isAnonymous: row.is_anonymous,
    isMine: row.is_mine === true,
    isPostAuthor: row.is_post_author,
    body: row.body,
    createdAt: new Date(row.created_at),
  };
}

async function uploadImage(file: File, userId: string): Promise<string> {
  const extension = file.name.split(".").pop();
  const path = userId + "/" + Date.now() + "." + extension;

  const { error } = await supabase.storage.from("post-images").upload(path, file);
  if (error) throw error;

  const { data } = supabase.storage.from("post-images").getPublicUrl(path);
  return data.publicUrl;
}

async function removeImage(imageUrl: string | null) {
  if (imageUrl === null) {
    return;
  }
  const path = imageUrl.split("/post-images/")[1];
  await supabase.storage.from("post-images").remove([path]);
}

export async function getPosts(): Promise<Post[]> {
  const { data, error } = await supabase.from("post_feed").select("*").order("created_at", { ascending: false });
  if (error) throw error;
  return data.map(toPost);
}

export async function getPost(id: number): Promise<Post | null> {
  const { data, error } = await supabase.from("post_feed").select("*").eq("id", id).maybeSingle();
  if (error) throw error;
  if (data === null) {
    return null;
  }
  return toPost(data);
}

export async function addPost(post: NewPost, imageFile: File | null, user: User) {
  let imageUrl = null;
  if (imageFile !== null) {
    imageUrl = await uploadImage(imageFile, user.id);
  }

  const { error } = await supabase.from("posts").insert({
    author_name: user.name,
    is_anonymous: post.isAnonymous,
    body: post.body,
    image_url: imageUrl,
    age: post.age,
    topic: post.topic,
  });
  if (error) throw error;
}

export async function updatePost(
  oldPost: Post,
  post: NewPost,
  imageUrl: string | null,
  imageFile: File | null,
  user: User
) {
  let newImageUrl = imageUrl;
  if (imageFile !== null) {
    newImageUrl = await uploadImage(imageFile, user.id);
  }

  const { error } = await supabase
    .from("posts")
    .update({
      is_anonymous: post.isAnonymous,
      body: post.body,
      image_url: newImageUrl,
      age: post.age,
      topic: post.topic,
    })
    .eq("id", oldPost.id);
  if (error) throw error;

  if (oldPost.imageUrl !== newImageUrl) {
    await removeImage(oldPost.imageUrl);
  }
}

export async function deletePost(post: Post) {
  const { error } = await supabase.from("posts").delete().eq("id", post.id);
  if (error) throw error;
  await removeImage(post.imageUrl);
}

export async function toggleLike(post: Post) {
  if (post.likedByMe) {
    await supabase.from("post_likes").delete().eq("post_id", post.id);
  } else {
    await supabase.from("post_likes").insert({ post_id: post.id });
  }
}

export async function toggleSave(post: Post) {
  if (post.savedByMe) {
    await supabase.from("saved_posts").delete().eq("post_id", post.id);
  } else {
    await supabase.from("saved_posts").insert({ post_id: post.id });
  }
}

export async function getComments(postId: number): Promise<Comment[]> {
  const { data, error } = await supabase
    .from("comment_feed")
    .select("*")
    .eq("post_id", postId)
    .order("created_at", { ascending: true });
  if (error) throw error;
  return data.map(toComment);
}

export async function addComment(postId: number, body: string, user: User, isAnonymous: boolean) {
  const { error } = await supabase.from("comments").insert({
    post_id: postId,
    author_name: user.name,
    is_anonymous: isAnonymous,
    body: body,
  });
  if (error) throw error;
}

export async function deleteComment(id: number) {
  const { error } = await supabase.from("comments").delete().eq("id", id);
  if (error) throw error;
}
