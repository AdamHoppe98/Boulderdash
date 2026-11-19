import { signInWithEmailAndPassword, createUserWithEmailAndPassword } from 'firebase/auth';
import { auth } from './firebase.js';
import { StyleSheet, Text, View, TextInput, Pressable, FlatList, ScrollView } from 'react-native';
import React, { useState } from 'react';


export default function Login({ navigation }){
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [showSignUp, setShowSignUp] = useState(false)
    const [error, setError] = useState("");


    async function login(){
        try {
            await signInWithEmailAndPassword(auth, email.trim(), password);
            navigation.navigate('Home');
        } catch (e) {
            setError(e.message);
        }
    }

    async function signUp(){
        try {
            await createUserWithEmailAndPassword(auth, email.trim(), password);
            navigation.navigate('Home');
        } catch (e) {
            setError(e.message);
        }
    }


    return (
        <View>
            { showSignUp ?
            <View>
                <TextInput placeholder='Email' onChangeText={setEmail} autoCapitalize='none' keyboardType='email-address'/>
                <TextInput placeholder='Password' onChangeText={setPassword} secureTextEntry/>
                <Pressable onPress={signUp}>
                    <Text>Create</Text>
                </Pressable>
                <Pressable onPress={() => setShowSignUp(false)}>
                    <Text>Tilbage</Text>
                </Pressable>
            </View>
            :
            <View>
                <TextInput placeholder='Email' onChangeText={setEmail} autoCapitalize='none' keyboardType='email-address'/>
                <TextInput placeholder='Password' onChangeText={setPassword} secureTextEntry/>
                <Pressable onPress={login}>
                    <Text>Log in</Text>
                </Pressable>
                <Pressable onPress={() => setShowSignUp(true)}>
                    <Text>Create member</Text>
                </Pressable>
            </View>
            }
            { error ? <Text>{error}</Text> : null }

        </View>
    )
}