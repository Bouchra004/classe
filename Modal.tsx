import React from "react";
import { Modal, View, Text, StyleSheet, Image, Button } from "react-native";

export default function StudentModal({ visible, student, onClose }) {
  if (!student) return null;

  return (
    <Modal visible={visible} transparent animationType="slide">
      <View style={styles.overlay}>
        <View style={styles.container}>
          
          <Image
            source={{ uri: student.photo }}
            style={styles.photo}
          />

          <Text style={styles.text}>Nom : {student.nom}</Text>
          <Text style={styles.text}>Prénom : {student.prenom}</Text>
          <Text style={styles.text}>Âge : {student.age}</Text>

          <Button title="Fermer" onPress={onClose} />
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.5)",
    justifyContent: "center",
    alignItems: "center"
  },
  container: {
    backgroundColor: "white",
    width: "80%",
    padding: 20,
    borderRadius: 15,
    alignItems: "center"
  },
  photo: {
    width: 120,
    height: 120,
    borderRadius: 60,
    marginBottom: 15
  },
  text: {
    fontSize: 18,
    marginBottom: 8
  }
});
