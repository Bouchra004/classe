import React, { useState } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import Input from './Input';

const Form = () => {
  const [nom, setNom] = useState("");
  const [prenom, setPrenom] = useState("");
  const [genre, setGenre] = useState("");
  const [email, setEmail] = useState("");
  const [motDePasse, setMotDePasse] = useState("");

  // 4 nouvelles constantes
  const [phone, setPhone] = useState("");
  const [adresse, setAdresse] = useState("");
  const [ville, setVille] = useState("");
  const [codePostal, setCodePostal] = useState("");

  return (
    <View style={styles.page}>
      <View style={styles.container}>

        <Input placeholder="Nom" value={nom} onChangeText={setNom} />
        <Input placeholder="Prénom" value={prenom} onChangeText={setPrenom} />
        <Input placeholder="Genre" value={genre} onChangeText={setGenre} />
        <Input placeholder="Email" value={email} onChangeText={setEmail} />
        <Input placeholder="Mot de passe" value={motDePasse} onChangeText={setMotDePasse} />

        {/* Nouveaux champs */}
        <Input placeholder="Numéro de téléphone" value={phone} onChangeText={setPhone} keyboardType="phone-pad" />
        <Input placeholder="Adresse" value={adresse} onChangeText={setAdresse} />
        <Input placeholder="Ville" value={ville} onChangeText={setVille} />
        <Input placeholder="Code postal" value={codePostal} onChangeText={setCodePostal} keyboardType="numeric" />

      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  page: {
    flex: 1,
    justifyContent: 'center',
    backgroundColor: '#f0f2f5',
    padding: 20,
  },

  container: {
    backgroundColor: 'red',
    padding: 25,
    borderRadius: 15,
    borderWidth: 1,
    borderColor: '#fd0909ff',

    // Ombres
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 2 },
    elevation: 5,
  },

  label: {
    fontSize: 18,
    fontWeight: '600',
    marginTop: 15,
    marginBottom: 5,
    color: '#333',
  },
});

export default Form;
