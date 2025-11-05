// src/components/ProductCard.tsx
import { Product } from "../types/Product";
import { useNavigate } from "react-router-dom";

interface ProductCardProps {
  product: Product;
  onDelete: (id: number) => void;
}

const ProductCard = ({ product, onDelete }: ProductCardProps) => {
  const navigate = useNavigate();

  const handleDelete = () => {
    if (window.confirm("Bạn có chắc muốn xóa sản phẩm này?")) {
      onDelete(product.id);
    }
  };

  return (
    <div className="product-card">
      <h3>{product.ten}</h3>
      <p>Danh mục: {product.danhMuc}</p>
      <p>Giá: {product.gia.toLocaleString()} VND</p>
      <p>Số lượng: {product.soLuong}</p>
      <p>Mô tả: {product.moTa}</p>
      <button
        onClick={() => navigate(`/products/${product.id}`)}
        className="btn detail"
      >
        Chi tiết
      </button>
      <button
        onClick={() => navigate(`/edit/${product.id}`)}
        className="btn edit"
      >
        Sửa
      </button>
      <button onClick={handleDelete} className="btn delete">
        Xóa
      </button>
    </div>
  );
};

export default ProductCard;
