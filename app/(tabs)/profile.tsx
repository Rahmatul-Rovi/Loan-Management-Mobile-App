import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { useRouter } from 'expo-router';

export default function ProfileScreen() {
  const router = useRouter();

  return (
    <View style={styles.container}>
      <View style={styles.profileHeader}>
        <View style={styles.avatar}><Text style={styles.avatarText}>R</Text></View>
        <Text style={styles.userName}>Rovinson Brother</Text>
        <Text style={styles.userEmail}>user@loanapp.com</Text>
      </View>

      <TouchableOpacity 
        style={styles.logoutBtn} 
        onPress={() => router.replace('/login')}
      >
        <Text style={styles.logoutText}>Logout</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f9f9f9', padding: 20, paddingTop: 60 },
  profileHeader: { alignItems: 'center', marginBottom: 40 },
  avatar: { width: 80, height: 80, borderRadius: 40, backgroundColor: '#2196f3', justifyContent: 'center', alignItems: 'center' },
  avatarText: { color: 'white', fontSize: 30, fontWeight: 'bold' },
  userName: { fontSize: 22, fontWeight: 'bold', marginTop: 15 },
  userEmail: { color: '#666', marginTop: 5 },
  logoutBtn: { backgroundColor: '#ff5252', padding: 15, borderRadius: 10, alignItems: 'center' },
  logoutText: { color: 'white', fontWeight: 'bold', fontSize: 16 }
});