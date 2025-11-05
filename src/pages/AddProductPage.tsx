// src/pages/AddProductPage.tsx
import ProductForm from "../components/ProductForm";
import { useProductContext } from "../context/ProductContext";
import { Product } from "../types/Product";

const AddProductPage = () => {
  const { addProduct } = useProductContext();

  const handleSubmit = (product: Product) => {
    addProduct({ ...product, id: Date.now() });
  };

  return (
    <div className="container">
      <h1>Thêm Sản Phẩm</h1>
      <ProductForm onSubmit={handleSubmit} />
    </div>
  );
};

export default AddProductPage;
