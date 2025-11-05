// src/components/Filter.tsx
import { ChangeEvent } from "react";
import { Product } from "../types/Product";

interface FilterProps {
  onCategoryChange: (category: Product["danhMuc"] | "") => void;
  onPriceChange: (min: number, max: number) => void;
}

const Filter = ({ onCategoryChange, onPriceChange }: FilterProps) => {
  const handleCategoryChange = (e: ChangeEvent<HTMLSelectElement>) => {
    onCategoryChange(e.target.value as Product["danhMuc"] | "");
  };

  const handleMinPriceChange = (e: ChangeEvent<HTMLInputElement>) => {
    onPriceChange(Number(e.target.value) || 0, Infinity);
  };

  const handleMaxPriceChange = (e: ChangeEvent<HTMLInputElement>) => {
    onPriceChange(0, Number(e.target.value) || Infinity);
  };

  return (
    <div className="filter-container">
      <select onChange={handleCategoryChange} className="filter-select">
        <option value="">Tất cả danh mục</option>
        <option value="Điện tử">Điện tử</option>
        <option value="Quần áo">Quần áo</option>
        <option value="Đồ ăn">Đồ ăn</option>
        <option value="Sách">Sách</option>
        <option value="Khác">Khác</option>
      </select>
      <input
        type="number"
        placeholder="Giá min"
        onChange={handleMinPriceChange}
        className="filter-input"
      />
      <input
        type="number"
        placeholder="Giá max"
        onChange={handleMaxPriceChange}
        className="filter-input"
      />
    </div>
  );
};

export default Filter;
