import React, {useState} from "react";
import {View, Text, StyleSheet, TouchableOpacity, ScrollView, TextInput, Modal, Alert} from "react-native";
import {useNavigation } from "@react-navigation/native";
import * as SQLite from 'expo-sqlite';

export default function Signup() {
  const navigation = useNavigation();

  //Confirm make new account modal
  const [open, setOpen] = useState(false);
  const handleClose = () => {
    setOpen(false);
  }
  const handleOpen = () => {
    setOpen(true);
  }

  //User Input
  const [NewUsername, setUsername] = useState("");
  const [NewEmail, setEmail] = useState("");
  const [NewPassword, setPassword] = useState("");

  async function newAccount() {
    
    const db = await SQLite.openDatabaseAsync('UsersDB.db');

    const existingUser = await db.getAllAsync('SELECT * FROM Users WHERE Username = ?', [NewUsername]);
    if (existingUser.length > 0) {
      Alert.alert("Error", "Username already exists. Please choose a different username.");
      return;
    }
    const existingEmail = await db.getAllAsync('SELECT * FROM Users WHERE Email = ?', [NewEmail]);
    if (existingEmail.length > 0) {
      Alert.alert("Error", "Email already exists. Please choose a different email.");
      return;
    }
    await db.runAsync('INSERT INTO Users (Username, Email, Password) VALUES (?, ?, ?)', [NewUsername, NewEmail, NewPassword]);
  }

  return (
    <View style={styles.background}>
      <ScrollView>
      <View style={styles.blockTop}></View>

      <Text style={{fontSize: 30, fontWeight: 'bold', textAlign: 'center', marginBottom: 20}}>Create New Account</Text>

      {/*Input fields*/}
      <View>
        <Text style={{padding:0, fontWeight: 'bold',}}>Username:</Text>
        <TextInput
          style={styles.input}
          placeholder="Set new username"
          value={NewUsername}
          onChangeText={setUsername}
        />
        <Text style={{padding:0, fontWeight: 'bold',}}>Email (Optional):</Text>
        <TextInput 
          style={styles.input}
          placeholder="Set email"
          value={NewEmail}
          onChangeText={setEmail}
        />

        <Text style={{padding:0, fontWeight: 'bold',}}>Password:</Text>
        <TextInput 
          style={styles.input}
          placeholder="Set password"
          secureTextEntry={true}
          value={NewPassword}
          onChangeText={setPassword}
        />
        </View>

        <View style={styles.ButtonContainer}>
          <TouchableOpacity style={[styles.button]} 
            onPress={() => 
              {
                if (NewUsername === "" || NewPassword === "") {
                  Alert.alert("Error","Please fill in all required fields.");
                  return;
                }
                else if (NewPassword.length < 6) {
                  Alert.alert("Error", "Password must be at least 6 characters long.");
                  return;
                }
                handleOpen();
              }
            }>
          <Text style={styles.buttonText}>Create Account</Text>
          </TouchableOpacity>
        </View>

        {/*Confirm account creation*/}
        <View>
          <Modal visible={open} animationType="fade" transparent={true}>
            <View style={{flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: 'rgba(0, 0, 0, 0.5)'}}>
              <View style={{backgroundColor: 'white', padding: 20, borderRadius: 10, width: '80%'}}>
                <Text style={{fontSize: 20, fontWeight: 'bold', textAlign: 'center'}}>Proceed with Account Creation?</Text>

                <View style={styles.ButtonContainer}>
                  <TouchableOpacity style={[styles.button]} 
                    onPress={() => 
                      {
                        newAccount();
                      }
                    }>
                  <Text style={styles.buttonText}>Yes</Text>
                  </TouchableOpacity>
                  <TouchableOpacity style={[styles.button]} 
                    onPress={() => 
                      {
                        Modal.setVisible(false);
                      }
                    }>
                  <Text style={styles.buttonText}>No</Text>
                  </TouchableOpacity>
                </View>
                
              </View>
            </View>
          </Modal>

        </View>


      <View style={styles.blockBottom}></View>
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