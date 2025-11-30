import React, { useState } from "react";
import { View, Text, StyleSheet } from "react-native";
import Login from "./Login";
import ButtonC from "./ButtonC";

// Menu simple
const Menu = ({ user, goToLogin }) => {
  const handleMedecine = () => alert("Section Médecine");
  const handleIfoad = () => alert("Ouverture IFOAD");

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Bienvenue {user} </Text>
      <ButtonC TEXT="Médecine" onPress={handleMedecine} />
      <ButtonC TEXT="IFoAD" onPress={handleIfoad} />
      <ButtonC TEXT="Déconnexion" onPress={goToLogin} />
    </View>
  );
};

export default function App() {
  const [page, setPage] = useState("login"); // login | menu
  const [user, setUser] = useState("");

  // Fonction pour aller au Menu
  const goToMenu = (username) => {
    setUser(username);
    setPage("menu");
  };

  // Fonction pour revenir au Login
  const goToLogin = () => {
    setUser("");
    setPage("login");
  };

  // Navigation manuelle
  if (page === "login") return <Login goToMenu={goToMenu} />;
  if (page === "menu") return <Menu user={user} goToLogin={goToLogin} />;

  return null;
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: "center", padding: 20 },
  title: { fontSize: 24, textAlign: "center", marginBottom: 20 },
});
