import React from 'react';
import { Image, View, StyleSheet } from 'react-native';

const MonComposantImage = () => {
  return (
    <View>
      <Image
        source={require('./images/Ujkz.jpg')}   
        style={[StylesImages.imageTaille, StylesImages.ball]}
      />
    </View>
  );
};



const StylesImages = StyleSheet.create({
  imageTaille: {
    width: 150,
    height: 150,
  },
  ball: {
    borderRadius: 100,
    borderWidth: 3,
    borderColor: "black",
  },
});

const Styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
});

export default MonComposantImage;
