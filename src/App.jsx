import { useEffect, useState } from "react";
import ButtonApp from "./components/ButtonApp";
import { data } from "./data/db";

// import ProductsList from "./components/ProductsList";
import "./App.css";
import logo from "./assets/react.svg";
// import ButtonPropsApp from "./components/ButtonPropsApp";
import ListCardsProlfile from "./components/ListCardsProlfile";
// import CouterApp from "./components/CouterApp";

function App() {
  const [usuarios, setUsuarios] = useState([]);

  useEffect(() => {
    if (!localStorage.getItem("usuarios")) {
      localStorage.setItem("usuarios", JSON.stringify(data));
      setUsuarios(data);
    } else {
      setUsuarios(JSON.parse(localStorage.getItem("usuarios")));
    }
  }, []);

  const updateLike = (id) => {
    const update = usuarios.map((user) =>
      user.id === id ? { ...user, like: !user.like } : user
    );
    setUsuarios([...update]);
    localStorage.setItem("usuarios", JSON.stringify(update));
  };
  // const showProfile = true;

  // const [showProfile, setShowProfile] = useState(false);
  // const nombre = "Pablo";

  // const handleClick = () => {
  //   alert(`Hola ${nombre}!!!`);
  // };

  // const showMessage = () => alert("Esto es un mensaje de prueba!");

  // const toggleProfile = () => {
  //   setShowProfile(!showProfile);
  // };

  return (
    <div>
      {/* <h1>Bienvenido a React!😎</h1> */}
      <div style={{ display: "flex", alignItems: "center", gap: "5px" }}>
        <h1>Bienvenido a React!</h1>
        <img style={{ width: "50px" }} src={logo} alt="logo de react" />
      </div>

      {/* <ButtonApp dato={nombre} />
      <ButtonPropsApp action={handleClick} title="Saludar con Props" />
      <ButtonPropsApp action={showMessage} title="Disparar mensaje" />
      <ButtonPropsApp action={toggleProfile} title="Mostrar / ocultar" /> */}

      {/* {showProfile ? <CardProfile /> : <p>No hay perfil visible</p>} */}
      {usuarios.length > 0 && (
        <ListCardsProlfile users={usuarios} updateLike={updateLike} />
      )}

      {/* <h3>Productos Apple</h3>
      <ProductsList /> */}

      {/* <CouterApp /> */}
    </div>
  );
}

export default App;
