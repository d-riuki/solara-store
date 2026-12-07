import ProductContext from "./ProductContext";
import useProducts from "../hooks/useProducts";

function ProductProvider({ children }) {
  const productData = useProducts();

  return (
    <ProductContext.Provider value={productData}>
      {children}
    </ProductContext.Provider>
  );
}

export default ProductProvider;