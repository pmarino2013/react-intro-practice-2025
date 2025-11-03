import React from "react";

const ButtonApp = (props) => {
  const nombre = props.dato;
  const handleClick = () => {
    // alert("¡Botón clickeado!");
    alert(`Hola ${nombre}!!!`);
  };
  return <button onClick={handleClick}>Saludar</button>;
};

export default ButtonApp;
