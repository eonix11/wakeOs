import React, { useState } from 'react'
import { Alert, Pressable, StyleSheet, Text, TextInput, View } from 'react-native'
import { supabase } from '../lib/supabase'

export default function Auth() {
    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')
    const [loading, setLoading] = useState(false)

    async function signInWithEmail() {
        setLoading(true)
        const { error } = await supabase.auth.signInWithPassword({ email, password })
        if (error) Alert.alert(error.message)
        setLoading(false)
    }

    async function signUpWithEmail() {
        setLoading(true)
        const { data: { session }, error } = await supabase.auth.signUp({ email, password })
        if (error) Alert.alert(error.message)
        if (!session) Alert.alert('Check your inbox for email verification')
        setLoading(false)
    }

    return (
        <View style={styles.container}>
            <Text style={styles.title}>Welcome back</Text>
            <Text style={styles.subtitle}>Sign in to continue</Text>

            <View style={styles.field}>
                <TextInput
                    style={styles.input}
                    placeholder="Email"
                    placeholderTextColor="#777"
                    keyboardType="email-address"
                    autoCapitalize="none"
                    autoCorrect={false}
                    value={email}
                    onChangeText={setEmail}
                />
            </View>

            <View style={styles.field}>
                <TextInput
                    style={styles.input}
                    placeholder="Password"
                    placeholderTextColor="#777"
                    secureTextEntry
                    autoCapitalize="none"
                    autoCorrect={false}
                    value={password}
                    onChangeText={setPassword}
                />
            </View>

            <Pressable
                style={({ pressed }) => [
                    styles.primaryButton,
                    pressed && { opacity: 0.85 },
                ]}
                disabled={loading}
                onPress={signInWithEmail}
            >
                <Text style={styles.primaryButtonText}>
                    {loading ? 'Signing in…' : 'Sign in'}
                </Text>
            </Pressable>

            <Pressable
                style={({ pressed }) => [
                    styles.secondaryButton,
                    pressed && { opacity: 0.7 },
                ]}
                disabled={loading}
                onPress={signUpWithEmail}
            >
                <Text style={styles.secondaryButtonText}>Create account</Text>
            </Pressable>
        </View>
    )
}


const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#000',
        paddingHorizontal: 24,
        justifyContent: 'center',
    },

    title: {
        fontSize: 28,
        fontWeight: '600',
        color: '#fff',
        marginBottom: 6,
    },

    subtitle: {
        fontSize: 16,
        color: '#aaa',
        marginBottom: 32,
    },

    field: {
        marginBottom: 16,
    },

    input: {
        height: 52,
        backgroundColor: '#111',
        borderRadius: 12,
        paddingHorizontal: 16,
        fontSize: 16,
        color: '#fff',
        borderWidth: 1,
        borderColor: '#222',
    },

    primaryButton: {
        height: 52,
        borderRadius: 14,
        backgroundColor: '#fff',
        justifyContent: 'center',
        alignItems: 'center',
        marginTop: 12,
    },

    primaryButtonText: {
        color: '#000',
        fontSize: 16,
        fontWeight: '600',
    },

    secondaryButton: {
        height: 44,
        justifyContent: 'center',
        alignItems: 'center',
        marginTop: 12,
    },

    secondaryButtonText: {
        color: '#aaa',
        fontSize: 15,
    },
});
