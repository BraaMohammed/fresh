import { useState } from "react";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { UnsplashPhoto } from "@/types/UnsplashTypes";
import { Text } from "react-native";
import { ImageItem } from "@/components/ui/ImageItem";
import { FlatList } from "react-native";
import { ScrollView } from "react-native";
import { useFocusEffect } from '@react-navigation/native';
import { useCallback } from "react";


export default function LovedImages() {
  const [lovedImages, setLovedImages] = useState<UnsplashPhoto[]>([]);
  
    const fetchLovedImages = async () => {
        try {
        const data = await AsyncStorage.getItem("lovedImages") ;
        if (data) {
            let d = JSON.parse(data)
            setLovedImages(d);
        } else {
            setLovedImages([]);
        }
        } catch (error) {
        console.error("Error fetching loved images:", error);
        }
    };

   useFocusEffect(
    useCallback(() => {
      fetchLovedImages();
    }, [])
  );

    console.log("Loved Images:", lovedImages);

    return (
        <ScrollView className='flex-1 bg-white dark:bg-gray-900 p-4'>
            <Text className='text-lg font-semibold text-gray-900 dark:text-white mb-4'>Loved Images</Text>
            {lovedImages.length > 0 ? (
                <FlatList
                    data={lovedImages}
                    keyExtractor={(item) => item.id}
                    renderItem={({ item }) => <ImageItem image={item} isLovedPage={true} />}
                    numColumns={2}
                    contentContainerStyle={{ padding: 16 }}
                    columnWrapperStyle={{ justifyContent: 'space-between', gap: 16 }}
                />
            ) : (
                <Text className='text-gray-500'>No loved images found.</Text>
            )}
        </ScrollView>
    );
}