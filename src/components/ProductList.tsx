// src/components/ProductList.tsx
import { useState } from "react";
import ProductCard from "./ProductCard";
import Pagination from "./Pagination";
import { Product } from "../types/Product";

interface ProductListProps {
  products: Product[];
  onDelete: (id: number) => void;
}

const ITEMS_PER_PAGE = 6;

const ProductList = ({ products, onDelete }: ProductListProps) => {
  const [currentPage, setCurrentPage] = useState(1);

  const totalPages = Math.ceil(products.length / ITEMS_PER_PAGE);
  const startIndex = (currentPage - 1) * ITEMS_PER_PAGE;
  const currentProducts = products.slice(
    startIndex,
    startIndex + ITEMS_PER_PAGE
  );

  return (
    <div>
      <div className="product-grid">
        {currentProducts.map((product) => (
          <ProductCard key={product.id} product={product} onDelete={onDelete} />
        ))}
      </div>
      <Pagination
        currentPage={currentPage}
        totalPages={totalPages}
        onPageChange={setCurrentPage}
        totalItems={products.length}
      />
    </div>
  );
};

export default ProductList;
