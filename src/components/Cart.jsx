import { useState } from "react";
import { pizzaCart } from "../pizzas";

const Cart = () => {
  const [cart, setCart] = useState(pizzaCart);

  const increase = (id) => {
    setCart(
      cart.map((item) =>
        item.id === id
          ? { ...item, count: item.count + 1 }
          : item
      )
    );
  };

  const decrease = (id) => {
    setCart(
      cart
        .map((item) =>
          item.id === id
            ? { ...item, count: item.count - 1 }
            : item
        )
        .filter((item) => item.count > 0)
    );
  };

  const total = cart.reduce(
    (sum, item) => sum + item.price * item.count,
    0
  );

  return (
    <div className="cart">
      <h2>Detalles del pedido:</h2>

      {cart.map((pizza) => (
        <div key={pizza.id} className="cart-item">
          <div className="cart-info">
            <img src={pizza.img} alt={pizza.name} />
            <span className="name">{pizza.name}</span>
          </div>

          <span className="price">
            ${pizza.price.toLocaleString()}
          </span>

          <div className="cart-controls">
            <button
              className="btn-decrease"
              onClick={() => decrease(pizza.id)}
            >
              −
            </button>
            <span>{pizza.count}</span>
            <button
              className="btn-increase"
              onClick={() => increase(pizza.id)}
            >
              +
            </button>
          </div>
        </div>
      ))}

      <div className="total">
        Total: ${total.toLocaleString()}
      </div>

      <button className="pay-btn">Pagar</button>
    </div>
  );
};

export default Cart;
