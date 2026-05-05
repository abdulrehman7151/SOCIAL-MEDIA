import React, { useState } from "react";
import PostCard from "./components/PostCard";
import Navbar from "./components/NabBar";
import SideComponents from "./components/SideComponents";
import Profilepage from "./components/Profilepage";
import { BrowserRouter, Routes, Route, Outlet } from "react-router-dom";
import "./App.css"
import UploadSection from "./components/UplaodSection";
import SignIn from "./components/SignIn";
import SignUp from "./components/SignUp";

const MainLayout = () => (
  <>
    <SideComponents />
    <Navbar />
    <Outlet />
  </>
);

const App = () => {
  const [post, setpost] = useState({
    image: null,
    caption: "",
    location: "",
    tag: ""
  })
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
                <PostCard />
                <PostCard />
                <PostCard />
                <PostCard />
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