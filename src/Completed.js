import React, { useEffect, useState } from 'react';
import { View, Text, FlatList, TouchableOpacity, SafeAreaView } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { styles } from './styles';

export default function Completed() {
  const [todos, setTodos] = useState([]);

  useEffect(() => {
    const load = async () => {
      const saved = await AsyncStorage.getItem('todos');
      if (saved) {
        const parsed = JSON.parse(saved);
        setTodos(parsed.filter(t => t.done));
      }
    };
    const unsubscribe = setInterval(load, 1000); 
    return () => clearInterval(unsubscribe);
  }, []);

  const handleDelete = async (id) => {
    const saved = await AsyncStorage.getItem('todos');
    const parsed = saved ? JSON.parse(saved) : [];
    const newList = parsed.filter(t => t.id !== id);
    await AsyncStorage.setItem('todos', JSON.stringify(newList));
    setTodos(newList.filter(t => t.done));
  };

  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.header}>Completed Todos</Text>
      <FlatList
        data={todos}
        keyExtractor={item => item.id}
        renderItem={({ item }) => (
          <View style={[styles.todoItem, styles.doneTodo]}>
            <View>
              <Text style={styles.todoTitle}>{item.title}</Text>
              <Text style={styles.todoDesc}>{item.description}</Text>
            </View>

            <TouchableOpacity onPress={() => handleDelete(item.id)}>
              <Text style={{ color: 'red', fontWeight: 'bold' }}>Delete</Text>
            </TouchableOpacity>
          </View>
        )}
      />
    </SafeAreaView>
  );
}
