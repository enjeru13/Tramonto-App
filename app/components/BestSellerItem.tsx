import { View, Text, Image, TouchableOpacity } from 'react-native';
import { MaterialIcons } from '@expo/vector-icons';

export default function BestSellerItem({ image, title, price, oldPrice }) {
    return (
        <TouchableOpacity className="flex-row items-center p-3 bg-surface-beige/60 rounded-xl space-x-4 mb-3">
            <Image source={{ uri: image }} className="w-20 h-20 rounded-lg bg-gray-200" />
            <View className="flex-1">
                <Text className="text-text-main font-bold text-base">{title}</Text>
                <View className="flex-row items-center space-x-2 mt-1">
                    <Text className="text-primary font-bold text-sm">{price}</Text>
                    {oldPrice && <Text className="text-text-muted/60 text-xs line-through">{oldPrice}</Text>}
                </View>
            </View>
            <View className="w-10 h-10 bg-white rounded-full items-center justify-center shadow-sm">
                <MaterialIcons name="add" size={24} color="#4A3B33" />
            </View>
        </TouchableOpacity>
    );
}