import React from "react";
import {View, Text, StyleSheet, TouchableOpacity, ScrollView, TextInput, } from "react-native";
import {useNavigation } from "@react-navigation/native";
import {Image} from 'react-native';

let password = false;

export default function LoginScreen(){
  const navigation = useNavigation();

  function LoginCheck() {
    if (password === true) {
      console.log('Login pressed');
    } else {
      console.log('Incorrect password');
    }
  }

  return (
    <View style={[styles.background, { backgroundColor: '#FFFFFF' }]}>
      <ScrollView>
        
      <View style={styles.blockTop}></View>

      {/*Logo*/}
      <View style={styles.logoContainer}>
      <Image
        source={require('@/components/ui/image/Logo.png')}
        style={styles.logo}
      />
      </View>

      {/*Input fields*/}
      <TextInput 
        id="filled-basic" 
        label="Filled" 
        variant="Username" 
        style={styles.input} 
        placeholder="Username" 
      />

      <TextInput 
        style={styles.input} 
        id="filled-basic" 
        label="Filled" 
        variant="Password" 
        placeholder="Password" 
        autoComplete="current-password" 
        type="password"
      />

      {/*Login button*/}
      <View style={styles.ButtonContainer}>
        <TouchableOpacity style={[styles.button]} 
          onPress={() => 
            {
              navigation.navigate("SecurityEntry");
              LoginCheck();
            }
          }>
        <Text style={styles.buttonText}>Login</Text>
        </TouchableOpacity>
      </View>

      {/*New account or continue to local*/}
      <View style={styles.linkContainer}>
      <Text>
        <Text onPress={() => {navigation.navigate("Signup");}}>
          <Text style={styles.linkText}>Create a new account</Text>
          </Text>
          <Text> or </Text>
        <Text onPress={() => {navigation.navigate("Main");}}>
          <Text style={styles.linkText}>continue without logging in</Text>
        </Text>
      </Text>
      </View>

      <View style={styles.blockBottom}>
      </View>

      </ScrollView>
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
  logo: {
    width: '100%',
    height: 120,
    padding: 20,
    resizeMode: 'center',
  },
  //containers
  ButtonContainer: {
    flex: 3,
    display: 'flex',
    alignItems: 'center',
    maxWidth: '100%',
    marginBottom: 20,
    alignItems: 'center',
    justifyContent: 'center',
  },
  logoContainer: {
    justifyContent: 'center',
    alignItems: 'center',
    flex: 1,
    marginBottom: 40,
  },
  linkContainer: {
    justifyContent: 'center',
    alignItems: 'center',
    width: '100%',
    adjustsFontSizeToFit: true,
    marginBottom: 40,
    display: 'flex',
  },
  //blocks
  blockTop: {
    backgroundColor: '#98C1D0',
    height: 50,
    width: '100%',
    top: 0,
    marginBottom: 40,
  },
  blockBottom: {
    backgroundColor: '#98C1D0',
    height: 50,
    width: '100%',
    bottom: 0,
  },
  //buttons
  button: {
    marginVertical: 9,
    paddingVertical: 20,
    paddingHorizontal: 40,
    backgroundColor: '#98C1D0',
    borderRadius: 50,
    width: '40%',
    alignItems: 'center',
  },
  buttonText: {
    color: '#ffffff',
    fontWeight: '600',
  },
  linkText: {
    color: '#007AFF',
  },
  input: {
    height: 40,
    margin: 12,
    borderWidth: 1,
    padding: 10,
  },
});