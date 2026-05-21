import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, SafeAreaView, KeyboardAvoidingView, Platform, ScrollView } from 'react-native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from '../navigation/RootNavigator';
import { Mail, Lock, User, Scissors } from 'lucide-react-native';

type Props = {
  navigation: NativeStackNavigationProp<RootStackParamList, 'Auth'>;
};

export default function RegisterScreen({ navigation }: Props) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleRegister = () => {
    console.log('Register', name, email, password);
  };

  return (
    <SafeAreaView className="flex-1 bg-white">
      <KeyboardAvoidingView 
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        className="flex-1"
      >
        <ScrollView contentContainerStyle={{ flexGrow: 1, paddingHorizontal: 32, justifyContent: 'center' }}>
          
          <View className="items-center mb-12 mt-10">
            <View className="w-20 h-20 bg-primary rounded-3xl items-center justify-center mb-6 shadow-xl">
              <Scissors color="white" size={40} />
            </View>
            <Text className="text-3xl font-bold text-gray-900 mb-2">Créer un compte</Text>
            <Text className="text-gray-500 text-center">Rejoignez TailorPro pour structurer votre activité.</Text>
          </View>

          <View className="space-y-4 mb-8">
            <View className="bg-gray-50 flex-row items-center px-4 rounded-2xl border border-gray-100 focus-within:border-secondary">
              <User color="#f97316" size={20} />
              <TextInput
                className="flex-1 p-4 font-medium text-black"
                placeholder="Nom complet / Nom d'atelier"
                placeholderTextColor="#9ca3af"
                value={name}
                onChangeText={setName}
              />
            </View>

            <View className="bg-gray-50 flex-row items-center px-4 rounded-2xl border border-gray-100 focus-within:border-secondary">
              <Mail color="#f97316" size={20} />
              <TextInput
                className="flex-1 p-4 font-medium text-black"
                placeholder="Adresse e-mail"
                placeholderTextColor="#9ca3af"
                keyboardType="email-address"
                autoCapitalize="none"
                value={email}
                onChangeText={setEmail}
              />
            </View>
            
            <View className="bg-gray-50 flex-row items-center px-4 rounded-2xl border border-gray-100 focus-within:border-secondary">
              <Lock color="#f97316" size={20} />
              <TextInput
                className="flex-1 p-4 font-medium text-black"
                placeholder="Mot de passe"
                placeholderTextColor="#9ca3af"
                secureTextEntry
                value={password}
                onChangeText={setPassword}
              />
            </View>
          </View>

          <TouchableOpacity 
            onPress={handleRegister}
            className="bg-primary w-full py-4 rounded-full items-center active:scale-95 transition-transform shadow-lg shadow-primary/20"
          >
            <Text className="text-white font-semibold text-lg">S'inscrire</Text>
          </TouchableOpacity>

          <View className="flex-row justify-center mt-8 mb-10">
            <Text className="text-gray-500">Vous avez déjà un compte ? </Text>
            <TouchableOpacity onPress={() => navigation.navigate('Login')}>
              <Text className="text-secondary font-bold">Se connecter</Text>
            </TouchableOpacity>
          </View>
          
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}
