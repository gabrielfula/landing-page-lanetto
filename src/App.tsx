import { useEffect } from "react";
import LanettoFitness from "./components/LanettoFitness";

function App() {
  useEffect(() => {
    if (sessionStorage.getItem("visita-notificada")) return;
    sessionStorage.setItem("visita-notificada", "1");

    fetch("https://nome.seuusuario.workers.dev", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "X-Notify-Token": process.env.API_TOKEN,
      },
    }).catch(() => {});
  }, []);
  return (
    <>
      <LanettoFitness />
    </>
  );
}

export default App;
