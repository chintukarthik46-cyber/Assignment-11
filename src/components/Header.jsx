
export default function Header({ setSearch }) {
  return (
    <div style={{
      background: "#131921",
      color: "white",
      padding: "10px 20px",
      display: "flex",
      alignItems: "center",
      justifyContent: "space-between"
    }}>
      <h2>Amazon Clone</h2>

      <input
        placeholder="Search..."
        onChange={(e) => setSearch(e.target.value)}
        style={{
          width: "500px", 
          height: "30px",  
          padding: "6px",
          borderRadius: "4px",
          border: "none"
        }}
      />

      <div style={{
        display: "flex",
        alignItems: "center",   
        gap: "5px",
        cursor: "pointer"
      }}>
        🛒 <span>Cart</span>
      </div>
    </div>
  );
}