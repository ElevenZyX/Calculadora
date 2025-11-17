import { useState } from "react";

function App() {
  const [precioA, setPrecioA] = useState("");
  const [precioB, setPrecioB] = useState("");

  const [descuentoA, setDescuentoA] = useState("");
  const [descuentoB, setDescuentoB] = useState("");

  const [costoFijoA, setCostoFijoA] = useState("");
  const [costoFijoB, setCostoFijoB] = useState("");

  const [envioA, setEnvioA] = useState("");
  const [envioB, setEnvioB] = useState("");

  const calcular = (precio, desc, fijo, envio) => {
    const p = Number(precio) || 0;
    const d = Number(desc) || 0;
    const f = Number(fijo) || 0;
    const e = Number(envio) || 0;

    const precioDesc = p - p * (d / 100);
    return precioDesc - f - e;
  };

  const resultadoA = calcular(precioA, descuentoA, costoFijoA, envioA);
  const resultadoB = calcular(precioB, descuentoB, costoFijoB, envioB);

  let textoGanador = "Empate";
  let claseGanador = "winner--tie";

  if (resultadoA > resultadoB) {
    textoGanador = "Gana Precio A";
    claseGanador = "winner--a";
  } else if (resultadoB > resultadoA) {
    textoGanador = "Gana Precio B";
    claseGanador = "winner--b";
  }

  return (
    <div className="app">
      <div className="app-container">
        <header className="app-header">
          <h1>Calculadora de Ganancia</h1>
          <p>
            Compara dos precios considerando <strong>descuento</strong>,{" "}
            <strong>costo fijo</strong> y <strong>envío</strong>.  
            El que tenga el resultado más alto es el que deja más ganancia 💰
          </p>
        </header>

        <main className="card">
          <div className="columns">
            {/* --------- PRECIO A --------- */}
            <section className="column">
              <h2 className="column-title column-title--a">Precio A</h2>

              <div className="field">
                <label>Precio base</label>
                <input
                  type="number"
                  value={precioA}
                  onChange={(e) => setPrecioA(e.target.value)}
                  placeholder="Ej: 19990"
                />
              </div>

              <div className="field-group">
                <div className="field">
                  <label>% Descuento</label>
                  <input
                    type="number"
                    value={descuentoA}
                    onChange={(e) => setDescuentoA(e.target.value)}
                    placeholder="Ej: 10"
                  />
                </div>
                <div className="field">
                  <label>Costo fijo</label>
                  <input
                    type="number"
                    value={costoFijoA}
                    onChange={(e) => setCostoFijoA(e.target.value)}
                    placeholder="Ej: 1500"
                  />
                </div>
              </div>

              <div className="field">
                <label>Costo de envío</label>
                <input
                  type="number"
                  value={envioA}
                  onChange={(e) => setEnvioA(e.target.value)}
                  placeholder="Ej: 2500"
                />
              </div>

              <div className="result-tag result-tag--a">
                Resultado A: <span>${resultadoA.toFixed(2)}</span>
              </div>
            </section>

            {/* --------- PRECIO B --------- */}
            <section className="column">
              <h2 className="column-title column-title--b">Precio B</h2>

              <div className="field">
                <label>Precio base</label>
                <input
                  type="number"
                  value={precioB}
                  onChange={(e) => setPrecioB(e.target.value)}
                  placeholder="Ej: 21990"
                />
              </div>

              <div className="field-group">
                <div className="field">
                  <label>% Descuento</label>
                  <input
                    type="number"
                    value={descuentoB}
                    onChange={(e) => setDescuentoB(e.target.value)}
                    placeholder="Ej: 12"
                  />
                </div>
                <div className="field">
                  <label>Costo fijo</label>
                  <input
                    type="number"
                    value={costoFijoB}
                    onChange={(e) => setCostoFijoB(e.target.value)}
                    placeholder="Ej: 1200"
                  />
                </div>
              </div>

              <div className="field">
                <label>Costo de envío</label>
                <input
                  type="number"
                  value={envioB}
                  onChange={(e) => setEnvioB(e.target.value)}
                  placeholder="Ej: 3000"
                />
              </div>

              <div className="result-tag result-tag--b">
                Resultado B: <span>${resultadoB.toFixed(2)}</span>
              </div>
            </section>
          </div>

          {/* Resumen / Ganador */}
          <section className="summary">
            <div className="summary-values">
              <span className="chip chip--a">
                A: ${resultadoA.toFixed(2)}
              </span>
              <span className="chip chip--b">
                B: ${resultadoB.toFixed(2)}
              </span>
            </div>

            <div className={`winner ${claseGanador}`}>
              {textoGanador}
            </div>
          </section>
        </main>

        <footer className="app-footer">
          <span>Hecho con React para Galaxia 📦</span>
        </footer>
      </div>
    </div>
  );
}

export default App;
