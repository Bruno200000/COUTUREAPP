import React, { useState, useCallback } from 'react';
import { View, Text, SafeAreaView, FlatList, TouchableOpacity } from 'react-native';
import { Plus, Ruler, ChevronRight } from 'lucide-react-native';
import { useFocusEffect } from '@react-navigation/native';
import { getTemplates, LocalTemplate } from '../services/localDatabase';

export default function MeasurementsScreen({ navigation }: any) {
  const [templates, setTemplates] = useState<LocalTemplate[]>([]);

  const fetchTemplates = async () => {
    try {
      const data = await getTemplates();
      setTemplates(data);
    } catch (err) {
      console.error('Erreur lors du chargement des modèles:', err);
    }
  };

  useFocusEffect(
    useCallback(() => {
      fetchTemplates();
    }, [])
  );

  return (
    <SafeAreaView className="flex-1 bg-white">
      <View className="px-6 pt-4 pb-4 border-b border-gray-100">
        <View className="flex-row justify-between items-center mt-4">
          <Text className="text-3xl font-bold text-gray-900">Modèles</Text>
          <TouchableOpacity 
            onPress={() => navigation.navigate('CreateTemplate')}
            className="w-10 h-10 bg-primary rounded-full items-center justify-center active:scale-95 transition-transform shadow-md shadow-primary/20"
          >
            <Plus color="white" size={24} />
          </TouchableOpacity>
        </View>
        <Text className="text-gray-500 mt-2">Gérez vos modèles de mesures</Text>
      </View>

      <FlatList
        data={templates}
        keyExtractor={(item) => item.id?.toString() || ''}
        contentContainerStyle={{ padding: 24, paddingBottom: 100 }}
        renderItem={({ item }) => (
          <TouchableOpacity className="flex-row items-center bg-gray-50 p-5 rounded-2xl mb-4 border border-gray-100 active:scale-95 transition-transform">
            <View className="w-12 h-12 bg-white rounded-full items-center justify-center border border-primary/20 mr-4 shadow-sm">
              <Ruler color="#f97316" size={20} />
            </View>
            <View className="flex-1">
              <Text className="text-lg font-bold text-gray-900 mb-1">{item.name}</Text>
              <Text className="text-gray-500">{item.fields.length} champs de mesure</Text>
            </View>
            <ChevronRight color="#22c55e" size={20} />
          </TouchableOpacity>
        )}
      />
    </SafeAreaView>
  );
}
