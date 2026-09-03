import React from "react";
import { View, Text, StyleSheet, TouchableOpacity } from "react-native";
import { useNavigation } from "@react-navigation/native";

export default function SecurityScreen(){
  const navigation = useNavigation();

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Security Entry</Text>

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
    height: '100%',
  },
  title: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 10,
    color: '#fff',
  },
  button: {
    marginVertical: 6,
    paddingVertical: 20,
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