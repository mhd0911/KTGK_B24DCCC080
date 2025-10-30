import { useState } from "react";
import { Post } from "../types";
import { useNavigate } from "react-router-dom";

interface Props {
  initialData?: Post;
  onSubmit: (data: Omit<Post, "id" | "date">) => void;
}

export default function PostForm({ initialData, onSubmit }: Props) {
  const [title, setTitle] = useState(initialData?.title || "");
  const [author, setAuthor] = useState(initialData?.author || "");
  const [thumbnail, setThumbnail] = useState(initialData?.thumbnail || "");
  const [content, setContent] = useState(initialData?.content || "");
  const [category, setCategory] = useState(initialData?.category || "Khác");

  const navigate = useNavigate();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (title.length < 10) return alert("Tiêu đề phải ít nhất 10 ký tự");
    if (author.length < 3) return alert("Tên tác giả phải ít nhất 3 ký tự");
    if (content.length < 50) return alert("Nội dung phải ít nhất 50 ký tự");

    onSubmit({ title, author, thumbnail, content, category });
  };

  return (
    <form
      onSubmit={handleSubmit}
      style={{
        display: "flex",
        flexDirection: "column",
        gap: "10px",
        maxWidth: "600px",
        margin: "0 auto",
      }}
    >
      <label>Tiêu đề</label>
      <input value={title} onChange={(e) => setTitle(e.target.value)} required />

      <label>Tác giả</label>
      <input value={author} onChange={(e) => setAuthor(e.target.value)} required />

      <label>URL ảnh thumbnail</label>
      <input value={thumbnail} onChange={(e) => setThumbnail(e.target.value)} />

      <label>Nội dung</label>
      <textarea
        value={content}
        onChange={(e) => setContent(e.target.value)}
        rows={10}
        required
      />

      <label>Thể loại</label>
      <select value={category} onChange={(e) => setCategory(e.target.value)}>
        <option>Công nghệ</option>
        <option>Du lịch</option>
        <option>Ẩm thực</option>
        <option>Đời sống</option>
        <option>Khác</option>
      </select>

      <div style={{ display: "flex", gap: "10px", justifyContent: "center" }}>
        <button type="submit">💾 {initialData ? "Cập nhật" : "Đăng bài"}</button>
        <button type="button" onClick={() => navigate(-1)}>
          ❌ Hủy
        </button>
      </div>
    </form>
  );
}
