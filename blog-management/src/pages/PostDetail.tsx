import { useParams, useNavigate } from "react-router-dom";
import { Post } from "../types";

interface Props {
  posts: Post[];
  setPosts: React.Dispatch<React.SetStateAction<Post[]>>;
}

export default function PostDetail({ posts, setPosts }: Props) {
  const { id } = useParams();
  const navigate = useNavigate();

  const post = posts.find((p) => p.id === Number(id));
  if (!post) return <h2>Bài viết không tồn tại</h2>;

  const handleDelete = () => {
    if (confirm("Bạn có chắc muốn xóa bài viết này?")) {
      setPosts(posts.filter((p) => p.id !== post.id));
      navigate("/");
    }
  };

  return (
    <div style={{ maxWidth: "700px", margin: "0 auto" }}>
      <img src={post.thumbnail} alt={post.title} width="100%" />
      <h2>{post.title}</h2>
      <p>👤 {post.author} | 📅 {post.date}</p>
      <p><b>Thể loại:</b> {post.category}</p>
      <p style={{ whiteSpace: "pre-line" }}>{post.content}</p>

      <div style={{ display: "flex", gap: "10px" }}>
        <button onClick={() => navigate("/")}>⬅️ Quay lại</button>
        <button onClick={() => navigate(`/posts/edit/${post.id}`)}>✏️ Chỉnh sửa</button>
        <button onClick={handleDelete} style={{ color: "red" }}>
          🗑️ Xóa bài viết
        </button>
      </div>
    </div>
  );
}
