// src/pages/HomePage.tsx
import { useState } from "react";
import { useProductContext } from "../context/ProductContext";
import ProductList from "../components/ProductList";
import SearchBar from "../components/SearchBar";
import Filter from "../components/Filter";
import { Product } from "../types/Product";
import { useNavigate } from "react-router-dom";

const HomePage = () => {
  const { products, deleteProduct } = useProductContext();
  const [searchQuery, setSearchQuery] = useState("");
  const [categoryFilter, setCategoryFilter] = useState<Product["danhMuc"] | "">(
    ""
  );
  const [minPrice, setMinPrice] = useState(0);
  const [maxPrice, setMaxPrice] = useState(Infinity);
  const navigate = useNavigate();

  const filteredProducts = products.filter((p) => {
    const matchesSearch = p.ten
      .toLowerCase()
      .includes(searchQuery.toLowerCase());
    const matchesCategory = categoryFilter
      ? p.danhMuc === categoryFilter
      : true;
    const matchesPrice = p.gia >= minPrice && p.gia <= maxPrice;
    return matchesSearch && matchesCategory && matchesPrice;
  });

  const handlePriceChange = (min: number, max: number) => {
    setMinPrice(min);
    setMaxPrice(max);
  };

  return (
    <div className="container">
      <h1>Quản Lý Sản Phẩm</h1>
      <button onClick={() => navigate("/add")} className="btn add">
        Thêm Sản Phẩm
      </button>
      <SearchBar onSearch={setSearchQuery} />
      <Filter
        onCategoryChange={setCategoryFilter}
        onPriceChange={handlePriceChange}
      />
      <ProductList products={filteredProducts} onDelete={deleteProduct} />
    </div>
  );
};

export default HomePage;
