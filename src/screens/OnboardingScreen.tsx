import React, { useState } from 'react';
import { View, Text, TouchableOpacity, SafeAreaView, Dimensions, ScrollView, Image } from 'react-native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from '../navigation/RootNavigator';
import { Plus, Trash2 } from 'lucide-react-native';

const { width } = Dimensions.get('window');

type Props = {
  navigation: NativeStackNavigationProp<RootStackParamList, 'Onboarding'>;
};

export default function OnboardingScreen({ navigation }: Props) {
  const [step, setStep] = useState(0);

  const nextStep = () => {
    if (step < 3) setStep(step + 1);
    else {
      navigation.replace('Auth');
    }
  };

  const skip = () => {
    navigation.replace('Auth');
  };

  return (
    <SafeAreaView className="flex-1 bg-white">
      <View className="flex-row justify-between items-center px-6 py-4">
        <Text className="text-gray-800 font-semibold">9:41</Text>
        {step > 0 && step < 3 ? (
          <TouchableOpacity onPress={skip}>
            <Text className="text-secondary font-medium">Passer</Text>
          </TouchableOpacity>
        ) : <View className="w-8" />}
      </View>

      <ScrollView contentContainerStyle={{ flexGrow: 1 }} keyboardShouldPersistTaps="handled">
        {step === 0 && <Step1 onNext={nextStep} onSkip={skip} />}
        {step === 1 && <Step2 onNext={nextStep} onSkip={skip} />}
        {step === 2 && <Step3 onNext={nextStep} />}
        {step === 3 && <Step4 onNext={nextStep} />}
      </ScrollView>
    </SafeAreaView>
  );
}

// Étape 1
function Step1({ onNext, onSkip }: any) {
  return (
    <View className="flex-1 px-8 pt-4 pb-8 justify-between">
      <View className="justify-center items-center">
        <View className="w-72 h-[290px] bg-white rounded-3xl items-center justify-center shadow-lg p-6 border border-gray-100">
           <Image 
             source={require('../../assets/tape-measure.png')} 
             className="w-full h-full"
             resizeMode="contain"
           />
        </View>
      </View>
      
      <View className="mt-6">
        <Text className="text-3xl font-bold text-gray-900 mb-2 leading-tight">
          Arrêtez d'écrire les{'\n'}mesures sur du papier
        </Text>
        <Text className="text-gray-500 mb-6 leading-relaxed">
          Sauvegardez, organisez et réutilisez facilement les mesures de vos clients.
        </Text>
        
        <TouchableOpacity 
          onPress={onNext}
          className="bg-primary w-full py-4 rounded-full items-center mb-3 active:scale-95 transition-transform shadow-md"
        >
          <Text className="text-white font-semibold text-lg">Suivant</Text>
        </TouchableOpacity>
        
        <TouchableOpacity onPress={onSkip} className="py-1 items-center">
          <Text className="text-secondary font-medium">Passer</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

// Étape 2
function Step2({ onNext, onSkip }: any) {
  return (
    <View className="flex-1 px-8 pt-4 pb-8 justify-between">
      <View className="justify-center items-center">
        <View className="w-56 h-72 bg-white rounded-3xl border-2 border-primary shadow-2xl overflow-hidden p-4">
          <Text className="font-bold text-lg mb-4 text-primary">Modèles Homme</Text>
          <View className="space-y-3">
             <View className="flex-row justify-between border-b border-gray-100 pb-2"><Text className="text-xs text-gray-500">Largeur Épaules</Text><Text className="text-xs font-medium text-secondary">32</Text></View>
             <View className="flex-row justify-between border-b border-gray-100 pb-2"><Text className="text-xs text-gray-500">Manches</Text><Text className="text-xs font-medium text-secondary">17</Text></View>
             <View className="flex-row justify-between border-b border-gray-100 pb-2"><Text className="text-xs text-gray-500">Tour de poitrine</Text><Text className="text-xs font-medium text-secondary">33</Text></View>
             <View className="flex-row justify-between border-b border-gray-100 pb-2"><Text className="text-xs text-gray-500">Taille</Text><Text className="text-xs font-medium text-secondary">31</Text></View>
          </View>
        </View>
      </View>
      
      <View className="mt-6">
        <Text className="text-3xl font-bold text-gray-900 mb-2 leading-tight">
          Créez vos modèles une fois
        </Text>
        <Text className="text-gray-500 mb-6 leading-relaxed">
          Ajoutez vos propres champs de mesure et réutilisez-les à tout moment.
        </Text>
        
        <TouchableOpacity 
          onPress={onNext}
          className="bg-primary w-full py-4 rounded-full items-center mb-3 active:scale-95 transition-transform shadow-md"
        >
          <Text className="text-white font-semibold text-lg">Commencer</Text>
        </TouchableOpacity>
        
        <TouchableOpacity onPress={onSkip} className="py-1 items-center">
          <Text className="text-secondary font-medium">Passer</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

// Étape 3
function Step3({ onNext }: any) {
  return (
    <View className="flex-1 px-8 pt-4 pb-8">
      <Text className="text-3xl font-bold text-gray-900 mb-4 leading-tight">
        Configurez votre premier modèle
      </Text>
      <Text className="text-gray-500 mb-8 leading-relaxed">
        Cela vous aide à réutiliser les mêmes mesures rapidement.
      </Text>
      
      <View className="border-b border-primary pb-2 mb-2">
         <Text className="text-gray-800 font-medium">Nom du modèle</Text>
      </View>
      <Text className="text-secondary text-sm mb-8">ⓘ Exemple : Mesures Garçon</Text>
      
      <TouchableOpacity 
        onPress={onNext}
        className="bg-primary w-full py-4 rounded-full items-center active:scale-95 transition-transform mt-auto shadow-md"
      >
        <Text className="text-white font-semibold text-lg">Créer</Text>
      </TouchableOpacity>
    </View>
  );
}

// Étape 4
function Step4({ onNext }: any) {
  return (
    <View className="flex-1 px-8 pt-4 pb-8">
      <Text className="text-3xl font-bold text-gray-900 mb-8 leading-tight">
        Créez des champs personnalisés pour votre modèle
      </Text>
      
      <View className="space-y-4 mb-6">
        <View className="flex-row items-center bg-gray-50 p-4 rounded-xl border border-secondary">
          <Text className="flex-1 font-medium text-gray-900">Longueur de Taille</Text>
          <View className="flex-row items-center gap-4">
             <Trash2 size={20} color="#ef4444" />
          </View>
        </View>
        
        <View className="flex-row items-center bg-gray-50 p-4 rounded-xl border border-gray-100">
          <Text className="text-gray-400">Saisir le nom du champ..." (ex: Poitrine)</Text>
          <View className="flex-row items-center gap-4">
             <Trash2 size={20} color="#9ca3af" />
          </View>
        </View>
      </View>

      <TouchableOpacity className="flex-row items-center gap-2 py-4">
        <Plus size={20} color="#22c55e" />
        <Text className="font-semibold text-secondary">Ajouter</Text>
      </TouchableOpacity>
      
      <TouchableOpacity 
        onPress={onNext}
        className="bg-primary w-full py-4 rounded-full items-center mt-auto mb-4 active:scale-95 transition-transform shadow-md"
      >
        <Text className="text-white font-semibold text-lg">Enregistrer & Continuer</Text>
      </TouchableOpacity>
    </View>
  );
}
