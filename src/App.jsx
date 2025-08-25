import { useState } from "react";

function app(){
  const [count, setCount] = useState(0);
  const incrementCount = () => {
  setCount(count + 1);
  }
  const decrementCount = () => {
    setCount(count -1);
}
  const zerarCount = () => {
    setCount(0);
}

  return(
    <div className="contador-container">
      <h1>Contador de Cliques</h1>
      <p>cliques: {count}</p>
      <div className="espacamento">
      <button class="increment" onClick={incrementCount}>Acresc</button>
      <button class="decrement" onClick={decrementCount}> demo</button>
      <button class="zerar" onClick={zerarCount}>Zerar</button>
      </div>
    </div>
  );
}

export default app;