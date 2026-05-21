import React from 'react';
import { View, Text, SafeAreaView, TextInput, TouchableOpacity, ScrollView, KeyboardAvoidingView, Platform } from 'react-native';
import { useForm, Controller } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { ArrowLeft, User, Phone, MapPin, Info } from 'lucide-react-native';
import { addCustomer } from '../services/localDatabase';

const clientSchema = z.object({
  name: z.string().min(2, 'Le nom doit comporter au moins 2 caractères'),
  phone: z.string().min(8, 'Le numéro doit comporter au moins 8 caractères'),
  address: z.string().optional(),
  gender: z.enum(['Homme', 'Femme', 'Autre']),
  notes: z.string().optional(),
});

type ClientFormValues = z.infer<typeof clientSchema>;

export default function AddClientScreen({ navigation }: any) {
  const { control, handleSubmit, formState: { errors } } = useForm<ClientFormValues>({
    resolver: zodResolver(clientSchema),
    defaultValues: {
      name: '',
      phone: '',
      address: '',
      gender: 'Homme',
      notes: '',
    }
  });

  const onSubmit = async (data: ClientFormValues) => {
    try {
      await addCustomer({
        name: data.name,
        phone: data.phone,
        address: data.address,
        gender: data.gender,
        notes: data.notes
      });
      navigation.goBack();
    } catch (err) {
      console.error("Erreur lors de la création du client:", err);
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
          <Text className="text-xl font-bold text-gray-900">Nouveau Client</Text>
        </View>

        <ScrollView contentContainerStyle={{ padding: 24 }}>
          <View className="space-y-6">
            
            {/* Nom complet */}
            <View>
              <Text className="text-sm font-semibold text-gray-500 mb-2">Nom Complet</Text>
              <Controller
                control={control}
                name="name"
                render={({ field: { onChange, value } }) => (
                  <View className="bg-gray-50 flex-row items-center px-4 rounded-2xl border border-gray-100 focus-within:border-secondary">
                    <User color="#f97316" size={20} />
                    <TextInput
                      className="flex-1 p-4 font-medium text-black"
                      placeholder="Ex: Jean Dupont"
                      placeholderTextColor="#9ca3af"
                      value={value}
                      onChangeText={onChange}
                    />
                  </View>
                )}
              />
              {errors.name && <Text className="text-red-500 text-xs mt-1 ml-2">{errors.name.message}</Text>}
            </View>

            {/* Téléphone / WhatsApp */}
            <View>
              <Text className="text-sm font-semibold text-gray-500 mb-2">Numéro WhatsApp / Téléphone</Text>
              <Controller
                control={control}
                name="phone"
                render={({ field: { onChange, value } }) => (
                  <View className="bg-gray-50 flex-row items-center px-4 rounded-2xl border border-gray-100 focus-within:border-secondary">
                    <Phone color="#f97316" size={20} />
                    <TextInput
                      className="flex-1 p-4 font-medium text-black"
                      placeholder="Ex: +33 6 12 34 56 78"
                      placeholderTextColor="#9ca3af"
                      keyboardType="phone-pad"
                      value={value}
                      onChangeText={onChange}
                    />
                  </View>
                )}
              />
              {errors.phone && <Text className="text-red-500 text-xs mt-1 ml-2">{errors.phone.message}</Text>}
            </View>

            {/* Adresse */}
            <View>
              <Text className="text-sm font-semibold text-gray-500 mb-2">Adresse</Text>
              <Controller
                control={control}
                name="address"
                render={({ field: { onChange, value } }) => (
                  <View className="bg-gray-50 flex-row items-center px-4 rounded-2xl border border-gray-100 focus-within:border-secondary">
                    <MapPin color="#f97316" size={20} />
                    <TextInput
                      className="flex-1 p-4 font-medium text-black"
                      placeholder="Ex: 12 Rue de Paris"
                      placeholderTextColor="#9ca3af"
                      value={value}
                      onChangeText={onChange}
                    />
                  </View>
                )}
              />
            </View>

            {/* Genre */}
            <View>
              <Text className="text-sm font-semibold text-gray-500 mb-2">Genre</Text>
              <Controller
                control={control}
                name="gender"
                render={({ field: { onChange, value } }) => (
                  <View className="flex-row gap-3">
                    {['Homme', 'Femme', 'Autre'].map((g) => (
                      <TouchableOpacity
                        key={g}
                        onPress={() => onChange(g as any)}
                        className={`flex-1 py-3 rounded-xl items-center border ${value === g ? 'bg-primary border-primary' : 'bg-white border-gray-200'}`}
                      >
                        <Text className={`font-semibold ${value === g ? 'text-white' : 'text-gray-600'}`}>{g}</Text>
                      </TouchableOpacity>
                    ))}
                  </View>
                )}
              />
            </View>

            {/* Notes */}
            <View>
              <Text className="text-sm font-semibold text-gray-500 mb-2">Notes / Préférences</Text>
              <Controller
                control={control}
                name="notes"
                render={({ field: { onChange, value } }) => (
                  <View className="bg-gray-50 flex-row px-4 rounded-2xl border border-gray-100 items-start focus-within:border-secondary">
                    <Info color="#f97316" size={20} className="mt-4" />
                    <TextInput
                      className="flex-1 p-4 font-medium text-black h-28"
                      placeholder="Demandes particulières, préférences de coupe..."
                      placeholderTextColor="#9ca3af"
                      multiline
                      numberOfLines={4}
                      value={value}
                      onChangeText={onChange}
                    />
                  </View>
                )}
              />
            </View>

            <TouchableOpacity
              onPress={handleSubmit(onSubmit)}
              className="bg-primary py-4 rounded-full items-center mt-6 active:scale-95 transition-transform shadow-md shadow-primary/20"
            >
              <Text className="text-white font-semibold text-lg">Enregistrer le Client</Text>
            </TouchableOpacity>

          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}
