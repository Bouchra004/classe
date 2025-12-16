
import React from 'react';
import { View, FlatList, Text, TouchableOpacity, Image, StyleSheet } from 'react-native';

export default function Fatlist({ tasks, onManage, onRemove }) {
  return (
    <FlatList
      data={tasks}
      keyExtractor={(item) => item.id}
      contentContainerStyle={{ paddingBottom: 40 }}
      ListEmptyComponent={() => (
        <Text style={{ textAlign: 'center', marginTop: 20 }}>Aucune personne</Text>
      )}
      renderItem={({ item }) => (
        <View style={styles.taskItem}>
          {/* Photo + Nom */}
          <View style={{ flexDirection: 'row', alignItems: 'center' }}>
            <Image source={{ uri: item.photo }} style={styles.photo} />
            <Text style={{ marginLeft: 10, fontSize: 16 }}>{item.title}</Text>
          </View>

          {/* Boutons ⚙️ et 🗑 */}
          <View style={{ flexDirection: 'row' }}>
            <TouchableOpacity onPress={() => onManage(item)}>
              <Text style={{ color: 'blue', marginRight: 20 }}>⚙️</Text>
            </TouchableOpacity>

            <TouchableOpacity onPress={() => onRemove(item.id)}>
              <Text style={{ color: 'red' }}>🗑</Text>
            </TouchableOpacity>
          </View>
        </View>
      )}
    />
  );
}

const styles = StyleSheet.create({
  taskItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 10,
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
  },
  photo: { width: 40, height: 40, borderRadius: 20 },
});
