import React, { useState } from 'react';
import { View, Text, TextInput, StyleSheet, TouchableOpacity, Image, KeyboardAvoidingView, Platform } from 'react-native';
import { useRouter } from 'expo-router';
import axios from 'axios';
import * as SecureStore from 'expo-secure-store';

export default function LoginScreen() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const router = useRouter();

  const handleLogin = async () => {
  try {
    // Tomar PC-r IPv4 Address boshau (CMD-te 'ipconfig' likhe ja pabe)
    const response = await axios.post('http://192.168.0.207:3000/login', { email, password });

    if (response.data.token) {
      // Token save kora jate pore use kora jay
      await SecureStore.setItemAsync('userToken', response.data.token);
      await SecureStore.setItemAsync('userEmail', response.data.email);
      
      router.replace('/(tabs)'); // Dashboard-e niye jabe
    }
  } catch (error) {
    alert(error.response?.data?.message || "Login failed! Backend ki on ache?");
  }
};


  return (
    <KeyboardAvoidingView 
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'} 
      style={styles.container}
    >
      <View style={styles.inner}>
        <View style={styles.logoContainer}>
          <Text style={styles.logoText}>💰 LoanApp</Text>
          <Text style={styles.subtitle}>Manage your loans easily</Text>
        </View>

        <View style={styles.inputContainer}>
          <Text style={styles.label}>Email or Username</Text>
          <TextInput
            style={styles.input}
            placeholder="Enter your email"
            value={email}
            onChangeText={setEmail}
            autoCapitalize="none"
          />

          <Text style={styles.label}>Password</Text>
          <TextInput
            style={styles.input}
            placeholder="Enter password"
            value={password}
            onChangeText={setPassword}
            secureTextEntry
          />

          <TouchableOpacity style={styles.loginBtn} onPress={handleLogin}>
            <Text style={styles.loginBtnText}>Login</Text>
          </TouchableOpacity>

          <TouchableOpacity>
            <Text style={styles.forgotText}>Forgot Password?</Text>
          </TouchableOpacity>

          <TouchableOpacity onPress={() => router.push('/register')}>
  <Text style={{ textAlign: 'center', marginTop: 15, color: '#666' }}>
    Don't have an account? <Text style={{ color: '#2196f3' }}>Register</Text>
  </Text>
</TouchableOpacity>
        </View>
      </View>
    </KeyboardAvoidingView>
  );

  
}


const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff' },
  inner: { flex: 1, justifyContent: 'center', padding: 30 },
  logoContainer: { alignItems: 'center', marginBottom: 50 },
  logoText: { fontSize: 35, fontWeight: 'bold', color: '#2196f3' },
  subtitle: { fontSize: 16, color: '#666', marginTop: 5 },
  inputContainer: { width: '100%' },
  label: { fontSize: 14, fontWeight: '600', color: '#333', marginBottom: 8 },
  input: { 
    backgroundColor: '#f5f5f5', 
    padding: 15, 
    borderRadius: 10, 
    marginBottom: 20, 
    fontSize: 16,
    borderWidth: 1,
    borderColor: '#eee'
  },
  loginBtn: { 
    backgroundColor: '#2196f3', 
    padding: 18, 
    borderRadius: 10, 
    alignItems: 'center', 
    marginTop: 10,
    elevation: 2
  },
  loginBtnText: { color: 'white', fontSize: 18, fontWeight: 'bold' },
  forgotText: { textAlign: 'center', marginTop: 20, color: '#2196f3', fontWeight: '500' }
});

