import React, { useState } from 'react';
import { View, Text, TextInput, Button, StyleSheet } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';

function FormScreen({ navigation }) {
  const [book, setBook] = useState({
    title: '',
    author: '',
    isbn: '',
    published_date: '',
    genre: ''
  });

  return (
    <View style={styles.container}>
      <Text style={styles.header}>Please Enter the Book Details</Text>

      <TextInput style={styles.input} placeholder="Title"
        value={book.title} onChangeText={t => setBook({...book, title: t})} />
      <TextInput style={styles.input} placeholder="Author"
        value={book.author} onChangeText={t => setBook({...book, author: t})} />
      <TextInput style={styles.input} placeholder="ISBN"
        value={book.isbn} onChangeText={t => setBook({...book, isbn: t})} />
      <TextInput style={styles.input} placeholder="Published Date (YYYY-MM-DD)"
        value={book.published_date} onChangeText={t => setBook({...book, published_date: t})} />
      <TextInput style={styles.input} placeholder="Genre"
        value={book.genre} onChangeText={t => setBook({...book, genre: t})} />

      <Button title="Submit" onPress={() => navigation.navigate('Confirmation', { book })} />
    </View>
  );
}

function ConfirmationScreen({ route, navigation }) {
  const { book } = route.params;

  return (
    <View style={styles.container}>
      <Text style={styles.header}>Book Submitted!</Text>
      <Text style={styles.field}>Title: {book.title}</Text>
      <Text style={styles.field}>Author: {book.author}</Text>
      <Text style={styles.field}>ISBN: {book.isbn}</Text>
      <Text style={styles.field}>Published Date: {book.published_date}</Text>
      <Text style={styles.field}>Genre: {book.genre}</Text>

      <Button title="Go Back" onPress={() => navigation.goBack()} />
    </View>
  );
}

const Stack = createStackNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator initialRouteName="LibraryMobile">
        <Stack.Screen name="LibraryMobile" component={FormScreen} />
        <Stack.Screen name="Confirmation" component={ConfirmationScreen} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}

const styles = StyleSheet.create({
  container: { 
    flex: 1, 
    padding: 20,
    backgroundColor: "#c9e0f3ff"
  },

  header: { 
    fontSize: 20, 
    marginBottom: 20, 
    fontWeight: 500,
    textAlign: "center"
  },

  input: { 
    borderWidth: 1, 
    marginBottom: 10, 
    padding: 8, 
    borderRadius: 5,
  },

  field: {
    padding: 8
  }

});
