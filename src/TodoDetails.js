import React from 'react';
import { View, Text, SafeAreaView } from 'react-native';
import { styles } from './styles';

export default function TodoDetails({ route }) {
  const { todo } = route.params;

  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.header}>Todo Details</Text>
      <View style={styles.todoItem}>
        <Text style={styles.todoTitle}>{todo.title}</Text>
        <Text style={styles.todoDesc}>{todo.description}</Text>
      </View>
    </SafeAreaView>
  );
}
