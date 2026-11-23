import React from "react";
import {View, Text, StyleSheet, TouchableOpacity, } from "react-native";
import {useNavigation } from "@react-navigation/native";
//import {Center, Button} from "@/components/ui/gluestack-ui-provider";
import {Image} from 'react-native';

export default function LoginScreen(){
  const navigation = useNavigation();

  return (
    <View style={[styles.background, { backgroundColor: '#FFFFFF' }]}>

      <View style={styles.block}>
      </View>
      
      {/*Logo*/}
      <View style={styles.logoContainer}>
      <Image
        source={require('@/components/ui/image/Logo.png')}
        style={{ 
          top: 100,
          bottom: 100,
          width: 700, 
          height: 176, 
          resizeMode: 'center',
        }}
      />
      </View>

    <View style={[styles.ButtonContainer, {top: 20}]}>
      {/*Login button*/}
      <TouchableOpacity style={[styles.button]} 
        onPress={() => {
          navigation.navigate("SecurityEntry");
          console.log('Login pressed');
        }}
      >
        <Text style={styles.buttonText}>Login</Text>
      </TouchableOpacity>

      {/*Sign-up button*/}
      <TouchableOpacity style={styles.button} 
        onPress={() => {
          navigation.navigate("Signup");
          console.log('Sign-up pressed');
        }}
      >
        <Text style={styles.buttonText}>Sign-up</Text>
      </TouchableOpacity>
        

        {/*Local Entry button*/}
      <TouchableOpacity style={styles.buttonContinue} 
        onPress={() => {
          navigation.navigate("Main");
          console.log('Local Entry pressed');
        }}
      >
        <Text style={[styles.buttonText, {fontSize: 9},]}>Continue without logging in</Text>
      </TouchableOpacity>

      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  background: { 
    padding: 20,
    borderRadius: 10,
    display: 'flex',
    maxWidth: '100%',
    height: '100%',
  },
  ButtonContainer: {
    flex: 3,
    display: 'flex',
    alignItems: 'center',
    maxWidth: '100%',
    alignItems: 'center',
    justifyContent: 'center',
    height: '100%',
  },
  logoContainer: {
    justifyContent: 'center',
    alignItems: 'center',
    bottom: 100,
  },
  title: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 10,
    color: '#fff',
  },
  button: {
    marginVertical: 9,
    paddingVertical: 20,
    paddingHorizontal: 40,
    backgroundColor: '#98C1D0',
    borderRadius: 50,
    width: '40%',
    alignItems: 'center',
  },
  buttonContinue: {
    marginVertical: 80,
    paddingVertical: 20,
    paddingHorizontal: 50,
    backgroundColor: '#98C1D0',
    borderRadius: 50,
    width: '60%',
  },
  block: {
    backgroundColor: '#98C1D0',
    height: '10%',
    display: 'flex',
    alignItems: 'center',
  },
  buttonText: {
    color: '#ffffff',
    fontWeight: '600',
  },
});