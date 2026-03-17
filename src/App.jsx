import { useState } from "react";
import Header from "./components/Header";
import Sidebar from "./components/SideBar";
import ProductList from "./components/ProductList";
import Footer from "./components/Footer";
import { products as data } from "./data/Product";

function App() {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [cart, setCart] = useState([]);

  const addToCart = (product) => {
    setCart([...cart, product]);
    alert(product.title + " added to cart");
  };

  const filtered = data.filter((p) =>
    (category === "All" || p.category === category) &&
    p.title.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div>
      <Header setSearch={setSearch} />

      <div style={{ display: "flex" }}>
        <Sidebar setCategory={setCategory} />

        <div style={{ flex: 1, background: "#f3f3f3" }}>
          <ProductList products={filtered} addToCart={addToCart} />
        </div>
      </div>

      <Footer />
    </div>
  );
}

export default App;