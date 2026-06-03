import api from "../services/api";

function CartCard({ item, refreshCart }) {

  const deleteItem = () => {
    api.delete(`/cart/${item.id}`)
      .then(() => {
        refreshCart();
      })
      .catch((err) => {
        console.log(err);
      });
  };

  return (
    <div>
      <img
        src={item.image}
        alt={item.title}
        width="150"
      />

      <h3>{item.title}</h3>
      <p>{item.category}</p>
      <p>{item.price} ₺</p>

      <button onClick={deleteItem}>
        Sepetten Sil
      </button>
    </div>
  );
}

export default CartCard;