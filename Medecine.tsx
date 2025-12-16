import React, { useState, useEffect } from "react";
import { View, Text, StyleSheet, Button, ActivityIndicator } from "react-native";
import List from "./List";
import Etudiant from "./Etudiant.json";
import Modal from "./Modal"; 

export default function Ifoad({ goToMenu }) {
  const [students, setStudents] = useState([]);
  const [selectedStudent, setSelectedStudent] = useState(null);
  const [modalVisible, setModalVisible] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setStudents(Etudiant);
      setLoading(false);
    }, 1000);

    return () => clearTimeout(timer);
  }, []);

  const handlePressItem = (student) => {
    setSelectedStudent(student);
    setModalVisible(true);
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Liste des étudiants de Medecine</Text>

      {loading ? (
        <View style={styles.loader}>
          <ActivityIndicator size="large" color="#007bff" />
          <Text style={{ marginTop: 10 }}>Chargement...</Text>
        </View>
      ) : (
        <List data={students} onPressItem={handlePressItem} />
      )}

      {/* utilisation du composant Modal.js */}
      <Modal
        visible={modalVisible}
        student={selectedStudent}
        onClose={() => setModalVisible(false)}
      />

      <View style={styles.menuButton}>
        <Button title="Retour au menu" onPress={goToMenu} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20 },
  title: { fontSize: 24, textAlign: "center", marginBottom: 20 },
  loader: { flex: 1, justifyContent: "center", alignItems: "center" },
  menuButton: { marginTop: 10 },
});
