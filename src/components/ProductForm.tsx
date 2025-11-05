// src/components/ProductForm.tsx
import { useState, ChangeEvent, FormEvent } from "react";
import { Product } from "../types/Product";
import { useNavigate } from "react-router-dom";

interface ProductFormProps {
  initialData?: Product;
  onSubmit: (product: Product) => void;
}

const ProductForm = ({ initialData, onSubmit }: ProductFormProps) => {
  const [formData, setFormData] = useState<Product>(
    initialData || {
      id: Date.now(),
      ten: "",
      danhMuc: "Điện tử",
      gia: 0,
      soLuong: 0,
      moTa: "",
    }
  );
  const [errors, setErrors] = useState<{ [key: string]: string }>({});

  const navigate = useNavigate();

  const validate = () => {
    const newErrors: { [key: string]: string } = {};
    if (!formData.ten || formData.ten.length < 3)
      newErrors.ten = "Tên sản phẩm bắt buộc, tối thiểu 3 ký tự";
    if (!formData.gia || formData.gia <= 0)
      newErrors.gia = "Giá bắt buộc, phải là số dương";
    if (
      !formData.soLuong ||
      formData.soLuong <= 0 ||
      !Number.isInteger(formData.soLuong)
    )
      newErrors.soLuong = "Số lượng bắt buộc, phải là số nguyên dương";
    if (!formData.danhMuc) newErrors.danhMuc = "Danh mục bắt buộc chọn";
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (
    e: ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: name === "gia" || name === "soLuong" ? Number(value) : value,
    });
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (validate()) {
      onSubmit(formData);
      navigate("/");
    }
  };

  return (
    <form onSubmit={handleSubmit} className="product-form">
      <div className="form-group">
        <label>Tên sản phẩm:</label>
        <input name="ten" value={formData.ten} onChange={handleChange} />
        {errors.ten && <p className="error">{errors.ten}</p>}
      </div>
      <div className="form-group">
        <label>Danh mục:</label>
        <select name="danhMuc" value={formData.danhMuc} onChange={handleChange}>
          <option value="Điện tử">Điện tử</option>
          <option value="Quần áo">Quần áo</option>
          <option value="Đồ ăn">Đồ ăn</option>
          <option value="Sách">Sách</option>
          <option value="Khác">Khác</option>
        </select>
        {errors.danhMuc && <p className="error">{errors.danhMuc}</p>}
      </div>
      <div className="form-group">
        <label>Giá:</label>
        <input
          type="number"
          name="gia"
          value={formData.gia}
          onChange={handleChange}
        />
        {errors.gia && <p className="error">{errors.gia}</p>}
      </div>
      <div className="form-group">
        <label>Số lượng:</label>
        <input
          type="number"
          name="soLuong"
          value={formData.soLuong}
          onChange={handleChange}
        />
        {errors.soLuong && <p className="error">{errors.soLuong}</p>}
      </div>
      <div className="form-group">
        <label>Mô tả:</label>
        <textarea name="moTa" value={formData.moTa} onChange={handleChange} />
      </div>
      <button type="submit" className="btn submit">
        Lưu
      </button>
    </form>
  );
};

export default ProductForm;
