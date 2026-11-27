import React, { useState } from 'react';
import { SafeAreaView, StatusBar, StyleSheet } from 'react-native';
import SignUpScreen, { UserAccount } from './src/screens/SignUpScreen';
import LoginScreen from './src/screens/LoginScreen';

type ActiveScreen = 'signup' | 'login';

export default function App() {
  const [activeScreen, setActiveScreen] = useState<ActiveScreen>('signup');
  const [users, setUsers] = useState<UserAccount[]>([]);

  const handleRegisterSuccess = (newUser: UserAccount) => {
    setUsers(prevUsers => [...prevUsers, newUser]);
    setActiveScreen('login');
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="dark-content" />
      {activeScreen === 'signup' ? (
        <SignUpScreen
          onRegisterSuccess={handleRegisterSuccess}
          onSwitchToLogin={() => setActiveScreen('login')}
        />
      ) : (
        <LoginScreen
          users={users}
          onSwitchToSignUp={() => setActiveScreen('signup')}
        />
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },
});