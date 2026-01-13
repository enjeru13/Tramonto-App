import React from 'react';
import { View, Text, ScrollView, ImageBackground, TouchableOpacity, TextInput, SafeAreaView } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { MaterialIcons } from '@expo/vector-icons';
// Importamos tus componentes
import ProductCard from '../components/ProductCard';
import BestSellerItem from '../components/BestSellerItem';

export default function HomeScreen() {
    return (
        <View className="flex-1 bg-bg-light">
            <StatusBar style="dark" />

            {/* HEADER PERSONALIZADO */}
            <SafeAreaView className="bg-bg-light z-50 pt-2">
                <View className="flex-row items-center justify-between px-6 py-4">
                    <TouchableOpacity>
                        <MaterialIcons name="menu" size={28} color="#4A3B33" />
                    </TouchableOpacity>
                    <Text className="text-2xl font-bold tracking-tighter text-gold-accent uppercase">
                        Tramonto
                    </Text>
                    <TouchableOpacity className="relative">
                        <MaterialIcons name="shopping-bag" size={28} color="#4A3B33" />
                        <View className="absolute top-0 right-0 w-2.5 h-2.5 bg-primary rounded-full border border-white" />
                    </TouchableOpacity>
                </View>
            </SafeAreaView>

            <ScrollView className="flex-1" showsVerticalScrollIndicator={false}>

                {/* HERO */}
                <View className="px-4 mb-8 mt-2">
                    <View className="w-full h-[450px] rounded-[20px] overflow-hidden shadow-sm relative">
                        <ImageBackground
                            source={{ uri: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=1888&auto=format&fit=crop' }}
                            className="flex-1 justify-end"
                            resizeMode="cover"
                        >
                            <View className="absolute inset-0 bg-black/20" />
                            <View className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />

                            <View className="p-6 pb-10">
                                <Text className="text-white/90 text-xs font-bold tracking-[3px] uppercase mb-2">
                                    Collection 2024
                                </Text>
                                <Text className="text-white text-4xl font-extrabold leading-tight mb-6">
                                    Golden Hour{'\n'}Essence
                                </Text>
                                <TouchableOpacity className="bg-primary px-6 py-3.5 rounded-xl self-start flex-row items-center space-x-2 shadow-lg shadow-primary/40">
                                    <Text className="text-white font-bold text-sm">Explore</Text>
                                    <MaterialIcons name="arrow-forward" size={18} color="white" />
                                </TouchableOpacity>
                            </View>
                        </ImageBackground>
                    </View>
                </View>

                {/* NEW ARRIVALS */}
                <View className="mb-8">
                    <View className="flex-row justify-between items-center px-6 mb-4">
                        <Text className="text-xl font-bold text-text-main">New Arrivals</Text>
                        <TouchableOpacity>
                            <Text className="text-xs font-bold text-primary uppercase">View All</Text>
                        </TouchableOpacity>
                    </View>

                    <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ paddingHorizontal: 24 }}>
                        <ProductCard image="https://images.unsplash.com/photo-1599643478518-17488fbbcd75?q=80&w=1887" title="Pearl Drop Necklace" price="$45.00" />
                        <ProductCard image="https://images.unsplash.com/photo-1617038224558-28ad3fb558a7?q=80&w=1887" title="Twisted Gold Hoops" price="$38.00" />
                        <ProductCard image="https://images.unsplash.com/photo-1602751584552-8ba731f6e169?q=80&w=1887" title="Signet Ring Stack" price="$62.00" />
                    </ScrollView>
                </View>

                {/* BEST SELLERS */}
                <View className="px-6 mb-8">
                    <Text className="text-xl font-bold text-text-main mb-4">Best Sellers</Text>
                    <BestSellerItem image="https://images.unsplash.com/photo-1584030373081-f37b7bb4fa3e?q=80&w=1941" title="Como Silk Scarf" price="$85.00" oldPrice="$110.00" />
                    <BestSellerItem image="https://images.unsplash.com/photo-1511499767150-a48a237f0083?q=80&w=1780" title="Milano Sunglasses" price="$125.00" oldPrice="$160.00" />
                </View>

                {/* NEWSLETTER (Espacio extra abajo para que no lo tape el navbar) */}
                <View className="px-6 mb-10">
                    <View className="bg-[#EAE4DD] p-8 rounded-2xl items-center">
                        <MaterialIcons name="auto-awesome" size={32} color="#ab6a5f" />
                        <Text className="text-xl font-bold text-text-main mt-3 mb-2">Curated for the Sun</Text>
                        <Text className="text-sm text-text-muted text-center leading-6 mb-6">
                            Join our community & get 10% off.
                        </Text>
                        <View className="flex-row w-full border-b border-text-main/20 pb-2">
                            <TextInput placeholder="Your email" placeholderTextColor="#8C7E77" className="flex-1 text-text-main text-sm" />
                            <TouchableOpacity><Text className="text-xs font-bold text-primary uppercase">JOIN</Text></TouchableOpacity>
                        </View>
                    </View>
                </View>

            </ScrollView>
        </View>
    );
}