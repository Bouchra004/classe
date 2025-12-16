import React from "react";
import { View, Text, TouchableOpacity, Image, StyleSheet } from 'react-native';

export default function RenderList({ item, onPress }) {
  return (
    <View style={styles.taskItem}>
      <View style={{ flexDirection: 'row', alignItems: 'center' }}>
        <Image source={{ uri: item.photo }} style={styles.photo} />
        <Text style={{ marginLeft: 10, fontSize: 16 }}>{item.title}</Text>
      </View>

      <TouchableOpacity onPress={onPress}>
        <Text style={{ color: 'red', fontSize: 18 }}>🗑</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  taskItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 10,
    borderBottomWidth: 1,
    borderColor: '#ccc',
  },
  photo: {
    width: 40,
    height: 40,
    borderRadius: 20,
  },
});
