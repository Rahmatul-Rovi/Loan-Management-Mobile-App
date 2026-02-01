import React, { useState } from 'react';
import { View, Text, TextInput, StyleSheet, TouchableOpacity, Alert, ScrollView } from 'react-native';
import { useRouter } from 'expo-router';
import { FontAwesome } from '@expo/vector-icons';

export default function ApplyLoan() {
  const [amount, setAmount] = useState('');
  const [purpose, setPurpose] = useState('');
  const [duration, setDuration] = useState('');
  const router = useRouter();

  const handleApply = () => {
    if (!amount || !purpose || !duration) {
      Alert.alert("Error", "Please fill all the fields!");
      return;
    }
    Alert.alert(
      "Confirm Submission",
      `Apply for ৳${amount} for ${duration} months?`,
      [
        { text: "Cancel", style: "cancel" },
        { 
          text: "Submit", 
          onPress: () => {
            console.log("Submitted:", { amount, purpose, duration });
            Alert.alert("Success", "Application Submitted!");
            router.back(); // Application sesh hole dashboard-e niye jabe
          } 
        }
      ]
    );
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      {/* Back Button & Title */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()} style={styles.backBtn}>
          <FontAwesome name="arrow-left" size={20} color="#333" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>New Loan Request</Text>
      </View>

      <View style={styles.form}>
        <Text style={styles.label}>Loan Amount (৳)</Text>
        <View style={styles.inputWrapper}>
          <FontAwesome name="money" size={20} color="#999" style={styles.icon} />
          <TextInput 
            style={styles.input} 
            placeholder="e.g. 50000" 
            keyboardType="numeric"
            value={amount}
            onChangeText={setAmount}
          />
        </View>

        <Text style={styles.label}>Duration (Months)</Text>
        <View style={styles.inputWrapper}>
          <FontAwesome name="clock-o" size={20} color="#999" style={styles.icon} />
          <TextInput 
            style={styles.input} 
            placeholder="e.g. 12" 
            keyboardType="numeric"
            value={duration}
            onChangeText={setDuration}
          />
        </View>
        
        <Text style={styles.label}>Purpose of Loan</Text>
        <View style={styles.inputWrapper}>
          <FontAwesome name="pencil" size={20} color="#999" style={styles.icon} />
          <TextInput 
            style={styles.input} 
            placeholder="Personal / Business / Education" 
            value={purpose}
            onChangeText={setPurpose}
          />
        </View>

        <TouchableOpacity style={styles.submitBtn} onPress={handleApply}>
          <Text style={styles.btnText}>Submit Application</Text>
        </TouchableOpacity>

        <Text style={styles.notice}>
          * Approval may take up to 24-48 hours after verification.
        </Text>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flexGrow: 1, backgroundColor: '#fff', padding: 20 },
  header: { flexDirection: 'row', alignItems: 'center', marginTop: 40, marginBottom: 30 },
  backBtn: { padding: 10, backgroundColor: '#f5f5f5', borderRadius: 10 },
  headerTitle: { fontSize: 22, fontWeight: 'bold', marginLeft: 15, color: '#333' },
  form: { flex: 1 },
  label: { fontSize: 15, fontWeight: '600', marginBottom: 8, color: '#555' },
  inputWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#eee',
    borderRadius: 12,
    backgroundColor: '#fafafa',
    marginBottom: 20,
    paddingHorizontal: 15,
  },
  icon: { marginRight: 10 },
  input: { flex: 1, paddingVertical: 15, fontSize: 16, color: '#333' },
  submitBtn: { 
    backgroundColor: '#2196f3', 
    padding: 18, 
    borderRadius: 12, 
    alignItems: 'center', 
    marginTop: 10,
    elevation: 3 
  },
  btnText: { color: 'white', fontWeight: 'bold', fontSize: 18 },
  notice: { marginTop: 20, color: '#999', fontSize: 12, textAlign: 'center', fontStyle: 'italic' }
});