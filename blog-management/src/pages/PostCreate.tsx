import { Post } from "../types";
import PostForm from "../components/PostForm";
import { useNavigate } from "react-router-dom";

interface Props {
  posts: Post[];
  setPosts: React.Dispatch<React.SetStateAction<Post[]>>;
}

export default function PostCreate({ posts, setPosts }: Props) {
  const navigate = useNavigate();

  const handleSubmit = (data: Omit<Post, "id" | "date">) => {
    const newPost: Post = {
      ...data,
      id: posts.length ? Math.max(...posts.map((p) => p.id)) + 1 : 1,
      date: new Date().toISOString().split("T")[0],
    };
    setPosts([...posts, newPost]);
    alert("Đăng bài thành công!");
    navigate("/");
  };

  return (
    <div>
      <h2>📝 Tạo bài viết mới</h2>
      <PostForm onSubmit={handleSubmit} />
    </div>
  );
}
