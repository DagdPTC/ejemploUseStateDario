import { useState } from "react";
import "./App.css";
import Boton from "./components/Boton";
import InputText from "./components/InputText";

function App() {
  const [numero1, setNumero1] = useState(0);
  const [numero2, setNumero2] = useState(0);
  const [resultado, setResultado] = useState(0);

  const [tarea, setTarea] = useState("");
  const [listTarea, setListTarea] = useState([]);

  const agregarTarea = () => {
    if (tarea.trim() != "") {
      setListTarea([...listTarea, tarea]);
      setTarea("");
    }
  };

  const eliminarTarea = (indexDelete) => {
    const nuevLista = listTarea.filter((_, index) => index !== indexDelete);
    setListTarea(nuevLista);
  };

  const sumar = () => {
    let suma = parseInt(numero1) + parseInt(numero2);
    setResultado(suma);
  };

  const restar = () => {
    let resta = parseInt(numero1) - parseInt(numero2);
    setResultado(resta);
  };

  const multiplicar = () => {
    let multiplica = parseInt(numero1) * parseInt(numero2);
    setResultado(multiplica);
  };

  const dividir = () => {
    let divide = parseInt(numero1) / parseInt(numero2);
    setResultado(divide);
  };

  return (
    <>
      <h1>Calculadora de 2 números</h1>
      <InputText
        label="Ingrese numero 1"
        value={numero1}
        onChange={(e) => setNumero1(e.target.value)}
        type="number"
      />

      <InputText
        label="Ingrese numero 2"
        value={numero2}
        onChange={(e) => setNumero2(e.target.value)}
        type="number"
      />

      <Boton label="Sumar" onClick={sumar} />

      <Boton label="Restar" onClick={restar} />

      <Boton label="Multiplicar" onClick={multiplicar} />

      <Boton label="Dividir" onClick={dividir} />
      <h2>Resultado: {resultado}</h2>

      <h1>Todo List:</h1>
      <InputText
        label="Ingrese tarea"
        value={tarea}
        onChange={(e) => setTarea(e.target.value)}
        type="text"
      />
      <Boton label="Agregar" onClick={agregarTarea} />


      <ul>
        {listTarea.map((tarea, index) => (
          <li key={index}>
            {tarea}

            <Boton label="Eliminar" onClick={() => eliminarTarea(index)} />
          </li>
        ))}
      </ul>
    </>
  );
}

export default App;
