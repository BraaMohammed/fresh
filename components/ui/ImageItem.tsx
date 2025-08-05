

import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/Dialog';
import { UnsplashPhoto } from '@/types/UnsplashTypes';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { Image } from 'expo-image';
import { Heart } from 'lucide-react-native';
import { useState } from 'react';
import { Linking, Text, TouchableOpacity, View } from 'react-native';
import * as MediaLibrary from 'expo-media-library';
import * as FileSystem from 'expo-file-system';
import { Alert } from 'react-native';
import { ArrowDownToLine } from 'lucide-react-native';
import { Platform } from 'react-native';

type ImageItemProps = {
  image: UnsplashPhoto;
  isLovedPage?: boolean; // Optional prop to indicate if this is the loved page
}


export const ImageItem = ({ image, isLovedPage }: ImageItemProps) => {
  const [dialogOpen, setDialogOpen] = useState(false);
  const [isLoved, setIsLoved] = useState(false);

  const markLoved = async (img: UnsplashPhoto) => {
    try {
      const data = await AsyncStorage.getItem('lovedImages')
      const lovedImages = data ? JSON.parse(data) : [];
      const ids = lovedImages.map((lovedImage: UnsplashPhoto) => lovedImage.id);
      if (!ids.includes(img.id)) {
        lovedImages.push(img);
        await AsyncStorage.setItem('lovedImages', JSON.stringify(lovedImages));
        setIsLoved(true);
      } else {
        const updatedLovedImages = lovedImages.filter((lovedImage: UnsplashPhoto) => lovedImage.id !== img.id);
        await AsyncStorage.setItem('lovedImages', JSON.stringify(updatedLovedImages));
        setIsLoved(false);
      }

    } catch (error) {
      console.error("Error marking image as loved:", error);
    }

  }


const saveImageToGallery = async (remoteImageUrl:string) => {

 if (Platform.OS === 'web') {
    try {
      const response = await fetch(remoteImageUrl);
      const blob = await response.blob();
      const url = window.URL.createObjectURL(blob);

      const link = document.createElement('a');
      link.href = url;
      link.download = 'image.jpg';
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);

      window.URL.revokeObjectURL(url);
    } catch (error) {
      alert('Failed to download image.');
      console.error(error);
    }
    return;
  }
  const { status } = await MediaLibrary.requestPermissionsAsync();
  if (status !== 'granted') {
    Alert.alert('Permission Denied', 'Sorry, we need camera roll permissions to save images.');
    return;
  }

  try {
    // 1. Download the file and get its headers
    const downloadResult = await FileSystem.downloadAsync(
      remoteImageUrl,
      FileSystem.documentDirectory + 'temp_image' // Download to a temporary name first
    );

    // 2. Determine the file extension from the Content-Type header
    const contentType = downloadResult.headers['Content-Type'];
    let fileExtension = '.jpg'; // Default to jpg
    if (contentType === 'image/png') {
      fileExtension = '.png';
    } else if (contentType === 'image/gif') {
      fileExtension = '.gif';
    }
    
    // 3. Create a new file name with the correct extension
    const newFileUri = downloadResult.uri.replace('temp_image', `${new Date().getTime()}${fileExtension}`);
    await FileSystem.moveAsync({
        from: downloadResult.uri,
        to: newFileUri,
    });


    // 4. Save the asset to the media library
    await MediaLibrary.createAssetAsync(newFileUri);
    
    Alert.alert('Image Saved!', 'The wallpaper has been saved to your photo gallery.');

  } catch (error) {
    console.error('Error saving image:', error);
    Alert.alert('Error', 'Could not save the image.');
  }
};
  return (
    <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
      <DialogTrigger asChild>
        <TouchableOpacity className='mb-4'>
          <Text className='text-sm font-medium text-gray-900 dark:text-white'>{image.user.name}</Text>
          <Text className='text-xs text-gray-400'>@{image.user.username}</Text>
          <Image
            source={{ uri: image.urls.small }}
            style={{ width: 200, height: 200, borderRadius: 10, marginTop: 8 }}
            alt={image.alt_description || 'Unsplash Image'}
          />
        </TouchableOpacity>
      </DialogTrigger>

      <DialogContent style={{ maxWidth: '95%', width: 350 }} className='overflow-hidden'>
        <DialogHeader>
          <DialogTitle>Photo by {image.user.name}</DialogTitle>
          <DialogDescription>
            @{image.user.username} • Unsplash
          </DialogDescription>
        </DialogHeader>

        <View className='items-center my-4'>
          <Image
            source={{ uri: image.urls.regular }}
            style={{
              width: '100%',
              height: 250,
              borderRadius: 8,
              resizeMode: 'cover'
            }}
            alt={image.alt_description || 'Unsplash Image'}
          />
          {image.alt_description && (
            <Text className='text-xs text-gray-500 mt-2 text-center'>
              {image.alt_description}
            </Text>
          )}
        </View>

        <DialogFooter>
          <View className="flex-col w-full gap-2">
            <View className="flex-row gap-2">
              <DialogClose asChild>
                <TouchableOpacity className="bg-gray-500 px-3 py-2 rounded-lg flex-1">
                  <Text className="text-white font-semibold text-center text-sm">Close</Text>
                </TouchableOpacity>
              </DialogClose>


              {!isLovedPage && <>

                <TouchableOpacity
                  className="bg-red-500 px-3 py-2 rounded-lg flex-1 flex-row items-center justify-center"
                  onPress={() => markLoved(image)}
                >
                  <Heart size={16} color="white" className={`${isLoved ? 'text-red-500 fill-white' : 'text-red-500'}`} />
                  <Text className="text-white font-semibold text-sm ml-1">Love</Text>
                </TouchableOpacity>
              </>}

            </View>

            <TouchableOpacity
              className="bg-blue-500 px-3 py-2 rounded-lg w-full"
              onPress={() => Linking.openURL(image.links.html)}
            >
              <Text className="text-white font-semibold text-center text-sm">View on Unsplash</Text>
            </TouchableOpacity>

             <TouchableOpacity
              className="bg-green-400 px-3 py-2 rounded-lg w-full flex flex-row gap-2 items-center justify-center"
              onPress={() => saveImageToGallery(image.urls.regular)}
            >
              <ArrowDownToLine size={16} color="white" className="text-white" />
              <Text className="text-white font-semibold text-center text-sm">Download Image</Text>
            </TouchableOpacity>
          </View>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};