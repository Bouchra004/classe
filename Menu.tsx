
import React from "react";
import { View, Text, StyleSheet } from "react-native";
import ButtonC from "./ButtonC";

const Menu = ({ user, goToLogin, goToIfoad, goToMedecine }) => {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Bienvenue {user} </Text>

      <View style={styles.row}>
        <View style={{ flex: 1, marginHorizontal: 5 }}>
          <ButtonC TEXT="IFoAD" onPress={goToIfoad} />
        </View>
        <View style={{ flex: 1, marginHorizontal: 5 }}>
          <ButtonC TEXT="Médecine" onPress={goToMedecine} />
        </View>
      </View>

      <ButtonC TEXT="Déconnexion" onPress={goToLogin} style={{ marginTop: 30 }} />
    </View>
  );
};

export default Menu;

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: "center", padding: 20 },
  title: { fontSize: 24, textAlign: "center", marginBottom: 20 },
  row: { flexDirection: "row", justifyContent: "space-between", marginBottom: 20 },
});
