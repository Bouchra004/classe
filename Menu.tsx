
import React from "react";
import { View, Text, StyleSheet } from "react-native";
import ButtonC from "./ButtonC"; 

const Menu = ({ user, goToLogin }) => {
  const handleMedecine = () => alert("Section Médecine");
  const handleIfoad = () => alert("Ouverture IFOAD");

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Bienvenue {user} 👋</Text>

      {/* Ligne horizontale pour IFoAD et Médecine */}
      <View style={styles.row}>
        <ButtonC TEXT="IFoAD" onPress={handleIfoad} style={styles.button} />
        <ButtonC TEXT="Médecine" onPress={handleMedecine} style={styles.button} />
      </View>

      {/* Bouton Déconnexion centré */}
      <ButtonC TEXT="Déconnexion" onPress={goToLogin} style={{ marginTop: 30 }} />
    </View>
  );
};

export default Menu;

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: "center", padding: 20 },
  title: { fontSize: 24, textAlign: "center", marginBottom: 20 },
  row: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 20,
  },
  button: {
    flex: 1,           
    marginHorizontal: 5 
  },
});
