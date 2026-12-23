import { useState } from "react";
import ProductCard from "../components/ProductCard";

function Products({ products, setProducts, addToCart }) {
  const [productName, setProductName] = useState("");
  const [productPrice, setProductPrice] = useState("");
  const [error, setError] = useState("");

  function handleSubmit(event) {
    event.preventDefault();

    if (productName.trim() === "") {
      setError("Please enter a product name.");
      return;
    }

    if (productPrice === "" || Number(productPrice) <= 0) {
      setError("Please enter a valid price.");
      return;
    }

    const newProduct = {
      id: Date.now(),
      name: productName.trim(),
      price: Number(productPrice)
    };

    setProducts(previousProducts => [
      ...previousProducts,
      newProduct
    ]);

    setProductName("");
    setProductPrice("");
    setError("");
  }

  return (
    <div>
      <h1>shopEase Products</h1>

      <form onSubmit={handleSubmit}>
        <h2>Add Product</h2>

        <input
          type="text"
          placeholder="Enter Product Name"
          value={productName}
          onChange={event => setProductName(event.target.value)}
        />

        <input
          type="number"
          placeholder="Enter Product Price"
          value={productPrice}
          onChange={event => setProductPrice(event.target.value)}
        />

        {error && <p>{error}</p>}

        <button type="submit">Add Product</button>
      </form>

      {products.map(product => (
        <ProductCard
          key={product.id}
          name={product.name}
          price={product.price}
          addToCart={() => addToCart(product)}
        />
      ))}
    </div>
  );
}

export default Products;