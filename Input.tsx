import React from 'react';
import { View, TextInput, StyleSheet } from 'react-native';

export default function Input({ nom, setNom, prenom, setPrenom }) {
  return (
    <View style={styles.row}>
      <TextInput
        style={[styles.input, { marginRight: 5 }]}
        placeholder="Nom"
        value={nom}
        onChangeText={setNom}
      />
      <TextInput
        style={[styles.input, { marginLeft: 5 }]}
        placeholder="Prénom"
        value={prenom}
        onChangeText={setPrenom}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 12,
  },
  input: {
    flex: 1,
    borderWidth: 1,
    borderColor: "#000",
    borderRadius: 8,
    padding: 10,
    fontSize: 18,
  },
});
