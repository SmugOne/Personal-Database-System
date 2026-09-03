import React from "react";
import { View, Text, StyleSheet, TouchableOpacity } from "react-native";
import { useNavigation } from "@react-navigation/native";
import { Link } from "@react-navigation/native";

import Navigation from "../Navigation";

export default function Signup() {
  return (
    <View style={styles.container}>
        <Text style={styles.title}>Sign Up</Text>
    </View>
  );
  const Navigation = useNavigation();
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
  },
  container2: {
    backgroundColor: '#1cabdf',
    padding: 20,
    borderRadius: 10,
    alignItems: 'center',
    maxWidth: '100%',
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