
import { View, Text, ScrollView } from 'react-native';
import { useEffect, useState } from 'react';
import { UnsplashPhoto } from '@/types/UnsplashTypes';
import { ImageItem } from '@/components/ui/ImageItem';
import { TouchableOpacity } from 'react-native';
import { FlatList } from 'react-native';
const apiKey = process.env.EXPO_PUBLIC_UNSPLASH_ACCESS_KEY;




 export default function HomeScreen() {
    const [images, setImages] = useState<UnsplashPhoto[]>([]);
    const [loading, setLoading] = useState(true); // i know we should use react-query or swr, but for now its fine
    const [error, setError] = useState<string | null>(null);
    const [refetch, setRefetch] = useState(false);

    
    const fetchRandomImages = async (): Promise<UnsplashPhoto[] | null> => {
        try {
            if (!apiKey) {
                throw new Error('Unsplash API key is not configured');
            }
            
            setLoading(true);
            setError(null);
            const response = await fetch(`https://api.unsplash.com/photos/random?count=10&client_id=${apiKey}`);
            
            if (!response.ok) {
                throw new Error(`HTTP error! status: ${response.status}`);
            }
            
            const data = await response.json() as UnsplashPhoto[];
            return data;
        }
        catch (error) {
            console.error("Error fetching images:", error);
            setError(error instanceof Error ? error.message : 'An error occurred');
            return null;
        } finally {
            setLoading(false);
        }
    }

    useEffect(() => {
        const getImages = async () => {
            const newImages = await fetchRandomImages();
            if (newImages) {
                setImages(newImages);
            }
        };

        getImages();
    }, [refetch]);

    return (
    <ScrollView className='flex-1 bg-white dark:bg-gray-900'>
      <View className='items-center justify-center p-4'>
        <Text className='text-lg font-semibold text-gray-900 dark:text-white'>Welcome to the Home Screen!</Text>
        <Text className='text-sm text-gray-500 mt-2'>Here are some random images from Unsplash:</Text>
        
        {
          images && <TouchableOpacity className=' p-2 rounded-lg bg-blue-400 text-white mt-4' onPress={() => setRefetch(!refetch)}>
            <Text className='text-white'>Refresh Images</Text>
          </TouchableOpacity>
        }
        {loading && (
          <Text className='text-sm text-gray-500 mt-4'>Loading images...</Text>
        )}
        
        {error && (
          <Text className='text-sm text-red-500 mt-4'>Error: {error}</Text>
        )}
        
        <View className='mt-4'>
          <FlatList
            data={images}
            keyExtractor={(item) => item.id}
            renderItem={({ item }) => <ImageItem image={item} isLovedPage={false} />}
            numColumns={2}
            contentContainerStyle={{ padding: 16 }}
            columnWrapperStyle={{ justifyContent: 'space-between', gap: 16 }}
          />
        </View>
      </View>
    </ScrollView>
  );
}