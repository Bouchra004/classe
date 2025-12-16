import React from "react";
import { FlatList, TouchableOpacity, Text, Image, StyleSheet } from "react-native";

export default function List({ data, onPressItem }) {
  return (
    <FlatList
      data={data}
      keyExtractor={(item) => item.id.toString()}
      renderItem={({ item }) => (
        <TouchableOpacity style={styles.item} onPress={() => onPressItem(item)}>
          <Image source={{ uri: item.photo }} style={styles.photo} />

          <Text style={styles.name}>
            {item.prenom} {item.nom}
          </Text>
        </TouchableOpacity>
      )}
    />
  );
}

const styles = StyleSheet.create({
  item: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 10,
  },
  photo: {
    width: 50,
    height: 50,
    borderRadius: 25,
    marginRight: 15,
  },
  name: {
    fontSize: 16,
    fontWeight: "500",
  },
});
