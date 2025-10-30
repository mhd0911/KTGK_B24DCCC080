import { NavLink, useNavigate } from "react-router-dom";

export default function Navbar() {
  const navigate = useNavigate();

  return (
    <nav
      style={{
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        padding: "10px 30px",
        backgroundColor: "#282c34",
        color: "white",
      }}
    >
      <h2 style={{ cursor: "pointer" }} onClick={() => navigate("/")}>
        📰 Blog Manager
      </h2>

      <div style={{ display: "flex", gap: "20px" }}>
        <NavLink
          to="/"
          style={({ isActive }) => ({
            color: isActive ? "yellow" : "white",
            textDecoration: "none",
            fontWeight: "bold",
          })}
        >
          Trang chủ
        </NavLink>

        <button
          onClick={() => navigate("/create")}
          style={{
            padding: "6px 12px",
            backgroundColor: "#61dafb",
            border: "none",
            borderRadius: "5px",
            cursor: "pointer",
            color: "black",
          }}
        >
          ✍️ Viết bài
        </button>
      </div>
    </nav>
  );
}
