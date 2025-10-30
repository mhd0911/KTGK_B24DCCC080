import { useParams, useNavigate } from "react-router-dom";
import { Post } from "../types";
import PostForm from "../components/PostForm";

interface Props {
  posts: Post[];
  setPosts: React.Dispatch<React.SetStateAction<Post[]>>;
}

export default function PostEdit({ posts, setPosts }: Props) {
  const { id } = useParams();
  const navigate = useNavigate();
  const post = posts.find((p) => p.id === Number(id));

  if (!post) return <h2>Bài viết không tồn tại</h2>;

  const handleSubmit = (data: Omit<Post, "id" | "date">) => {
    const updated = posts.map((p) =>
      p.id === post.id ? { ...p, ...data } : p
    );
    setPosts(updated);
    alert("Cập nhật thành công!");
    navigate(`/posts/${post.id}`);
  };

  return (
    <div>
      <h2>✏️ Chỉnh sửa bài viết</h2>
      <PostForm initialData={post} onSubmit={handleSubmit} />
    </div>
  );
}
