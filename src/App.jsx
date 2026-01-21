import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Home from "./components/Home";
// import Pizza from "./components/Pizza";

import "bootstrap/dist/css/bootstrap.min.css";
import "./App.css";

const App = () => {
  return (
    <div className="app-container">
      <Navbar />

      <main className="flex-fill">
        <Home />
        {/* <Pizza /> */}
      </main>

      <Footer />
    </div>
  );
};

export default App;

