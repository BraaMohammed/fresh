
import { View, Text, FlatList } from 'react-native';
import Onboarding from '@/components/ui/Onboarding';
import AsyncStorage from '@react-native-async-storage/async-storage'; 
import { useEffect, useState , useCallback } from 'react';
import { parseNestedJSON } from '@/lib/parseNestedJson';
import { userPreferencesType } from '@/types/LocalStroageTypes';
import { generateSearchQuery } from '@/lib/generateSearchQuery';
import { UnsplashSearchResult } from '@/types/UnsplashTypes';
import { UnsplashPhoto } from '@/types/UnsplashTypes';
import { ImageItem } from '@/components/ui/ImageItem';
import { ActivityIndicator } from 'react-native';
import { useFocusEffect } from 'expo-router';
const apiKey = process.env.EXPO_PUBLIC_UNSPLASH_ACCESS_KEY; // i know its not the best way to do it, but for now its fine, i will change it later



export default function HomeScreen() {
  const [onboardingCompleted, setOnboardingCompleted] = useState(false);
  const [userPreferences, setUserPreferences] = useState<userPreferencesType | null>(null);
  const [images, setImages] = useState<UnsplashPhoto[] | null>(null);
  const [isLoading, setIsLoading] = useState(true);


  const checkOnboarding = async (): Promise<boolean> => {
    try {
      const onboardingCompleted = await AsyncStorage.getItem('onboardingCompleted');
      if (onboardingCompleted){ // there is no other option if there is a value, it must be true as if the user didnt completet the onboarding, this value would not be set
        return true;
      }
    } catch (error) {
      console.error("Error checking onboarding status:", error);
    }
    return false;
  };




    const getUserPreferences = async (): Promise<userPreferencesType | null> => {
    try {
      const preferences = await AsyncStorage.getItem('userPreferences');
      if (preferences) {
        const parsedPreferences = parseNestedJSON(preferences) as userPreferencesType;
        setUserPreferences(parsedPreferences);
        return parsedPreferences;
      }
      return null; // Return null if no preferences found
    } catch (error) {
      console.error("Error fetching user preferences:", error);
      return null;
    }
  };




  const getImagesBySearchQuery = async (query: string): Promise<UnsplashPhoto[]> => {
    try {
      if (!apiKey) {
        throw new Error('Unsplash API key is not configured');
      }

      setIsLoading(true);
      
      const response = await fetch(`https://api.unsplash.com/search/photos?query=${query}&client_id=${apiKey}`);
      
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      
      const data = await response.json() as UnsplashSearchResult;
      
      return data.results;
    } catch (error) {
      console.error("Error fetching images by search query:", error);
      return [];
    } finally {
      setIsLoading(false);
    }
  }

   
  useEffect(() => {
    const checkOnboardingStatus = async () => {
      const result = await checkOnboarding();
      setOnboardingCompleted(result);
    };
    checkOnboardingStatus();
  }, []);
   


useFocusEffect(
  useCallback(() => {
    const loadUserImagesBasedOnPreferences = async () => {
      if (!onboardingCompleted) return;

      try {
        // Get preferences using our improved function
        const parsedPreferences = await getUserPreferences();
        
        if (parsedPreferences) {
          // Try to get images with retry logic
          const maxRetries = 10;
          let images: UnsplashPhoto[] = [];
          const usedQueries: string[] = [];
          
          for (let attempt = 1; attempt <= maxRetries; attempt++) {
            let searchQuery: string;
            let queryAttempts = 0;
            
            // Generate a new search query (different from previous attempts)
            do {
              searchQuery = generateSearchQuery(parsedPreferences.hobbie);
              queryAttempts++;
            } while (usedQueries.includes(searchQuery) && queryAttempts < 10);
            
            usedQueries.push(searchQuery);
            console.log(`Attempt ${attempt}: Searching for "${searchQuery}"`);
            
            images = await getImagesBySearchQuery(searchQuery);
            
            if (images.length > 0) {
              setImages(images);
              console.log(`Success! Found ${images.length} images`);
              break; // Success! Exit the retry loop
            }
            
            if (attempt === maxRetries) {
              console.log('All retry attempts failed, no images found');
            } else {
              console.log(`Attempt ${attempt} failed, retrying with a different query...`);
              // Small delay before retry (for rate limiting and better UX)
              await new Promise(resolve => setTimeout(resolve, 1000));
            }
          }
        }
      } catch (error) {
        console.error("Error loading user images:", error);
        setIsLoading(false);
      }
    };

    loadUserImagesBasedOnPreferences();
  }, [onboardingCompleted])
)



  
  return (
    <View className='flex-1 items-center justify-center bg-white dark:bg-gray-900'>
      {!onboardingCompleted ? (
        <Onboarding />
      ) : (
        <View className='flex-1 w-full'>
          <Text className='text-lg font-semibold text-white text-center py-4'>
            {images && images.length > 0 ? "Here Are Some Images Based On Your Hobbies" : "No Images Found"}
          </Text>
          
          {images && images.length > 0 ? (
            <FlatList
              data={images}
              keyExtractor={(item) => item.id}
              renderItem={({ item }) => <ImageItem image={item} isLovedPage={false} />}
              numColumns={2}
              contentContainerStyle={{ padding: 16 }}
              columnWrapperStyle={{ justifyContent: 'space-between' , gap: 16 }}
              showsVerticalScrollIndicator={false}
            />
          ) : (
            <View className='flex-1 items-center justify-center'>
              <Text className='text-gray-500'>No images found for your hobbies.</Text>
            </View>
          )}
          
          {isLoading && (
            <View className='absolute bottom-4 left-0 right-0 items-center'>
              <Text className='text-gray-500 mb-2'>Loading images...</Text>
              <View style={{ width: 40, height: 40 }}>
                <ActivityIndicator size="large" color="#888" />
              </View>
            </View>
          )}
        </View>
      )}
    </View>
  );
}

