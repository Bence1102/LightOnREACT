import JatekTer from './Componens/JatekTer';
import './App.css';
import { useState } from "react"

function App() {

  const [lista, setLista] = useState([" ", " ", " ", " ", " ", " ", " ", " ", " "]);

  function katt(index) {
    const ujlista = [...lista]

    ujlista[index] = ujlista[index] === " " ? "💡" : " ";

    if (index % 3 !==0) {
      const bal = index -1;
      ujlista[bal] = ujlista[bal] === " " ? "💡" : " ";
    }

    
    if (index % 3 !==2) {
      const jobb = index +1;
      ujlista[jobb] = ujlista[jobb] === " " ? "💡" : " ";
    }

    
    if (index >= 3) {
      const felso = index -3;
      ujlista[felso] = ujlista[felso] === " " ? "💡" : " ";
    }

    
    if (index <= 5) {
      const also = index +3;
      ujlista[also] = ujlista[also] === " " ? "💡" : " ";
    }
           
    setLista(ujlista);

  }

  return (
    <div className="App">
      <header className="App-header">
        <h1 className="cim">Üdvözöllek LightOn játékban!😊😊</h1>
      </header>
      <article>
        <JatekTer lista={lista} katt={katt} />
      </article>
    </div>
  );
}

export default App;
