import React, { useState, useCallback } from 'react';
import { View, Text, SafeAreaView, ScrollView, TouchableOpacity } from 'react-native';
import { Users, ShoppingBag, Clock, Plus, Calendar } from 'lucide-react-native';
import { useFocusEffect } from '@react-navigation/native';
import { getDashboardStats, getOrders, DashboardStats, LocalOrder } from '../services/localDatabase';

export default function DashboardScreen({ navigation }: any) {
  const [stats, setStats] = useState<DashboardStats>({ totalClients: 0, activeOrders: 0, revenue: 0 });
  const [recentOrders, setRecentOrders] = useState<LocalOrder[]>([]);

  const loadData = async () => {
    try {
      const dbStats = await getDashboardStats();
      setStats(dbStats);

      const dbOrders = await getOrders();
      setRecentOrders(dbOrders.slice(0, 3)); // Prendre les 3 premières récentes
    } catch (err) {
      console.error('Erreur lors du chargement du tableau de bord:', err);
    }
  };

  useFocusEffect(
    useCallback(() => {
      loadData();
    }, [])
  );

  return (
    <SafeAreaView className="flex-1 bg-white">
      <ScrollView contentContainerStyle={{ padding: 24 }}>
        <View className="flex-row justify-between items-center mb-8 mt-4">
          <View>
            <Text className="text-gray-500 text-sm">Ravi de vous revoir,</Text>
            <Text className="text-3xl font-bold text-gray-900">Atelier TailorPro</Text>
          </View>
          <View className="w-12 h-12 bg-primary/10 rounded-full items-center justify-center border border-primary/20">
            <Text className="text-lg font-bold text-primary">TP</Text>
          </View>
        </View>

        <View className="flex-row flex-wrap justify-between mb-8">
          <TouchableOpacity 
            onPress={() => navigation.navigate('Clients')}
            className="w-[48%] bg-gray-50 p-4 rounded-2xl mb-4 border border-gray-100"
          >
            <View className="w-10 h-10 bg-primary/10 rounded-full items-center justify-center mb-3">
              <Users color="#f97316" size={20} />
            </View>
            <Text className="text-2xl font-bold text-gray-900 mb-1">{stats.totalClients}</Text>
            <Text className="text-gray-500 text-sm">Total Clients</Text>
          </TouchableOpacity>

          <TouchableOpacity 
            onPress={() => navigation.navigate('Orders')}
            className="w-[48%] bg-gray-50 p-4 rounded-2xl mb-4 border border-gray-100"
          >
            <View className="w-10 h-10 bg-secondary/10 rounded-full items-center justify-center mb-3">
              <ShoppingBag color="#22c55e" size={20} />
            </View>
            <Text className="text-2xl font-bold text-gray-900 mb-1">{stats.activeOrders}</Text>
            <Text className="text-gray-500 text-sm">Commandes</Text>
          </TouchableOpacity>

          <View className="w-[48%] bg-gray-50 p-4 rounded-2xl border border-gray-100">
            <View className="w-10 h-10 bg-secondary/10 rounded-full items-center justify-center mb-3">
              <Clock color="#22c55e" size={20} />
            </View>
            <Text className="text-2xl font-bold text-gray-900 mb-1">0</Text>
            <Text className="text-gray-500 text-sm">Essayages</Text>
          </View>
          
          <View className="w-[48%] bg-primary/5 p-4 rounded-2xl border border-primary/20 justify-center items-center">
            <Text className="text-xl font-bold text-primary mb-1">{stats.revenue.toLocaleString('fr-FR')} FCFA</Text>
            <Text className="text-gray-500 text-sm">Revenus (Acomptes)</Text>
          </View>
        </View>

        <View className="flex-row justify-between items-center mb-4">
          <Text className="text-xl font-bold text-gray-900">Commandes Récentes</Text>
          <TouchableOpacity onPress={() => navigation.navigate('Orders')}>
            <Text className="text-secondary font-medium">Tout voir</Text>
          </TouchableOpacity>
        </View>

        {recentOrders.length === 0 ? (
          /* État vide */
          <View className="bg-gray-50 rounded-2xl p-6 items-center border border-gray-100 border-dashed">
            <Text className="text-gray-400 mb-4 text-center">Aucune commande récente. Commencez par en ajouter une nouvelle.</Text>
            <TouchableOpacity 
              onPress={() => navigation.navigate('AddOrder')}
              className="bg-primary py-3 px-6 rounded-full flex-row items-center gap-2 active:scale-95 transition-transform shadow-md shadow-primary/20"
            >
              <Plus color="white" size={20} />
              <Text className="text-white font-semibold">Nouvelle Commande</Text>
            </TouchableOpacity>
          </View>
        ) : (
          /* Liste des commandes */
          <View className="space-y-3">
            {recentOrders.map((order) => (
              <View key={order.id} className="bg-white p-4 rounded-2xl border border-gray-100 shadow-sm flex-row justify-between items-center">
                <View className="flex-row items-center">
                  <View className="w-10 h-10 bg-primary/10 rounded-full items-center justify-center mr-3">
                    <ShoppingBag color="#f97316" size={18} />
                  </View>
                  <View>
                    <Text className="font-bold text-gray-900">{order.client_name}</Text>
                    <Text className="text-gray-500 text-xs">{order.clothing_type}</Text>
                  </View>
                </View>
                <View className="items-end">
                  <Text className="font-bold text-secondary text-sm">{order.price.toLocaleString('fr-FR')} FCFA</Text>
                  <Text className="text-gray-400 text-xs">{order.delivery_date}</Text>
                </View>
              </View>
            ))}
          </View>
        )}
        
      </ScrollView>
    </SafeAreaView>
  );
}
