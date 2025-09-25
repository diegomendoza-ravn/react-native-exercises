import './react-native-unistyles.config';

import React from 'react';
import { StyleSheet } from 'react-native-unistyles';
import { View, Text, FlatList, Image } from 'react-native';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';

import { products } from './data';

export const Exercise004 = () => {
  // TODO: make the number of columns dynamic based on the screen width
  const numColumns = 2;

  return (
    <SafeAreaProvider style={{ flex: 1, backgroundColor: '#fff' }}>
      <SafeAreaView style={styles.container}>
        <Text style={styles.header}>Shop</Text>

        <FlatList
          data={products}
          key={numColumns}
          numColumns={numColumns}
          renderItem={({ item }) => (
            <View style={[styles.card, { flex: 1 / numColumns }]}>
              <Image source={{ uri: item.image }} style={styles.image} />
              <Text style={styles.name}>{item.name}</Text>
              <Text style={styles.price}>{item.price}</Text>
            </View>
          )}
          keyExtractor={item => item.id}
        />
      </SafeAreaView>
    </SafeAreaProvider>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16 },
  header: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 16,
  },
  card: {
    backgroundColor: '#eee',
    margin: 8,
    borderRadius: 8,
    padding: 12,
    alignItems: 'center',
  },
  image: {
    width: 100,
    height: 100,
    marginBottom: 8,
    borderRadius: 8,
    backgroundColor: '#ddd',
  },
  name: { fontSize: 16, fontWeight: 'bold' },
  price: { fontSize: 14, color: '#555' },
});
