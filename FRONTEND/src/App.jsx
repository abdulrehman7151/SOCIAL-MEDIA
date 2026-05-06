import React, { useState, useEffect } from "react";
import PostCard from "./components/PostCard";
import Navbar from "./components/NabBar";
import SideComponents from "./components/SideComponents";
import Profilepage from "./components/Profilepage";
import { BrowserRouter, Routes, Route, Outlet } from "react-router-dom";
import "./App.css"
import UploadSection from "./components/UplaodSection";
import SignIn from "./components/SignIn";
import SignUp from "./components/SignUp";
import axios from "axios";

const MainLayout = () => (
  <>
    <SideComponents />
    <Navbar />
    <Outlet />
  </>
);

const App = () => {
  // We keep upload form state here because UploadSection receives and updates this object.
  const [post, setpost] = useState({
    image: null,
    caption: "",
    location: "",
    tag: ""
  });
  // We store feed posts to render real content on home page.
  const [feedPosts, setFeedPosts] = useState([]);
  // We track feed loading for better user feedback while API request is in progress.
  const [isFeedLoading, setIsFeedLoading] = useState(false);
  // We keep current user id to decide which posts are deletable in UI.
  const [currentUserId, setCurrentUserId] = useState("");

  useEffect(() => {
    // We read logged-in user once so ownership checks are cheap and consistent.
    const storedUser = localStorage.getItem("user");
    if (storedUser) {
      const parsedUser = JSON.parse(storedUser);
      setCurrentUserId(parsedUser?.id || "");
    }
  }, []);

  useEffect(() => {
    // We fetch all posts so user's profile posts are also visible on home feed.
    const fetchFeedPosts = async () => {
      setIsFeedLoading(true);
      try {
        const response = await axios.get("http://localhost:3000/api/posts");
        // We normalize posts array because backend may return undefined on unexpected cases.
        setFeedPosts(Array.isArray(response.data.posts) ? response.data.posts : []);
      } catch (error) {
        console.error("Error loading home feed posts:", error);
        setFeedPosts([]);
      } finally {
        setIsFeedLoading(false);
      }
    };

    fetchFeedPosts();
  }, []);

  const handleDeletePost = async (postId) => {
    try {
      // We pass JWT token because delete endpoint is authenticated.
      const token = localStorage.getItem("token");
      if (!token) {
        alert("Please sign in first.");
        return;
      }

      await axios.delete(`http://localhost:3000/api/posts/${postId}`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
      // We remove deleted post from feed immediately for instant UI feedback.
      setFeedPosts((prev) => prev.filter((item) => item._id !== postId));
    } catch (error) {
      console.error("Error deleting post:", error);
      alert("Failed to delete post");
    }
  };

  const handleToggleLikePost = async (postId) => {
    try {
      // We pass JWT token because like endpoint is authenticated.
      const token = localStorage.getItem("token");
      if (!token) {
        alert("Please sign in first.");
        return;
      }

      const response = await axios.patch(
        `http://localhost:3000/api/posts/${postId}/like`,
        {},
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      // We update only the clicked post likes for instant UI response.
      setFeedPosts((prev) =>
        prev.map((item) =>
          item._id === postId ? { ...item, likes: response.data.likes } : item
        )
      );
    } catch (error) {
      console.error("Error toggling like:", error);
      alert("Failed to like/unlike post");
    }
  };

  return (
    <BrowserRouter>

      <Routes>
        <Route path="/" element={<SignIn />} />
        <Route path="/signin" element={<SignIn />} />
        <Route path="/signup" element={<SignUp />} />

        <Route element={<MainLayout />}>
          <Route
            path="/home"
            element={
              <div className="post-wrapper">
                {/* We show loading state so users know feed data is being fetched. */}
                {isFeedLoading && <p>Loading posts...</p>}
                {/* We map API posts to cards, which automatically includes profile posts in home feed. */}
                {!isFeedLoading && feedPosts.map((singlePost) => (
                  <PostCard
                    key={singlePost._id}
                    post={singlePost}
                    currentUserId={currentUserId}
                    onDeletePost={handleDeletePost}
                    onToggleLikePost={handleToggleLikePost}
                  />
                ))}
                {/* We show empty state when there are no posts yet in database. */}
                {!isFeedLoading && feedPosts.length === 0 && <p>No posts found yet.</p>}
              </div>
            }
          />
          <Route path="/profile" element={<Profilepage />} />
          <Route path="/upload" element={<UploadSection post={post} setpost={setpost} />} />
        </Route>
      </Routes>


    </BrowserRouter>
  );
};

export default App;