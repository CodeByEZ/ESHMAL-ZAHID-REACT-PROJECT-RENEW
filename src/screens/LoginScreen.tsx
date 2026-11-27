import React, { useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  Alert,
} from 'react-native';
import CustomInput from '../components/CustomInput';
import CustomButton from '../components/CustomButton';
import { UserAccount } from './SignUpScreen';

interface LoginScreenProps {
  users: UserAccount[];
  onSwitchToSignUp: () => void;
}

export default function LoginScreen({
  users,
  onSwitchToSignUp,
}: LoginScreenProps) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleLogin = () => {
    const cleanEmail = email.trim().toLowerCase();

    const matchedUser = users.find(
      u => u.email.toLowerCase() === cleanEmail && u.password === password,
    );

    if (matchedUser) {
      Alert.alert('Success', 'User login successfully');
    } else {
      Alert.alert('Login Failed', 'User not found');
    }
  };

  return (
    <ScrollView
      contentContainerStyle={styles.scrollContent}
      keyboardShouldPersistTaps="handled"
      showsVerticalScrollIndicator={false}>
      <View style={styles.brandRow}>
        <View style={styles.brandBadge}>
          <Text style={styles.brandShield}>🛡️</Text>
        </View>
        <Text style={styles.brandName}>Logoipsum</Text>
      </View>

      <Text style={styles.title}>{'Sign in to your\nAccount'}</Text>
      <Text style={styles.subtitle}>
        Enter your email and password to log in
      </Text>

      <CustomInput
        label="Email"
        value={email}
        onChangeText={setEmail}
        placeholder="Loisbecket@gmail.com"
        keyboardType="email-address"
      />

      <CustomInput
        label="Password"
        value={password}
        onChangeText={setPassword}
        placeholder="••••••••"
        secureTextEntry
      />

      <TouchableOpacity
        onPress={() =>
          Alert.alert(
            'Forgot Password',
            'Password reset instructions have been sent.',
          )
        }
        style={styles.forgotBtn}>
        <Text style={styles.forgotText}>Forgot Password ?</Text>
      </TouchableOpacity>

      <CustomButton
        title="Log In"
        onPress={handleLogin}
        style={styles.loginBtn}
      />

      <Text style={styles.orText}>Or</Text>

      <CustomButton
        title="Continue with Google"
        variant="outline"
        leftBadge="G"
        leftBadgeColor="#EA4335"
        onPress={() =>
          Alert.alert('Google Sign-In', 'Continue with Google pressed.')
        }
        style={styles.socialBtn}
      />

      <CustomButton
        title="Continue with Facebook"
        variant="outline"
        leftBadge="f"
        leftBadgeColor="#1877F2"
        onPress={() =>
          Alert.alert('Facebook Sign-In', 'Continue with Facebook pressed.')
        }
        style={styles.socialBtn}
      />

      <View style={styles.footerRow}>
        <Text style={styles.footerText}>Don't have an account? </Text>
        <TouchableOpacity onPress={onSwitchToSignUp}>
          <Text style={styles.footerLink}>Sign Up</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  scrollContent: {
    flexGrow: 1,
    paddingHorizontal: 22,
    paddingTop: 20,
    paddingBottom: 28,
    backgroundColor: '#FFFFFF',
  },
  brandRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 24,
  },
  brandBadge: {
    marginRight: 6,
  },
  brandShield: {
    fontSize: 18,
  },
  brandName: {
    fontSize: 16,
    fontWeight: '700',
    color: '#1E3A8A',
  },
  title: {
    fontSize: 30,
    fontWeight: '700',
    color: '#111827',
    lineHeight: 36,
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 14,
    color: '#6B7280',
    marginBottom: 24,
  },
  forgotBtn: {
    alignSelf: 'flex-end',
    marginBottom: 18,
  },
  forgotText: {
    fontSize: 13,
    fontWeight: '600',
    color: '#2563EB',
  },
  loginBtn: {
    marginBottom: 14,
  },
  orText: {
    textAlign: 'center',
    fontSize: 13,
    color: '#6B7280',
    marginBottom: 14,
  },
  socialBtn: {
    marginBottom: 12,
  },
  footerRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginTop: 14,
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