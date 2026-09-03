import React from "react";
import { View, Text, StyleSheet, TouchableOpacity } from "react-native";
import { useNavigation, createStaticNavigation, NavigationContainer } from "@react-navigation/native";

export default function App(){
  const navigation = useNavigation();

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Login</Text>

      {/* Login button*/}
      <TouchableOpacity 
        style={styles.button} 
        onPress={() => {
          navigation.navigate("Main");
          console.log('Login pressed');
        }}
      >
        <Text style={styles.buttonText}>Login</Text>
      </TouchableOpacity>

      {/* Sign-up button*/}
      <TouchableOpacity 
        style={styles.button} 
        onPress={() => {
          navigation.navigate("Signup");
          console.log('Sign-up pressed');
        }}
      >
        <Text style={styles.buttonText}>Sign-up</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#1cabdf',
    padding: 20,
    borderRadius: 10,
    display: 'flex',
    alignItems: 'center',
    maxWidth: '100%',
    alignItems: 'center',
    justifyContent: 'center',
  },
  title: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 10,
    color: '#fff',
  },
  button: {
    marginVertical: 6,
    paddingVertical: 10,
    paddingHorizontal: 20,
    backgroundColor: '#007AFF',
    borderRadius: 6,
    width: '40%',
    alignItems: 'center',
  },
  buttonText: {
    color: '#ffffff',
    fontWeight: '600',
  },
});