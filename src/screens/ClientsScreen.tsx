import React, { useState, useCallback } from 'react';
import { View, Text, SafeAreaView, FlatList, TouchableOpacity, TextInput } from 'react-native';
import { Search, Plus, User } from 'lucide-react-native';
import { useFocusEffect } from '@react-navigation/native';
import { getCustomers, LocalCustomer } from '../services/localDatabase';

export default function ClientsScreen({ navigation }: any) {
  const [clients, setClients] = useState<LocalCustomer[]>([]);
  const [search, setSearch] = useState('');

  const fetchClients = async () => {
    try {
      const data = await getCustomers();
      setClients(data);
    } catch (err) {
      console.error('Erreur lors du chargement des clients:', err);
    }
  };

  useFocusEffect(
    useCallback(() => {
      fetchClients();
    }, [])
  );

  const filteredClients = clients.filter(c => 
    c.name.toLowerCase().includes(search.toLowerCase()) ||
    c.phone.includes(search)
  );

  return (
    <SafeAreaView className="flex-1 bg-white">
      <View className="px-6 pt-4 pb-2 border-b border-gray-100">
        <View className="flex-row justify-between items-center mb-6 mt-4">
          <Text className="text-3xl font-bold text-gray-900">Clients</Text>
          <TouchableOpacity 
            onPress={() => navigation.navigate('AddClient')}
            className="w-10 h-10 bg-primary rounded-full items-center justify-center active:scale-95 transition-transform shadow-md shadow-primary/20"
          >
            <Plus color="white" size={24} />
          </TouchableOpacity>
        </View>

        <View className="bg-gray-50 flex-row items-center px-4 py-3 rounded-2xl border border-gray-100 mb-4 focus-within:border-secondary">
          <Search color="#f97316" size={20} />
          <TextInput
            className="flex-1 ml-3 font-medium text-black"
            placeholder="Rechercher un client..."
            placeholderTextColor="#9ca3af"
            value={search}
            onChangeText={setSearch}
          />
        </View>
      </View>

      <FlatList
        data={filteredClients}
        keyExtractor={(item) => item.id?.toString() || ''}
        contentContainerStyle={{ padding: 24, paddingBottom: 100 }}
        renderItem={({ item }) => (
          <TouchableOpacity className="flex-row items-center bg-gray-50 p-4 rounded-2xl mb-3 border border-gray-100 active:scale-95 transition-transform">
            <View className="w-12 h-12 bg-white rounded-full items-center justify-center border border-primary/20 mr-4 shadow-sm">
              <User color="#f97316" size={20} />
            </View>
            <View className="flex-1">
              <Text className="text-lg font-bold text-gray-900">{item.name}</Text>
              <Text className="text-gray-500">{item.phone}</Text>
            </View>
          </TouchableOpacity>
        )}
      />
    </SafeAreaView>
  );
}
