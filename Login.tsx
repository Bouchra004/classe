import React, { useState, useEffect } from "react";
import { View, Text, TextInput, StyleSheet, Alert, ImageBackground } from "react-native";
import ButtonC from "./ButtonC";

const Login = ({ goToMenu }) => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');

  useEffect(() => {
    Alert.alert("Bienvenue", "Veuillez vous connecter");
  }, []);

  const handleLogin = () => {
    if (username && password) {
      goToMenu(username);
    } else {
      Alert.alert('Erreur', 'Veuillez remplir tous les champs');
    }
  };

  return (
    <ImageBackground
        source={require('./images/Ujkz.jpg')}
      style={styles.background}
      resizeMode="cover"
    >
      <View style={styles.container}>
        <Text style={styles.title}>Connexion</Text>

        <TextInput
          style={styles.input}
          placeholder="Nom d'utilisateur"
          value={username}
          onChangeText={setUsername}
        />

        <TextInput
          style={styles.input}
          placeholder="Mot de passe"
          secureTextEntry
          value={password}
          onChangeText={setPassword}
        />

        <ButtonC TEXT="Connectez" onPress={handleLogin} />
      </View>
    </ImageBackground>
  );
};

export default Login;

const styles = StyleSheet.create({
  background: { flex: 1 },
  container: { 
    flex: 1, 
    justifyContent: 'center', 
    padding: 20, 
    backgroundColor: 'rgba(0,0,0,0.4)'
  },
  title: { fontSize: 24, marginBottom: 20, textAlign: 'center', color: '#fff' },
  input: {
    height: 50,
    borderColor: '#ccc',
    borderWidth: 1,
    marginBottom: 15,
    paddingHorizontal: 10,
    borderRadius: 5,
    backgroundColor: '#fff',
  },
});
