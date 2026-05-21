import React, { useState, useEffect } from 'react';
import { View, Text, SafeAreaView, TextInput, TouchableOpacity, ScrollView, KeyboardAvoidingView, Platform } from 'react-native';
import { ArrowLeft, User, ShoppingBag, DollarSign, Calendar, Info } from 'lucide-react-native';
import { getCustomers, addOrder, LocalCustomer } from '../services/localDatabase';

export default function AddOrderScreen({ navigation }: any) {
  const [clients, setClients] = useState<LocalCustomer[]>([]);
  const [selectedClientId, setSelectedClientId] = useState<number | null>(null);
  const [clothingType, setClothingType] = useState('');
  const [price, setPrice] = useState('');
  const [advancePaid, setAdvancePaid] = useState('');
  const [deliveryDate, setDeliveryDate] = useState('');
  const [notes, setNotes] = useState('');

  useEffect(() => {
    const fetchClients = async () => {
      try {
        const data = await getCustomers();
        setClients(data);
        if (data.length > 0) {
          setSelectedClientId(data[0].id || null);
        }
      } catch (err) {
        console.error('Erreur lors du chargement des clients:', err);
      }
    };
    fetchClients();
  }, []);

  const handleSave = async () => {
    if (!selectedClientId) {
      alert('Veuillez sélectionner un client.');
      return;
    }
    if (clothingType.trim() === '') {
      alert('Veuillez entrer le type de vêtement.');
      return;
    }
    if (price.trim() === '') {
      alert('Veuillez entrer le prix.');
      return;
    }

    try {
      await addOrder({
        customer_id: selectedClientId,
        clothing_type: clothingType,
        price: parseFloat(price) || 0,
        advance_paid: parseFloat(advancePaid) || 0,
        delivery_date: deliveryDate || new Date().toLocaleDateString('fr-FR'),
        status: 'En Cours',
        notes: notes
      });
      navigation.goBack();
    } catch (err) {
      console.error('Erreur lors de l\'enregistrement de la commande:', err);
    }
  };

  return (
    <SafeAreaView className="flex-1 bg-white">
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        className="flex-1"
      >
        <View className="px-6 py-4 border-b border-gray-100 flex-row items-center">
          <TouchableOpacity onPress={() => navigation.goBack()} className="mr-4">
            <ArrowLeft color="#f97316" size={24} />
          </TouchableOpacity>
          <Text className="text-xl font-bold text-gray-900">Nouvelle Commande</Text>
        </View>

        <ScrollView contentContainerStyle={{ padding: 24 }}>
          {clients.length === 0 ? (
            <View className="items-center py-12">
              <Text className="text-gray-500 text-center mb-6">
                Vous devez d'abord ajouter un client pour pouvoir créer une commande.
              </Text>
              <TouchableOpacity
                onPress={() => {
                  navigation.goBack();
                  navigation.navigate('Clients');
                }}
                className="bg-primary py-3 px-6 rounded-full"
              >
                <Text className="text-white font-semibold">Ajouter un Client</Text>
              </TouchableOpacity>
            </View>
          ) : (
            <View className="space-y-6">
              
              {/* Sélection du Client */}
              <View>
                <Text className="text-sm font-semibold text-gray-500 mb-2">Client</Text>
                <View className="flex-row flex-wrap gap-2">
                  {clients.map((c) => (
                    <TouchableOpacity
                      key={c.id}
                      onPress={() => setSelectedClientId(c.id || null)}
                      className={`px-4 py-2 rounded-full border ${selectedClientId === c.id ? 'bg-primary border-primary' : 'bg-gray-50 border-gray-200'}`}
                    >
                      <Text className={`font-semibold ${selectedClientId === c.id ? 'text-white' : 'text-gray-600'}`}>
                        {c.name}
                      </Text>
                    </TouchableOpacity>
                  ))}
                </View>
              </View>

              {/* Type de vêtement */}
              <View>
                <Text className="text-sm font-semibold text-gray-500 mb-2">Type de Vêtement</Text>
                <View className="bg-gray-50 flex-row items-center px-4 rounded-2xl border border-gray-100 focus-within:border-secondary">
                  <ShoppingBag color="#f97316" size={20} />
                  <TextInput
                    className="flex-1 p-4 font-medium text-black"
                    placeholder="Ex: Costume 3 Pièces, Robe longue"
                    placeholderTextColor="#9ca3af"
                    value={clothingType}
                    onChangeText={setClothingType}
                  />
                </View>
              </View>

              {/* Prix */}
              <View>
                <Text className="text-sm font-semibold text-gray-500 mb-2">Prix (FCFA)</Text>
                <View className="bg-gray-50 flex-row items-center px-4 rounded-2xl border border-gray-100 focus-within:border-secondary">
                  <DollarSign color="#f97316" size={20} />
                  <TextInput
                    className="flex-1 p-4 font-medium text-black"
                    placeholder="Ex: 150000"
                    placeholderTextColor="#9ca3af"
                    keyboardType="numeric"
                    value={price}
                    onChangeText={setPrice}
                  />
                </View>
              </View>

              {/* Acompte payé */}
              <View>
                <Text className="text-sm font-semibold text-gray-500 mb-2">Acompte Payé (FCFA)</Text>
                <View className="bg-gray-50 flex-row items-center px-4 rounded-2xl border border-gray-100 focus-within:border-secondary">
                  <DollarSign color="#f97316" size={20} />
                  <TextInput
                    className="flex-1 p-4 font-medium text-black"
                    placeholder="Ex: 50000"
                    placeholderTextColor="#9ca3af"
                    keyboardType="numeric"
                    value={advancePaid}
                    onChangeText={setAdvancePaid}
                  />
                </View>
              </View>

              {/* Date de livraison */}
              <View>
                <Text className="text-sm font-semibold text-gray-500 mb-2">Date de Livraison</Text>
                <View className="bg-gray-50 flex-row items-center px-4 rounded-2xl border border-gray-100 focus-within:border-secondary">
                  <Calendar color="#f97316" size={20} />
                  <TextInput
                    className="flex-1 p-4 font-medium text-black"
                    placeholder="Ex: 24 Oct 2026"
                    placeholderTextColor="#9ca3af"
                    value={deliveryDate}
                    onChangeText={setDeliveryDate}
                  />
                </View>
              </View>

              {/* Notes */}
              <View>
                <Text className="text-sm font-semibold text-gray-500 mb-2">Notes / Mesures Particulières</Text>
                <View className="bg-gray-50 flex-row px-4 rounded-2xl border border-gray-100 items-start focus-within:border-secondary">
                  <Info color="#f97316" size={20} className="mt-4" />
                  <TextInput
                    className="flex-1 p-4 font-medium text-black h-28"
                    placeholder="Indications de coupe ou de style..."
                    placeholderTextColor="#9ca3af"
                    multiline
                    numberOfLines={4}
                    value={notes}
                    onChangeText={setNotes}
                  />
                </View>
              </View>

              <TouchableOpacity
                onPress={handleSave}
                className="bg-primary py-4 rounded-full items-center mt-6 active:scale-95 transition-transform shadow-md shadow-primary/20"
              >
                <Text className="text-white font-semibold text-lg">Enregistrer la Commande</Text>
              </TouchableOpacity>

            </View>
          )}
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}
