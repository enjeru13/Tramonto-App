import { View, Text, Image, TouchableOpacity } from 'react-native';
import { MaterialIcons } from '@expo/vector-icons';

export default function ProductCard({ image, title, price }) {
    return (
        <TouchableOpacity className="w-[160px] mr-4 group">
            <View className="relative w-full aspect-[3/4] rounded-xl overflow-hidden bg-surface-beige mb-3">
                <Image source={{ uri: image }} className="w-full h-full" resizeMode="cover" />
                <View className="absolute top-2 right-2 bg-white/80 p-1.5 rounded-full backdrop-blur-sm">
                    <MaterialIcons name="favorite-border" size={16} color="#4A3B33" />
                </View>
            </View>
            <Text className="text-text-main font-bold text-sm truncate">{title}</Text>
            <Text className="text-text-muted text-xs mt-0.5">{price}</Text>
        </TouchableOpacity>
    );
}