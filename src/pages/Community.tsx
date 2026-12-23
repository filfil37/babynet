import { useEffect, useState } from "react";
import { useNavigate } from "react-router";
import { ChevronDown, Plus, Search } from "lucide-react";
import CommunityFilters from "../components/community/CommunityFilters";
import CommunityHeader from "../components/community/CommunityHeader";
import CommunitySidebar from "../components/community/CommunitySidebar";
import PostCard from "../components/community/PostCard";
import ConfirmDialog from "../components/community/ConfirmDialog";
import WellbeingCard from "../components/community/WellbeingCard";
import LoginPrompt from "../components/LoginPrompt";
import { getCurrentUser, type User } from "../data/auth";
import { deletePost, getPosts, savedView, sortOptions, toggleLike, toggleSave, type Post } from "../data/community";

const tabs = ["All posts", "My posts", "Saved"];
const POSTS_PER_PAGE = 10;

export default function Community() {
  const navigate = useNavigate();

  const [user, setUser] = useState<User | null>(null);
  const [posts, setPosts] = useState<Post[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [errorMessage, setErrorMessage] = useState("");
  const [selectedAge, setSelectedAge] = useState(savedView.age);
  const [selectedTopic, setSelectedTopic] = useState(savedView.topic);
  const [selectedTab, setSelectedTab] = useState(savedView.tab);
  const [search, setSearch] = useState(savedView.search);
  const [sort, setSort] = useState(savedView.sort);
  const [visibleCount, setVisibleCount] = useState(savedView.visibleCount);
  const [loginMessage, setLoginMessage] = useState("");
  const [postToDelete, setPostToDelete] = useState<Post | null>(null);

  useEffect(() => {
    async function loadPage() {
      try {
        setUser(await getCurrentUser());
        setPosts(await getPosts());
      } catch {
        setErrorMessage("Posts could not be loaded. Check your connection and try again.");
      }
      setIsLoading(false);
    }
    loadPage();
  }, []);

  async function reloadPosts() {
    try {
      setPosts(await getPosts());
    } catch {
      setErrorMessage("Something went wrong. Please try again.");
    }
  }

  useEffect(() => {
    savedView.age = selectedAge;
    savedView.topic = selectedTopic;
    savedView.tab = selectedTab;
    savedView.search = search;
    savedView.sort = sort;
    savedView.visibleCount = visibleCount;
  }, [selectedAge, selectedTopic, selectedTab, search, sort, visibleCount]);

  useEffect(() => {
    if (!isLoading) {
      window.scrollTo(0, savedView.scrollY);
    }
  }, [isLoading]);

  useEffect(() => {
    return () => {
      savedView.scrollY = window.scrollY;
    };
  }, []);

  function handleNewPost() {
    if (user === null) {
      setLoginMessage("Log in to create a post");
      return;
    }
    const params = new URLSearchParams();
    if (selectedAge !== "All") {
      params.set("age", selectedAge);
    }
    if (selectedTopic !== "All") {
      params.set("topic", selectedTopic);
    }
    navigate("/community/new?" + params.toString());
  }

  function handleAgeChange(age: string) {
    setSelectedAge(age);
    setVisibleCount(POSTS_PER_PAGE);
  }

  function handleTopicChange(topic: string) {
    setSelectedTopic(topic);
    setVisibleCount(POSTS_PER_PAGE);
  }

  function handleSearch(text: string) {
    setSearch(text);
    setVisibleCount(POSTS_PER_PAGE);
  }

  function handleSort(option: string) {
    setSort(option);
    setVisibleCount(POSTS_PER_PAGE);
  }

  function clearFilters() {
    setSelectedAge("All");
    setSelectedTopic("All");
    setSearch("");
    setSort("Newest");
    setVisibleCount(POSTS_PER_PAGE);
  }

  const hasFilters = selectedAge !== "All" || selectedTopic !== "All" || search.trim() !== "" || sort !== "Newest";

  function handleTab(tab: string) {
    if (tab === "My posts" && user === null) {
      setLoginMessage("Log in to see your posts");
      return;
    }
    if (tab === "Saved" && user === null) {
      setLoginMessage("Log in to see saved posts");
      return;
    }
    setSelectedTab(tab);
    setVisibleCount(POSTS_PER_PAGE);
  }

  async function handleLike(post: Post) {
    if (user === null) {
      setLoginMessage("Log in to like posts");
      return;
    }
    await toggleLike(post);
    await reloadPosts();
  }

  async function handleSave(post: Post) {
    if (user === null) {
      setLoginMessage("Log in to save posts");
      return;
    }
    await toggleSave(post);
    await reloadPosts();
  }

  async function confirmDelete() {
    if (postToDelete === null) {
      return;
    }
    try {
      await deletePost(postToDelete);
    } catch {
      setErrorMessage("The post could not be deleted. Please try again.");
    }
    setPostToDelete(null);
    await reloadPosts();
  }

  let visiblePosts = posts;

  if (selectedAge !== "All") {
    visiblePosts = visiblePosts.filter((post) => post.age === selectedAge);
  }
  if (selectedTopic !== "All") {
    visiblePosts = visiblePosts.filter((post) => post.topic === selectedTopic);
  }
  if (selectedTab === "My posts") {
    visiblePosts = visiblePosts.filter((post) => post.isMine);
  }
  if (selectedTab === "Saved") {
    visiblePosts = visiblePosts.filter((post) => post.savedByMe);
  }
  if (search.trim() !== "") {
    const text = search.trim().toLowerCase();
    visiblePosts = visiblePosts.filter(
      (post) => post.body.toLowerCase().includes(text)
    );
  }

  if (sort === "Newest") {
    visiblePosts = [...visiblePosts].sort((a, b) => b.createdAt.getTime() - a.createdAt.getTime());
  }
  if (sort === "Popular") {
    visiblePosts = [...visiblePosts].sort((a, b) => b.likeCount - a.likeCount);
  }
  if (sort === "Unanswered") {
    visiblePosts = visiblePosts.filter((post) => post.commentCount === 0);
  }

  const shownPosts = visiblePosts.slice(0, visibleCount);

  const myPostsCount = posts.filter((post) => post.isMine).length;
  const savedCount = posts.filter((post) => post.savedByMe).length;

  let emptyText = "Try another age or topic, or clear the filters.";
  if (selectedTab === "My posts") {
    emptyText = "Share a question or an experience with other parents.";
  }
  if (selectedTab === "Saved") {
    emptyText = "Tap Save on any post to keep it here.";
  }

  return (
    <div className="min-h-screen bg-community-background pb-28 font-community text-community-text">
      <div className="mx-auto max-w-[1100px] px-4 pb-6 sm:px-6">
        <CommunityHeader onNewPost={handleNewPost} />

        <CommunityFilters
          selectedAge={selectedAge}
          selectedTopic={selectedTopic}
          sort={sort}
          onAgeChange={handleAgeChange}
          onTopicChange={handleTopicChange}
          onSortChange={handleSort}
          hasFilters={hasFilters}
          onClearFilters={clearFilters}
        />

        <div className="lg:mt-4 lg:flex lg:gap-6">
          <CommunitySidebar
            selectedAge={selectedAge}
            selectedTopic={selectedTopic}
            onAgeChange={handleAgeChange}
            onTopicChange={handleTopicChange}
            hasFilters={hasFilters}
            onClearFilters={clearFilters}
          />

          <div className="min-w-0 flex-1">
            {selectedTopic === "Parent wellbeing" && <WellbeingCard />}

            <div className="mt-5 flex gap-6 border-b border-community-border lg:mt-0 lg:pt-2">
              {tabs.map((tab) => {
                let style = "-mb-px cursor-pointer whitespace-nowrap border-b-2 pb-3 text-[15px]";
                if (tab === selectedTab) {
                  style = style + " border-community-primary font-semibold text-community-primary";
                } else {
                  style = style + " border-transparent font-medium text-community-muted hover:text-community-text";
                }

                let count = "";
                if (tab === "My posts" && user !== null) {
                  count = String(myPostsCount);
                }
                if (tab === "Saved" && user !== null) {
                  count = String(savedCount);
                }

                return (
                  <button key={tab} className={style} onClick={() => handleTab(tab)} aria-pressed={tab === selectedTab}>
                    {tab}
                    {count !== "" && <span className="ml-1.5 text-xs font-normal text-community-muted">{count}</span>}
                  </button>
                );
              })}
            </div>

            <div className="mt-4 flex gap-2">
              <div className="relative min-w-0 flex-1">
                <Search size={18} className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-community-muted" />
                <input
                  type="search"
                  value={search}
                  onChange={(e) => handleSearch(e.target.value)}
                  placeholder="Search posts"
                  aria-label="Search posts"
                  className="h-11 w-full rounded-[10px] border border-community-border bg-white pl-10 pr-3 text-[15px] outline-none placeholder:text-community-muted focus:border-community-primary"
                />
              </div>
              <div className="relative hidden w-[160px] shrink-0 lg:block">
                <select
                  value={sort}
                  onChange={(e) => handleSort(e.target.value)}
                  aria-label="Sort posts"
                  className="h-11 w-full cursor-pointer appearance-none rounded-[10px] border border-community-border bg-white pl-3 pr-9 text-[15px] outline-none focus:border-community-primary"
                >
                  {sortOptions.map((option) => (
                    <option key={option}>{option}</option>
                  ))}
                </select>
                <ChevronDown size={16} className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-community-muted" />
              </div>
            </div>

            <div className="mt-4 flex flex-col gap-3 sm:gap-4">
              {shownPosts.map((post) => (
                <PostCard
                  key={post.id}
                  post={post}
                  onLike={handleLike}
                  onSave={handleSave}
                  onDelete={(post) => setPostToDelete(post)}
                />
              ))}
            </div>

            {isLoading && <p className="mt-8 text-center text-sm text-community-muted">Loading posts...</p>}

            {errorMessage !== "" && (
              <p className="mt-4 rounded-[10px] bg-rose-50 px-4 py-3 text-sm text-rose-700">{errorMessage}</p>
            )}

            {!isLoading && errorMessage === "" && visiblePosts.length === 0 && (
              <div className="mt-4 rounded-2xl border border-dashed border-community-border bg-white p-8 text-center">
                <p className="font-semibold">No posts found</p>
                <p className="mt-1 text-sm text-community-muted">{emptyText}</p>
              </div>
            )}

            {visiblePosts.length > 0 && (
              <div className="mt-6 text-center">
                <p className="text-sm text-community-muted">
                  {shownPosts.length} of {visiblePosts.length} posts
                </p>
                {visiblePosts.length > visibleCount && (
                  <button
                    onClick={() => setVisibleCount(visibleCount + POSTS_PER_PAGE)}
                    className="mt-3 cursor-pointer rounded-[10px] border border-community-border bg-white px-5 py-2.5 text-sm font-semibold text-community-text hover:bg-community-light"
                  >
                    Load more
                  </button>
                )}
              </div>
            )}
          </div>
        </div>
      </div>

      <button
        onClick={handleNewPost}
        className="fixed bottom-5 right-5 flex h-[52px] w-[52px] cursor-pointer items-center justify-center rounded-full bg-community-primary text-white shadow-md hover:bg-community-primary-hover sm:hidden"
        aria-label="New post"
      >
        <Plus size={24} />
      </button>

      {loginMessage !== "" && <LoginPrompt message={loginMessage} onClose={() => setLoginMessage("")} />}

      {postToDelete !== null && (
        <ConfirmDialog
          title="Delete post?"
          message="This post and its replies will be permanently deleted. This action cannot be undone."
          onConfirm={confirmDelete}
          onCancel={() => setPostToDelete(null)}
        />
      )}
    </div>
  );
}
