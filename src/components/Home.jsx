import { useEffect, useState } from "react";

const Home = () => {
  const [pizzas, setPizzas] = useState([]);

  useEffect(() => {
    fetch("http://localhost:5000/api/pizzas")
      .then((res) => res.json())
      .then((data) => setPizzas(data))
      .catch((error) => console.error(error));
  }, []);

  return (
    <div className="container my-5">
      <h1 className="text-center mb-5">🍕 Pizzería Mamma Mía</h1>

      <div className="row justify-content-center">
        {pizzas.map((pizza) => (
          <div key={pizza.id} className="col-md-4 mb-4">
            <div className="card h-100 text-center">
              <img
                src={pizza.img}
                className="card-img-top"
                alt={pizza.name}
              />

              <div className="card-body">
                <h5 className="card-title text-capitalize">
                  {pizza.name}
                </h5>

                <p className="card-text fw-bold">
                  Precio: ${pizza.price}
                </p>

                <button className="btn btn-dark">
                  Ver más 👀
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Home;

