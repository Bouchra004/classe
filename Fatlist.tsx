import React from 'react';
import { Image, Text, View, StyleSheet, ScrollView, FlatList, TouchableOpacity, Alert } from 'react-native';

const data = [
  { id: '1', name: 'Oumar', lastname: 'Traoré', photo: 'https://randomuser.me/api/portraits/men/10.jpg' },
  { id: '2', name: 'Awa', lastname: 'Kaboré', photo: 'https://randomuser.me/api/portraits/women/12.jpg' },
  { id: '3', name: 'Issa', lastname: 'Ouédraogo', photo: 'https://randomuser.me/api/portraits/men/32.jpg' },
  { id: '4', name: 'Mariam', lastname: 'Zongo', photo: 'https://randomuser.me/api/portraits/women/44.jpg' },
  { id: '5', name: 'Salif', lastname: 'Sanou', photo: 'https://randomuser.me/api/portraits/men/55.jpg' },
];

export default function DataList() {

  const handlePress = (item) => {
    Alert.alert(
      "Informations",
      `Nom : ${item.name}\nPrénom : ${item.lastname}\nID : ${item.id}`
    );
  };

  return (
    <ScrollView>
      <View style={{ padding: 10 }}>
        <FlatList
          data={data}
          keyExtractor={(item) => item.id}
          scrollEnabled={false}
          renderItem={({ item }) => (
            <TouchableOpacity onPress={() => handlePress(item)}>
              <View style={styles.card}>
                <Image source={{ uri: item.photo }} style={styles.photo} />
                <View>
                  <Text style={styles.name}>{item.name} {item.lastname}</Text>
                </View>
              </View>
            </TouchableOpacity>
          )}
        />
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    alignItems: 'center', 
    paddingVertical: 10,
    paddingHorizontal: 5,
    backgroundColor: '#FFFFFF',
    marginBottom: 10,
    borderBottomWidth: 1,
    borderBottomColor: '#e0e0e0', 
  },
  photo: {
    width: 55,
    height: 55,
    borderRadius: 30,
    marginRight: 15,
  },
  name: {
    fontSize: 17,
    fontWeight: '600',
    color: '#000',
  },
});
