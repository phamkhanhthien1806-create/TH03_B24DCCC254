// src/context/ProductContext.tsx
import { createContext, useReducer, useContext, ReactNode } from "react";
import { Product } from "../types/Product";
import { initialProducts } from "../data";

type Action =
  | { type: "ADD_PRODUCT"; payload: Product }
  | { type: "UPDATE_PRODUCT"; payload: Product }
  | { type: "DELETE_PRODUCT"; payload: number };

interface ProductState {
  products: Product[];
}

const initialState: ProductState = {
  products: initialProducts,
};

const productReducer = (state: ProductState, action: Action): ProductState => {
  switch (action.type) {
    case "ADD_PRODUCT":
      return { ...state, products: [...state.products, action.payload] };
    case "UPDATE_PRODUCT":
      return {
        ...state,
        products: state.products.map((p) =>
          p.id === action.payload.id ? action.payload : p
        ),
      };
    case "DELETE_PRODUCT":
      return {
        ...state,
        products: state.products.filter((p) => p.id !== action.payload),
      };
    default:
      return state;
  }
};

interface ProductContextType {
  products: Product[];
  addProduct: (product: Product) => void;
  updateProduct: (product: Product) => void;
  deleteProduct: (id: number) => void;
}

const ProductContext = createContext<ProductContextType | undefined>(undefined);

export const ProductProvider = ({ children }: { children: ReactNode }) => {
  const [state, dispatch] = useReducer(productReducer, initialState);

  const addProduct = (product: Product) =>
    dispatch({ type: "ADD_PRODUCT", payload: product });
  const updateProduct = (product: Product) =>
    dispatch({ type: "UPDATE_PRODUCT", payload: product });
  const deleteProduct = (id: number) =>
    dispatch({ type: "DELETE_PRODUCT", payload: id });

  return (
    <ProductContext.Provider
      value={{
        products: state.products,
        addProduct,
        updateProduct,
        deleteProduct,
      }}
    >
      {children}
    </ProductContext.Provider>
  );
};

export const useProductContext = () => {
  const context = useContext(ProductContext);
  if (!context)
    throw new Error("useProductContext must be used within ProductProvider");
  return context;
};
