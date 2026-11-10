import React from "react";
import {View, Text, StyleSheet, TouchableOpacity, } from "react-native";
import {useNavigation } from "@react-navigation/native";
import {Center, Button} from "@/components/ui/gluestack-ui-provider";
import {Image} from "@/components/ui/image";
import {LinearGradient} from "expo-linear-gradient";

export default function LoginScreen(){
  const navigation = useNavigation();

  return (
    <LinearGradient colors={['#c28f8e', '#7b1413']} style={styles.background}>
      
      {/*Logo*/}
      <View style={styles.LogoContainer}>
      <Image
        size = "full"
        source={require('@/components/ui/image/Logo.png')}
        alt="Logo"
      />
      </View>

    <Text style={[styles.title, {alignSelf: 'center'}]}>Login</Text> 
    <View style={styles.ButtonContainer}>

      {/* Login button*/}
      <TouchableOpacity style={[styles.button, {}]} 
        onPress={() => {
          navigation.navigate("SecurityEntry");
          console.log('Login pressed');
        }}
      >
        <Text style={styles.buttonText}>Login</Text>
      </TouchableOpacity>


      {/* Sign-up button*/}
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
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  background: { //refer to LinearGradient for bg color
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
  LogoContainer: {
    flex: 1,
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
    appearance: 'ghost',
    marginVertical: 9,
    paddingVertical: 20,
    paddingHorizontal: 40,
    backgroundColor: '#007AFF',
    borderRadius: 50,
    width: '40%',
    alignItems: 'center',
  },
  buttonContinue: {
    marginVertical: 80,
    paddingVertical: 20,
    paddingHorizontal: 50,
    backgroundColor: '#007AFF',
    borderRadius: 50,
    width: '60%',

  },
  buttonText: {
    color: '#ffffff',
    fontWeight: '600',
    indent: 50,
  },
});