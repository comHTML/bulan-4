// screens/HomeScreen.js
import React from 'react';
import { View, Button, Text } from 'react-native';
import { useNavigation } from '@react-navigation/native';

const HomeScreen = () => {
  const navigation = useNavigation();
  return (
    <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
      <Text>Halaman Home</Text>
      <Button
        title="Buka Detail"
        onPress={() => navigation.navigate('Detail', { name: 'Produk A' })}
      />
      <Button
        title="Buka Modal"
        onPress={() => navigation.navigate('Detail', { name: 'Modal', modal: true })}
      />
    </View>
  );
};

export default HomeScreen;