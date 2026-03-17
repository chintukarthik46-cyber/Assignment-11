export default function ProductCard({ product, addToCart }) {
  return (
    <div
      style={{
        border: "1px solid #ddd",
        padding: "15px",
        borderRadius: "8px",
        background: "white",
        textAlign: "center",
        transition: "0.3s",
        cursor: "pointer"
      }}
      onMouseEnter={(e) => e.currentTarget.style.transform = "scale(1.05)"}
      onMouseLeave={(e) => e.currentTarget.style.transform = "scale(1)"}
    >
      <img src={product.image} style={{ height: "150px" }} />
      <h3>{product.title}</h3>
      <p>₹{product.price}</p>
      <p>{"⭐".repeat(product.rating)}</p>
      <button
        onClick={() => addToCart(product)}
        style={{ background: "#ffd814", border: "none", padding: "8px" }}
      >
        Add to Cart
      </button>
    </div>
  );
}