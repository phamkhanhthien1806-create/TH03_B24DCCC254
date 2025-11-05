// src/pages/EditProductPage.tsx
import { useParams } from "react-router-dom";
import ProductForm from "../components/ProductForm";
import { useProductContext } from "../context/ProductContext";

const EditProductPage = () => {
  const { id } = useParams<{ id: string }>();
  const { products, updateProduct } = useProductContext();
  const product = products.find((p) => p.id === Number(id));

  if (!product) return <div className="container">Sản phẩm không tồn tại</div>;

  return (
    <div className="container">
      <h1>Chỉnh Sửa Sản Phẩm</h1>
      <ProductForm initialData={product} onSubmit={updateProduct} />
    </div>
  );
};

export default EditProductPage;
