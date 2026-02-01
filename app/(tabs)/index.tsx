import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { FontAwesome } from '@expo/vector-icons';
import { useRouter } from 'expo-router'; // 1. Router import korlam

export default function LoanDashboard() {
  const router = useRouter(); // 2. Router define korlam

  return (
    <ScrollView style={styles.container}>
      {/* Header Section */}
      <View style={styles.header}>
        <View>
          <Text style={styles.welcome}>Welcome back,</Text>
          <Text style={styles.title}>Rovinson Brother</Text>
        </View>
        <TouchableOpacity onPress={() => router.push('/profile')}>
          <FontAwesome name="user-circle" size={40} color="#2196f3" />
        </TouchableOpacity>
      </View>

      {/* Stats Cards */}
      <View style={styles.statsContainer}>
        <View style={styles.card}>
          <FontAwesome name="money" size={24} color="#f57f17" />
          <Text style={styles.cardLabel}>Active Loan</Text>
          <Text style={styles.cardAmount}>৳ 50,000</Text>
        </View>
        <View style={[styles.card, {backgroundColor: '#e3f2fd'}]}>
          <FontAwesome name="calendar" size={24} color="#1976d2" />
          <Text style={styles.cardLabel}>Next Payment</Text>
          <Text style={[styles.cardAmount, {color: '#1976d2'}]}>৳ 2,500</Text>
        </View>
      </View>

      {/* Quick Actions */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Quick Actions</Text>
        
        {/* Apply Loan Button - Navigation added */}
        <TouchableOpacity 
          style={styles.actionButton} 
          onPress={() => router.push('/apply')} 
        >
          <View style={styles.iconCircle}>
            <FontAwesome name="send" size={18} color="white" />
          </View>
          <Text style={styles.buttonText}>Apply for New Loan</Text>
          <FontAwesome name="chevron-right" size={14} color="#fff" style={{marginLeft: 'auto'}} />
        </TouchableOpacity>
        
        {/* History Button */}
        <TouchableOpacity 
          style={[styles.actionButton, {backgroundColor: '#4caf50'}]}
          onPress={() => router.push('/explore')}
        >
          <View style={[styles.iconCircle, {backgroundColor: '#388e3c'}]}>
            <FontAwesome name="history" size={18} color="white" />
          </View>
          <Text style={styles.buttonText}>Transaction History</Text>
          <FontAwesome name="chevron-right" size={14} color="#fff" style={{marginLeft: 'auto'}} />
        </TouchableOpacity>
      </View>

      {/* Bottom Info Card */}
      <View style={styles.infoBox}>
        <FontAwesome name="info-circle" size={20} color="#666" />
        <Text style={styles.infoText}>Your credit score has improved by 5% this month!</Text>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fdfdfd' },
  header: { 
    padding: 25, 
    paddingTop: 60, 
    backgroundColor: '#fff', 
    flexDirection: 'row', 
    justifyContent: 'space-between', 
    alignItems: 'center',
    borderBottomWidth: 1,
    borderBottomColor: '#eee'
  },
  welcome: { fontSize: 14, color: '#888', textTransform: 'uppercase', letterSpacing: 1 },
  title: { fontSize: 22, fontWeight: 'bold', color: '#1a1a1a' },
  statsContainer: { flexDirection: 'row', padding: 15, justifyContent: 'space-between' },
  card: { 
    backgroundColor: '#fff9c4', 
    padding: 20, 
    borderRadius: 20, 
    width: '48%', 
    elevation: 4,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  cardLabel: { fontSize: 13, color: '#555', marginTop: 10 },
  cardAmount: { fontSize: 19, fontWeight: 'bold', marginTop: 5, color: '#f57f17' },
  section: { padding: 20 },
  sectionTitle: { fontSize: 18, fontWeight: 'bold', marginBottom: 20, color: '#333' },
  actionButton: { 
    backgroundColor: '#2196f3', 
    padding: 15, 
    borderRadius: 15, 
    flexDirection: 'row', 
    alignItems: 'center', 
    marginBottom: 15,
    elevation: 3
  },
  iconCircle: {
    width: 35,
    height: 35,
    borderRadius: 18,
    backgroundColor: 'rgba(255,255,255,0.2)',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 15
  },
  buttonText: { color: 'white', fontSize: 16, fontWeight: '600' },
  infoBox: {
    margin: 20,
    padding: 15,
    backgroundColor: '#f1f1f1',
    borderRadius: 12,
    flexDirection: 'row',
    alignItems: 'center'
  },
  infoText: { marginLeft: 10, color: '#666', fontSize: 13, flex: 1 }
});