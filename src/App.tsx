
import { useState } from "react";
import "./App.css";

function App() {
  const [altura, setAltura] = useState<number | "">("");
  const [peso, setPeso] = useState<number | "">("");
  const [resultado, setResultado] = useState<{
    imc: string;
    classificacao: string;
  } | null>(null);

  const calcularIMC = () => {
    if (!altura || !peso) return;

    const alturaMetros = Number(altura) / 100;
    const imc = Number(peso) / (alturaMetros * alturaMetros);
    const imcFormatado = imc.toFixed(2);

    let classificacao = "";

    if (imc < 18.5) classificacao = "Abaixo do peso";
    else if (imc < 25) classificacao = "Peso normal";
    else if (imc < 30) classificacao = "Sobrepeso";
    else if (imc < 35) classificacao = "Obesidade grau I";
    else if (imc < 40) classificacao = "Obesidade grau II";
    else classificacao = "Obesidade grau III";

    setResultado({ imc: imcFormatado, classificacao });
  };

  return (
    <div className="container">
      <div className="card">
        <h2>Calculadora de IMC</h2>

        <label>Altura (cm)</label>
        <input
          type="number"
          value={altura}
          onChange={(e) =>
            setAltura(e.target.value === "" ? "" : Number(e.target.value))
          }
          placeholder="Ex: 170"
        />

        <label>Peso (kg)</label>
        <input
          type="number"
          value={peso}
          onChange={(e) =>
            setPeso(e.target.value === "" ? "" : Number(e.target.value))
          }
          placeholder="Ex: 70"
        />

        <button onClick={calcularIMC}>Calcular</button>

        {resultado && (
          <div className="resultado">
            <h3>Resultado</h3>
            <p>
              <strong>IMC:</strong> {resultado.imc}
            </p>
            <p>
              <strong>Classificação:</strong> {resultado.classificacao}
            </p>
          </div>
        )}
      </div>
    </div>
  );
}

export default App;

