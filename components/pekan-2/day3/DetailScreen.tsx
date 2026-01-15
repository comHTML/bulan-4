// screens/DetailScreen.tsx
import React from 'react';
import { View, Text } from 'react-native';
import { useRoute } from '@react-navigation/native';


const DetailScreen = () => {
  const route = useRoute();
  const { name } = route.params || { name: 'Detail' };
    return (    
    <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
      <Text>Halaman Detail untuk {name}</Text>
    </View>
  );
};

export default DetailScreen;