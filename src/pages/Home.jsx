import { useEffect, useState } from "react";
import api from "../services/api";
import ProductCard from "../components/ProductCard";

function Home() {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    console.log("API isteği atılıyor");

    api.get("/products")
      .then((res) => {
        console.log("GELEN VERİ:", res.data);
        setProducts(res.data);
      })
      .catch((err) => {
        console.log("HATA:", err);
      });
  }, []);

  return (
    <div>
      <h1>Toplam Ürün: {products.length}</h1>

      {products.map((product) => (
        <ProductCard
          key={product.id}
          product={product}
        />
      ))}
    </div>
  );
}

export default Home;