
import React from "react";
import { View, Button, StyleSheet } from "react-native";

const ButtonsMenu = () => {
  const handleMedecine = () => {
    alert("Section Médecine");
  };

  const handleIfoad = () => {
    alert("Ouverture IFOAD");
  };

  return (
    <View style={styles.container}>
      <Button title="Médecine" onPress={handleMedecine} />
      <Button title="Ifoad" onPress={handleIfoad} />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    gap: 10,
    padding: 20,
  },
});

export default ButtonsMenu;
