import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  FlatList,
  SafeAreaView,
} from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { styles } from './styles';

export default function Home({ navigation }) {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [todos, setTodos] = useState([]);
  const [filter, setFilter] = useState('all'); 

  useEffect(() => {
    loadTodos();
  }, []);

  const loadTodos = async () => {
    const saved = await AsyncStorage.getItem('todos');
    if (saved) setTodos(JSON.parse(saved));
  };

  const saveTodos = async (newTodos) => {
    await AsyncStorage.setItem('todos', JSON.stringify(newTodos));
  };

  const handleAddTodo = async () => {
    if (!title.trim() || !description.trim()) return;

    const newTodo = {
      id: Date.now().toString(),
      title,
      description,
      done: false,
    };

    const updated = [...todos, newTodo];
    setTodos(updated);
    await saveTodos(updated);
    setTitle('');
    setDescription('');
  };

  const handleToggleDone = async (id) => {
    const updated = todos.map((t) =>
      t.id === id ? { ...t, done: !t.done } : t
    );
    setTodos(updated);
    await saveTodos(updated);
  };

  const handleDelete = async (id) => {
    const updated = todos.filter((t) => t.id !== id);
    setTodos(updated);
    await saveTodos(updated);
  };

  const filteredTodos =
    filter === 'all'
      ? todos
      : filter === 'completed'
      ? todos.filter((t) => t.done)
      : todos.filter((t) => !t.done);

  const goToDetails = (todo) => {
    navigation.navigate('TodoDetails', { todo });
  };

  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.header}>TODO APP</Text>

      <TextInput
        style={styles.input}
        placeholder="Enter todo title"
        value={title}
        onChangeText={setTitle}
      />
      <TextInput
        style={styles.input}
        placeholder="Enter todo description"
        value={description}
        onChangeText={setDescription}
      />

      <TouchableOpacity style={styles.button} onPress={handleAddTodo}>
        <Text style={styles.buttonText}>Submit</Text>
      </TouchableOpacity>

      <View style={styles.filters}>
        <TouchableOpacity onPress={() => setFilter('all')}>
          <Text
            style={[
              styles.filterText,
              filter === 'all' && styles.activeFilter,
            ]}
          >
            All
          </Text>
        </TouchableOpacity>
        <TouchableOpacity onPress={() => setFilter('active')}>
          <Text
            style={[
              styles.filterText,
              filter === 'active' && styles.activeFilter,
            ]}
          >
            Active
          </Text>
        </TouchableOpacity>
        <TouchableOpacity onPress={() => setFilter('completed')}>
          <Text
            style={[
              styles.filterText,
              filter === 'completed' && styles.activeFilter,
            ]}
          >
            Completed
          </Text>
        </TouchableOpacity>
      </View>

      <FlatList
        data={filteredTodos}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <TouchableOpacity
            style={[styles.todoItem, item.done && styles.doneTodo]}
            onPress={() => goToDetails(item)}
            onLongPress={() => handleToggleDone(item.id)}
          >
            <View>
              <Text style={styles.todoTitle}>{item.title}</Text>
              <Text style={styles.todoDesc}>{item.description}</Text>
            </View>

            <TouchableOpacity onPress={() => handleDelete(item.id)}>
              <Text style={{ color: 'red', fontWeight: 'bold' }}>Delete</Text>
            </TouchableOpacity>
          </TouchableOpacity>
        )}
      />
    </SafeAreaView>
  );
}
