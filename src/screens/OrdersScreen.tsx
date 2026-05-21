import React, { useState, useCallback } from 'react';
import { View, Text, SafeAreaView, FlatList, TouchableOpacity } from 'react-native';
import { Plus, ShoppingBag, Calendar } from 'lucide-react-native';
import { useFocusEffect } from '@react-navigation/native';
import { getOrders, LocalOrder } from '../services/localDatabase';

export default function OrdersScreen({ navigation }: any) {
  const [orders, setOrders] = useState<LocalOrder[]>([]);
  const [filter, setFilter] = useState<'Tout' | 'En Cours' | 'Terminé'>('Tout');

  const fetchOrders = async () => {
    try {
      const data = await getOrders();
      setOrders(data);
    } catch (err) {
      console.error('Erreur lors du chargement des commandes:', err);
    }
  };

  useFocusEffect(
    useCallback(() => {
      fetchOrders();
    }, [])
  );

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'En Cours': return 'bg-blue-100 text-blue-700';
      case 'En Attente': return 'bg-yellow-100 text-yellow-700';
      case 'Terminé': return 'bg-green-100 text-green-700';
      default: return 'bg-gray-100 text-gray-700';
    }
  };

  const filteredOrders = orders.filter(o => {
    if (filter === 'Tout') return true;
    return o.status === filter;
  });

  return (
    <SafeAreaView className="flex-1 bg-white">
      <View className="px-6 pt-4 pb-4 border-b border-gray-100">
        <View className="flex-row justify-between items-center mt-4">
          <Text className="text-3xl font-bold text-gray-900">Commandes</Text>
          <TouchableOpacity 
            onPress={() => navigation.navigate('AddOrder')}
            className="w-10 h-10 bg-primary rounded-full items-center justify-center active:scale-95 transition-transform shadow-md shadow-primary/20"
          >
            <Plus color="white" size={24} />
          </TouchableOpacity>
        </View>
        
        <View className="flex-row gap-2 mt-4">
          {(['Tout', 'En Cours', 'Terminé'] as const).map(f => (
            <TouchableOpacity 
              key={f}
              onPress={() => setFilter(f)}
              className={`px-4 py-2 rounded-full ${filter === f ? 'bg-primary' : 'bg-gray-50 border border-gray-200'}`}
            >
              <Text className={`${filter === f ? 'text-white' : 'text-gray-600'} font-medium`}>{f}</Text>
            </TouchableOpacity>
          ))}
        </View>
      </View>

      <FlatList
        data={filteredOrders}
        keyExtractor={(item) => item.id?.toString() || ''}
        contentContainerStyle={{ padding: 24, paddingBottom: 100 }}
        renderItem={({ item }) => (
          <TouchableOpacity className="bg-white p-5 rounded-2xl mb-4 border border-gray-100 shadow-sm active:scale-95 transition-transform">
            <View className="flex-row justify-between items-start mb-3">
              <View className="flex-row items-center">
                <View className="w-10 h-10 bg-primary/10 rounded-full items-center justify-center mr-3">
                  <ShoppingBag color="#f97316" size={18} />
                </View>
                <View>
                  <Text className="font-bold text-gray-900 text-lg">{item.client_name}</Text>
                  <Text className="text-gray-500">{item.clothing_type}</Text>
                </View>
              </View>
              <Text className="font-bold text-secondary text-lg">{item.price.toLocaleString('fr-FR')} FCFA</Text>
            </View>
            
            <View className="flex-row justify-between items-center pt-3 border-t border-gray-50">
              <View className="flex-row items-center">
                <Calendar color="#9ca3af" size={14} className="mr-1" />
                <Text className="text-gray-500 text-sm">Livraison : {item.delivery_date}</Text>
              </View>
              <View className={`px-3 py-1 rounded-full ${getStatusColor(item.status).split(' ')[0]}`}>
                <Text className={`text-xs font-bold ${getStatusColor(item.status).split(' ')[1]}`}>
                  {item.status}
                </Text>
              </View>
            </View>
          </TouchableOpacity>
        )}
      />
    </SafeAreaView>
  );
}
