export default function SideBar({ setCategory }) {
  const categories = ["All", "Mobiles", "Electronics", "Fashion", "Home"];

  return (
    <div style={{ width: "220px", background: "#232f3e", color: "white", padding: "20px", height: "100vh" }}>
      <h3>Categories</h3>
      {categories.map((cat) => (
        <p key={cat}
          style={{ cursor: "pointer", padding: "5px" }}
          onClick={() => setCategory(cat)}
          onMouseEnter={(e) => e.target.style.background = "#37475a"}
          onMouseLeave={(e) => e.target.style.background = "transparent"}
        >
          {cat}
        </p>
      ))}
    </div>
  );
}