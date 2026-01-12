import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View } from 'react-native';
import { TextInput }from 'react-native';
import { useState } from 'react';

export default function App() {

  
  const [age, setAge] = useState('')

  return (
    <View style={styles.container}>
      <Text style={styles.titleText}>Heart Rate Limits Calculator!</Text>
      <Text>Enter your age: </Text>
      <TextInput
          style={styles.input}
          onChangeText={setAge}
          value={age}
          placeholder="enter hr"
          keyboardType="numeric"
        />
        <Text>Lower limit: {Number(age)!==0 ? (220-Number(age)) * 0.65 : 0} bpm</Text>
        <Text>Upper limit: {Number(age)!==0 ? (220-Number(age)) * 0.85 : 0} bpm</Text>
      <StatusBar style="auto" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
    
  },
  titleText: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 30,
  },
  input: {
    height: 40,
    margin: 12,
    borderWidth: 1,
    padding: 10,
  },
});
