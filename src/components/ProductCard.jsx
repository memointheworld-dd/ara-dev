import api from "../services/api";

function ProductCard({ product }) {

  const addToCart = () => {
    api.post("/cart", product)
      .then(() => {
        alert("Ürün sepete eklendi");
      })
      .catch((err) => {
        console.log(err);
      });
  };

  return (
    <div className="card">
      <img
        src={product.image}
        alt={product.title}
        width="200"
      />

      <h3>{product.title}</h3>

      <p>{product.category}</p>

      <p>{product.price} ₺</p>

      <button onClick={addToCart}>
        Sepete Ekle
      </button>
    </div>
  );
}

export default ProductCard;