import { Post } from "../types";
import { useNavigate } from "react-router-dom";

interface Props {
  post: Post;
  onDelete: (id: number) => void;
}

export default function PostCard({ post, onDelete }: Props) {
  const navigate = useNavigate();

  return (
    <div
      style={{
        border: "1px solid #ccc",
        borderRadius: "10px",
        padding: "10px",
        background: "#fff",
        boxShadow: "0 2px 5px rgba(0,0,0,0.1)",
      }}
    >
      <img
        src={post.thumbnail}
        alt={post.title}
        style={{ width: "100%", borderRadius: "10px" }}
      />
      <h3>{post.title}</h3>
      <p>
        👤 {post.author} | 📅 {post.date}
      </p>
      <p>{post.content.slice(0, 100)}...</p>

      <div style={{ display: "flex", justifyContent: "space-between" }}>
        <button onClick={() => navigate(`/posts/${post.id}`)}>Đọc thêm</button>
        <button
          onClick={() => {
            if (confirm("Bạn có chắc muốn xóa bài viết này?")) onDelete(post.id);
          }}
          style={{ color: "red" }}
        >
          Xóa
        </button>
      </div>
    </div>
  );
}
