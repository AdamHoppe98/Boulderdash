import { signInWithEmailAndPassword, createUserWithEmailAndPassword } from 'firebase/auth';
import { auth } from './firebase.js';
import { StyleSheet, Text, View, TextInput, Pressable, KeyboardAvoidingView, Platform, ActivityIndicator } from 'react-native';
import React, { useState } from 'react';


export default function Login({ navigation }){
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [showSignUp, setShowSignUp] = useState(false)
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);


    async function submit(){
        setError("");
        setLoading(true);
        try {
            if (showSignUp) {
                await createUserWithEmailAndPassword(auth, email.trim(), password);
            } else {
                await signInWithEmailAndPassword(auth, email.trim(), password);
            }
            // replace so the back button doesn't return to the login screen
            navigation.replace('Home');
        } catch (e) {
            setError(e.message);
        } finally {
            setLoading(false);
        }
    }

    function toggleMode(){
        setError("");
        setShowSignUp(!showSignUp);
    }


    return (
        <KeyboardAvoidingView style={styles.container} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
            <View style={styles.header}>
                <Text style={styles.title}>Boulderdash</Text>
                <Text style={styles.subtitle}>{showSignUp ? 'Create a new member' : 'Log in to continue'}</Text>
            </View>

            <View style={styles.card}>
                <Text style={styles.label}>Email</Text>
                <TextInput
                    style={styles.input}
                    placeholder='you@example.com'
                    placeholderTextColor='#9CA3AF'
                    value={email}
                    onChangeText={setEmail}
                    autoCapitalize='none'
                    autoComplete='email'
                    keyboardType='email-address'
                />

                <Text style={styles.label}>Password</Text>
                <TextInput
                    style={styles.input}
                    placeholder='Password'
                    placeholderTextColor='#9CA3AF'
                    value={password}
                    onChangeText={setPassword}
                    secureTextEntry
                    onSubmitEditing={submit}
                />

                { error ? <Text style={styles.error}>{error}</Text> : null }

                <Pressable
                    style={({ pressed }) => [styles.button, (pressed || loading) && styles.buttonPressed]}
                    onPress={submit}
                    disabled={loading}
                >
                    { loading
                        ? <ActivityIndicator color='#fff' />
                        : <Text style={styles.buttonText}>{showSignUp ? 'Create' : 'Log in'}</Text>
                    }
                </Pressable>

                <Pressable style={styles.linkButton} onPress={toggleMode}>
                    <Text style={styles.linkText}>
                        {showSignUp ? 'Tilbage' : 'Create member'}
                    </Text>
                </Pressable>
            </View>
        </KeyboardAvoidingView>
    )
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#1F2937',
        justifyContent: 'center',
        padding: 24,
    },
    header: {
        marginBottom: 32,
        alignItems: 'center',
    },
    title: {
        fontSize: 36,
        fontWeight: '800',
        color: '#F97316',
        letterSpacing: 1,
    },
    subtitle: {
        marginTop: 8,
        fontSize: 16,
        color: '#D1D5DB',
    },
    card: {
        backgroundColor: '#fff',
        borderRadius: 16,
        padding: 24,
        shadowColor: '#000',
        shadowOpacity: 0.2,
        shadowRadius: 12,
        shadowOffset: { width: 0, height: 4 },
        elevation: 6,
    },
    label: {
        fontSize: 14,
        fontWeight: '600',
        color: '#374151',
        marginBottom: 6,
    },
    input: {
        borderWidth: 1,
        borderColor: '#D1D5DB',
        borderRadius: 10,
        paddingHorizontal: 14,
        paddingVertical: 12,
        fontSize: 16,
        color: '#111827',
        marginBottom: 16,
    },
    error: {
        color: '#DC2626',
        marginBottom: 12,
    },
    button: {
        backgroundColor: '#F97316',
        borderRadius: 10,
        paddingVertical: 14,
        alignItems: 'center',
    },
    buttonPressed: {
        opacity: 0.7,
    },
    buttonText: {
        color: '#fff',
        fontSize: 16,
        fontWeight: '700',
    },
    linkButton: {
        marginTop: 16,
        alignItems: 'center',
    },
    linkText: {
        color: '#F97316',
        fontSize: 15,
        fontWeight: '600',
    },
});
