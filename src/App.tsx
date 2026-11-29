import { useEffect } from "react";
import LanettoFitness from "./components/LanettoFitness";

function App() {
  useEffect(() => {
    if (sessionStorage.getItem("visita-notificada")) return;
    sessionStorage.setItem("visita-notificada", "1");

    fetch("https://lanetto-notify.gabriel-fulaneto0301.workers.dev/", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "X-Notify-Token": import.meta.env.VITE_NOTIFY_TOKEN,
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
