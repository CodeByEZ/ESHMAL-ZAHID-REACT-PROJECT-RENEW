import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  Alert,
} from 'react-native';
import CustomInput from '../components/CustomInput';
import CustomButton from '../components/CustomButton';

export interface UserAccount {
  fullName: string;
  email: string;
  password: string;
  dob?: string;
  phone?: string;
}

interface SignUpScreenProps {
  onRegisterSuccess: (newUser: UserAccount) => void;
  onSwitchToLogin: () => void;
}

export default function SignUpScreen({
  onRegisterSuccess,
  onSwitchToLogin,
}: SignUpScreenProps) {
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [dob, setDob] = useState('');
  const [phone, setPhone] = useState('');
  const [password, setPassword] = useState('');

  const handleRegister = () => {
    const trimmedName = fullName.trim();
    const trimmedEmail = email.trim().toLowerCase();

    if (!trimmedName || !trimmedEmail || !password) {
      Alert.alert(
        'Missing Info',
        'Please fill in Full Name, Email, and Password.',
      );
      return;
    }

    const newUser: UserAccount = {
      fullName: trimmedName,
      email: trimmedEmail,
      password,
      dob: dob.trim(),
      phone: phone.trim(),
    };

    onRegisterSuccess(newUser);
    setFullName('');
    setEmail('');
    setDob('');
    setPhone('');
    setPassword('');
  };

  return (
    <ScrollView
      contentContainerStyle={styles.scrollContent}
      keyboardShouldPersistTaps="handled"
      showsVerticalScrollIndicator={false}>
      <TouchableOpacity onPress={onSwitchToLogin} style={styles.backBtn}>
        <Text style={styles.backArrow}>←</Text>
      </TouchableOpacity>

      <Text style={styles.title}>Sign up</Text>
      <Text style={styles.subtitle}>Create an account to continue!</Text>

      <CustomInput
        label="Full Name"
        value={fullName}
        onChangeText={setFullName}
        placeholder="Lois Becket"
      />

      <CustomInput
        label="Email"
        value={email}
        onChangeText={setEmail}
        placeholder="Loisbecket@gmail.com"
        keyboardType="email-address"
      />

      <CustomInput
        label="Birth of date"
        value={dob}
        onChangeText={setDob}
        placeholder="18/03/2024"
        rightIconText="📅"
        onRightIconPress={() =>
          Alert.alert(
            'Birth of Date',
            'Enter date in DD/MM/YYYY format (e.g. 18/03/2024).',
          )
        }
      />

      <View style={styles.fieldGroup}>
        <Text style={styles.label}>Phone Number</Text>
        <View style={styles.phoneRow}>
          <TouchableOpacity
            style={styles.countryBox}
            onPress={() => Alert.alert('Country Code', 'Default code selected')}>
            <Text style={styles.flagText}>🇬🇧</Text>
            <Text style={styles.chevron}>⌄</Text>
          </TouchableOpacity>
          <View style={styles.phoneInputBox}>
            <TextInput
              style={styles.phoneInput}
              value={phone}
              onChangeText={setPhone}
              placeholder="(454) 726-0592"
              placeholderTextColor="#9CA3AF"
              keyboardType="phone-pad"
            />
          </View>
        </View>
      </View>

      <CustomInput
        label="Set Password"
        value={password}
        onChangeText={setPassword}
        placeholder="••••••••"
        secureTextEntry
      />

      <CustomButton
        title="Register"
        onPress={handleRegister}
        style={styles.registerBtn}
      />

      <View style={styles.footerRow}>
        <Text style={styles.footerText}>Already have an account? </Text>
        <TouchableOpacity onPress={onSwitchToLogin}>
          <Text style={styles.footerLink}>Login</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  scrollContent: {
    flexGrow: 1,
    paddingHorizontal: 22,
    paddingTop: 12,
    paddingBottom: 28,
    backgroundColor: '#FFFFFF',
  },
  backBtn: {
    alignSelf: 'flex-start',
    paddingVertical: 6,
    paddingRight: 10,
    marginBottom: 14,
  },
  backArrow: {
    fontSize: 22,
    color: '#111827',
  },
  title: {
    fontSize: 30,
    fontWeight: '700',
    color: '#111827',
    marginBottom: 6,
  },
  subtitle: {
    fontSize: 14,
    color: '#6B7280',
    marginBottom: 24,
  },
  fieldGroup: {
    marginBottom: 14,
  },
  label: {
    fontSize: 13,
    fontWeight: '500',
    color: '#6B7280',
    marginBottom: 6,
  },
  phoneRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  countryBox: {
    flexDirection: 'row',
    alignItems: 'center',
    height: 48,
    paddingHorizontal: 10,
    borderWidth: 1,
    borderColor: '#E5E7EB',
    borderRadius: 10,
    marginRight: 8,
    backgroundColor: '#FFFFFF',
  },
  flagText: {
    fontSize: 16,
    marginRight: 4,
  },
  chevron: {
    fontSize: 14,
    color: '#6B7280',
  },
  phoneInputBox: {
    flex: 1,
    height: 48,
    borderWidth: 1,
    borderColor: '#E5E7EB',
    borderRadius: 10,
    paddingHorizontal: 12,
    justifyContent: 'center',
    backgroundColor: '#FFFFFF',
  },
  phoneInput: {
    fontSize: 15,
    color: '#111827',
    paddingVertical: 0,
  },
  registerBtn: {
    marginTop: 12,
  },
  footerRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginTop: 22,
  },
  footerText: {
    fontSize: 13,
    color: '#6B7280',
  },
  footerLink: {
    fontSize: 13,
    fontWeight: '600',
    color: '#2563EB',
  },
});