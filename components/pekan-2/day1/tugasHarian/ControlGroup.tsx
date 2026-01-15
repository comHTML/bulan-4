import React from 'react';
import { View, Text, Pressable } from 'react-native';
import styles from './styles';

interface ControlGroupProps<T extends string> {
  title: string;
  options: readonly T[];
  onSelect: (value: T) => void;
}

const ControlGroup = <T extends string>({
  title,
  options,
  onSelect,
}: ControlGroupProps<T>) => {
  return (
    <>
      <Text style={styles.sectionTitle}>{title}</Text>
      <View style={styles.buttonRow}>
        {options.map(option => (
          <Pressable
            key={option}
            style={styles.button}
            onPress={() => onSelect(option)}
          >
            <Text style={styles.buttonText}>{option}</Text>
          </Pressable>
        ))}
      </View>
    </>
  );
};

export default ControlGroup;
