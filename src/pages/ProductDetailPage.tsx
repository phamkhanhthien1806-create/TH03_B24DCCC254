// src/pages/ProductDetailPage.tsx
import { useParams, useNavigate } from "react-router-dom";
import { useProductContext } from "../context/ProductContext";

const ProductDetailPage = () => {
  const { id } = useParams<{ id: string }>();
  const { products } = useProductContext();
  const navigate = useNavigate();
  const product = products.find((p) => p.id === Number(id));

  if (!product) return <div className="container">Sản phẩm không tồn tại</div>;

  return (
    <div className="product-detail">
      <h1>{product.ten}</h1>
      <p>
        <strong>Danh mục:</strong> {product.danhMuc}
      </p>
      <p>
        <strong>Giá:</strong> {product.gia.toLocaleString()} VND
      </p>
      <p>
        <strong>Số lượng:</strong> {product.soLuong}
      </p>
      <p>
        <strong>Mô tả:</strong> {product.moTa}
      </p>
      <button onClick={() => navigate("/")} className="btn back">
        Quay lại
      </button>
    </div>
  );
};

export default ProductDetailPage;
