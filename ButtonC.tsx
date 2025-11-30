
import React from "react";
import { Button, View, StyleSheet } from "react-native";

const ButtonC = ({ onPress, TEXT }) => {


  return (
    <View style={styles.container}>
      <Button title = {TEXT} onPress={onPress} />
    </View>
  );
};
export default ButtonC;

const styles = StyleSheet.create({
  container: {
    marginTop: 15,
  },
});


