import "./global.css";
import React, { useEffect } from 'react';
import { StatusBar } from 'expo-status-bar';
import { NavigationContainer } from '@react-navigation/native';
import RootNavigator from './src/navigation/RootNavigator';
import { initializeDatabase } from './src/services/localDatabase';

export default function App() {
  useEffect(() => {
    initializeDatabase().catch(err => {
      console.error("Erreur lors de l'initialisation de la base locale : ", err);
    });
  }, []);

  return (
    <NavigationContainer>
      <StatusBar style="dark" />
      <RootNavigator />
    </NavigationContainer>
  );
}
