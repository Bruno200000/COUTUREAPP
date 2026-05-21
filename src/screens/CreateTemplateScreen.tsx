import React, { useState } from 'react';
import { View, Text, SafeAreaView, TextInput, TouchableOpacity, ScrollView, KeyboardAvoidingView, Platform } from 'react-native';
import { ArrowLeft, Plus, Trash2, Save } from 'lucide-react-native';
import { addTemplate } from '../services/localDatabase';

export default function CreateTemplateScreen({ navigation }: any) {
  const [templateName, setTemplateName] = useState('');
  const [fields, setFields] = useState<string[]>(['Épaule', 'Poitrine', 'Taille', 'Longueur']);
  const [newFieldName, setNewFieldName] = useState('');

  const addField = () => {
    if (newFieldName.trim() === '') return;
    setFields([...fields, newFieldName.trim()]);
    setNewFieldName('');
  };

  const removeField = (index: number) => {
    setFields(fields.filter((_, i) => i !== index));
  };

  const handleSave = async () => {
    if (templateName.trim() === '') {
      alert('Veuillez entrer un nom pour le modèle.');
      return;
    }
    try {
      await addTemplate(templateName, fields);
      navigation.goBack();
    } catch (err) {
      console.error('Erreur lors de l\'enregistrement du modèle:', err);
    }
  };

  return (
    <SafeAreaView className="flex-1 bg-white">
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        className="flex-1"
      >
        <View className="px-6 py-4 border-b border-gray-100 flex-row justify-between items-center">
          <View className="flex-row items-center">
            <TouchableOpacity onPress={() => navigation.goBack()} className="mr-4">
              <ArrowLeft color="#f97316" size={24} />
            </TouchableOpacity>
            <Text className="text-xl font-bold text-gray-900">Nouveau Modèle</Text>
          </View>
          <TouchableOpacity onPress={handleSave} className="flex-row items-center gap-1">
            <Save color="#22c55e" size={20} />
            <Text className="font-semibold text-secondary">Enregistrer</Text>
          </TouchableOpacity>
        </View>

        <ScrollView contentContainerStyle={{ padding: 24 }}>
          <View className="space-y-6">
            
            {/* Nom du modèle */}
            <View>
              <Text className="text-sm font-semibold text-gray-500 mb-2">Nom du Modèle</Text>
              <View className="bg-gray-50 flex-row items-center px-4 rounded-2xl border border-gray-100 focus-within:border-secondary">
                <TextInput
                  className="flex-1 p-4 font-semibold text-black text-lg"
                  placeholder="Ex: Robe de Mariage"
                  placeholderTextColor="#9ca3af"
                  value={templateName}
                  onChangeText={setTemplateName}
                />
              </View>
            </View>

            {/* Liste des champs personnalisés */}
            <View>
              <Text className="text-sm font-semibold text-gray-500 mb-4">Champs de Mesure</Text>
              <View className="space-y-3">
                {fields.map((field, index) => (
                  <View key={index} className="flex-row items-center bg-gray-50 p-4 rounded-2xl border border-gray-100 justify-between">
                    <Text className="font-semibold text-gray-900 text-base">{field}</Text>
                    <TouchableOpacity onPress={() => removeField(index)}>
                      <Trash2 color="#ef4444" size={20} />
                    </TouchableOpacity>
                  </View>
                ))}
              </View>
            </View>

            {/* Ajouter un champ */}
            <View className="border-t border-gray-100 pt-6">
              <Text className="text-sm font-semibold text-gray-500 mb-2">Ajouter un Champ</Text>
              <View className="flex-row gap-3">
                <View className="flex-1 bg-gray-50 flex-row items-center px-4 rounded-2xl border border-gray-100 focus-within:border-secondary">
                  <TextInput
                    className="flex-1 p-4 font-medium text-black"
                    placeholder="Ex: Tour de cou"
                    placeholderTextColor="#9ca3af"
                    value={newFieldName}
                    onChangeText={setNewFieldName}
                  />
                </View>
                <TouchableOpacity
                  onPress={addField}
                  className="bg-primary w-14 h-14 rounded-2xl items-center justify-center active:scale-95 shadow-md shadow-primary/20"
                >
                  <Plus color="white" size={24} />
                </TouchableOpacity>
              </View>
            </View>

          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}
