import { useEffect, useState } from "react";
import api from "../services/api";
import CartCard from "../components/CartCard";

function Cart() {
  const [cart, setCart] = useState([]);

  const getCart = () => {
    api.get("/cart")
      .then((res) => {
        setCart(res.data);
      })
      .catch((err) => {
        console.log(err);
      });
  };

  useEffect(() => {
    getCart();
  }, []);

  return (
    <div>
      <h1>Sepetim</h1>

      {cart.length === 0 ? (
        <p>Sepetiniz boş</p>
      ) : (
        cart.map((item) => (
          <CartCard
            key={item.id}
            item={item}
            refreshCart={getCart}
          />
        ))
      )}
    </div>
  );
}

export default Cart;