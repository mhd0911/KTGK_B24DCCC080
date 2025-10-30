import { Routes, Route, NavLink, useNavigate } from "react-router-dom";
import PostList from "./pages/PostList";
import PostDetail from "./pages/PostDetail";
import PostCreate from "./pages/PostCreate";
import PostEdit from "./pages/PostEdit";
import Navbar from "./components/Navbar";
import { useState } from "react";
import { Post } from "./types";

function App() {
  const [posts, setPosts] = useState<Post[]>([
    {
      id: 1,
      title: "Lập trình React cơ bản",
      author: "Minh Mai",
      thumbnail: "https://picsum.photos/300/200?random=1",
      content: "React là thư viện JavaScript phổ biến cho việc xây dựng UI.",
      category: "Công nghệ",
      date: "2025-10-30",
    },
    {
      id: 2,
      title: "Khám phá Đà Lạt",
      author: "Lan Phương",
      thumbnail: "https://picsum.photos/300/200?random=2",
      content: "Thành phố ngàn hoa luôn thu hút du khách bởi khí hậu mát mẻ.",
      category: "Du lịch",
      date: "2025-10-28",
    },
  ]);

  return (
    <>
      <Navbar />
      <div className="container" style={{ padding: "20px" }}>
        <Routes>
          <Route path="/" element={<PostList posts={posts} setPosts={setPosts} />} />
          <Route path="/posts/:id" element={<PostDetail posts={posts} setPosts={setPosts} />} />
          <Route path="/create" element={<PostCreate posts={posts} setPosts={setPosts} />} />
          <Route path="/posts/edit/:id" element={<PostEdit posts={posts} setPosts={setPosts} />} />
        </Routes>
      </div>
    </>
  );
}

export default App;
