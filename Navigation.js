import React from "react";
import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";

import Login from "./Screens/LoginScreen";
import Signup from "./Screens/SignupScreen";
import SecurityEntry from "./Screens/SecurityScreen";
import Main from "./Main/Main";

const Stack = createNativeStackNavigator();

//Navigation component names from imported screens
export default function Navigation() {
    return (
        <NavigationContainer>
            <Stack.Navigator initialRouteName="Login">

            <Stack.Screen name="Login" component={Login}/>
            <Stack.Screen name="Signup" component={Signup}/>
            <Stack.Screen name="SecurityEntry" component={SecurityEntry}/>
            <Stack.Screen name="Main" component={Main}/>
            </Stack.Navigator>
        </NavigationContainer>
    );
}