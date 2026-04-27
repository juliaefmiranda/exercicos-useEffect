import { useState, useEffect } from "react";
import styles from "./Exercicio1.module.css";

export function Exercicio1() {
  const [contador, setContador] = useState(0);

  // Faça aqui o useEffect que roda apenas quando o componente "nasce"
  useEffect(() => {
    alert("Sistema de contagem iniciado");
  }, []);

  useEffect(() => {
    document.title = `Contagem: ${contador}`;
  }, [contador]);

  // Faça aqui o useEffect que roda toda vez que o 'contador' muda

  return (
    <div className={styles.container}>
      <h2>Contador de Cliques</h2>
      <p className={styles.valor}>{contador}</p>
      <button onClick={() => setContador(contador + 1)}>Incrementar</button>
    </div>
  );
}
