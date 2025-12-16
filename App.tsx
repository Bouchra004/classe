import React, { useState } from "react";
import Login from "./Login";
import Menu from "./Menu";
import Ifoad from "./Ifoad";
import Medecine from "./Medecine";

export default function App() {
  const [page, setPage] = useState("login");
  const [user, setUser] = useState("");

  const goToMenu = (username) => {
    setUser(username);
    setPage("menu");
  };

  const goToLogin = () => {
    setUser("");
    setPage("login");
  };

  const goToIfoad = () => setPage("ifoad");
  const goToMedecine = () => setPage("medecine");

  // Retour au menu sans modifier l'utilisateur
  const backToMenu = () => setPage("menu");

  switch (page) {
    case "login":
      return <Login goToMenu={goToMenu} />;

    case "menu":
      return (
        <Menu
          user={user}
          goToLogin={goToLogin}
          goToIfoad={goToIfoad}
          goToMedecine={goToMedecine}
        />
      );

    case "ifoad":
      return <Ifoad goToMenu={backToMenu} />;

    case "medecine":
      return <Medecine goToMenu={backToMenu} />;

    default:
      return null;
  }
}
