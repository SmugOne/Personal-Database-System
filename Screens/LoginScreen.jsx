import React from "react";
import { View, Text, StyleSheet, TouchableOpacity } from "react-native";
import { useNavigation } from "@react-navigation/native";
import {Center, Button} from "@/components/ui/gluestack-ui-provider";
import {Image} from "@/components/ui/image";

export default function LoginScreen(){
  const navigation = useNavigation();

  return (
    <View style={styles.background}>
      <View style={styles.LogoContainer}>
      <Image
        size = "full"
        source={require('@/components/ui/image/Logo.png')}
        alt="Logo"
      />
      </View>
    
    <View style={styles.ButtonBackground}>
    <Text style={styles.title}>Login</Text>

      {/* Login button*/}
      <TouchableOpacity 
        style={styles.button} 
        onPress={() => {
          navigation.navigate("SecurityEntry");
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

        {/* Local Entry button*/}
      <TouchableOpacity 
        style={styles.button} 
        onPress={() => {
          navigation.navigate("Main");
          console.log('Local Entry pressed');
        }}
      >
        <Text style={styles.buttonText}>Continue without logging in</Text>
      </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  background: {
    backgroundColor: '#98c1d0',
    padding: 20,
    borderRadius: 10,
    display: 'flex',
    maxWidth: '100%',
    height: '100%',
  },
    ButtonBackground: {
    backgroundColor: '#98c1d0',
    padding: 1,
    borderRadius: 1,
    display: 'flex',
    alignItems: 'center',
    maxWidth: '100%',
    alignItems: 'center',
    justifyContent: 'center',
    height: '100%',
  },
  LogoContainer: {
    flex: 1,
    backgroundColor: '#ffffff',
    padding: 20,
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
    paddingHorizontal: 40,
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