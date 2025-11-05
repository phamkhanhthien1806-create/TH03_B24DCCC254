// src/components/SearchBar.tsx
import { ChangeEvent } from "react";

interface SearchBarProps {
  onSearch: (query: string) => void;
}

const SearchBar = ({ onSearch }: SearchBarProps) => {
  const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
    onSearch(e.target.value);
  };

  return (
    <input
      type="text"
      placeholder="Tìm kiếm theo tên sản phẩm..."
      onChange={handleChange}
      className="search-bar"
    />
  );
};

export default SearchBar;
