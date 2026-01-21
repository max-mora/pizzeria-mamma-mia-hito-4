import { useEffect, useState } from "react";

const Pizza = () => {
  const [pizza, setPizza] = useState(null);

  useEffect(() => {
    fetch("http://localhost:5000/api/pizzas/p001")
      .then((res) => res.json())
      .then((data) => setPizza(data));
  }, []);

  if (!pizza) return <p className="text-center mt-5">Cargando...</p>;

  return (
    <div className="container my-5">
      <div className="row justify-content-center">
        <div className="col-md-8 text-center">

          <h1 className="text-capitalize mb-4">{pizza.name}</h1>

          <img
            src={pizza.img}
            alt={pizza.name}
            className="img-fluid rounded mb-4"
          />

          <p className="mb-4">{pizza.desc}</p>

          <h5>Ingredientes:</h5>
          <ul className="list-unstyled">
            {pizza.ingredients.map((ing, index) => (
              <li key={index}>🍕 {ing}</li>
            ))}
          </ul>

          <h3 className="mt-4">Precio: ${pizza.price}</h3>

          <button className="btn btn-dark mt-3">
            Añadir al carrito
          </button>

        </div>
      </div>
    </div>
  );
};

export default Pizza;
