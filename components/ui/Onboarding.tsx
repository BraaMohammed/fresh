import { useEffect, useState } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogTrigger, DialogFooter } from "@/components/ui/Dialog";
import { Text, View, TextInput, Pressable } from "react-native";
import { HobbieOption } from "@/types/LocalStroageTypes";
import Checkbox from 'expo-checkbox';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { userPreferencesType ,allHobbies } from "@/types/LocalStroageTypes";
import { ScrollView } from "react-native";

export default function Onboarding() {
    const [currentStep, setCurrentStep] = useState(0);
    const [name, setName] = useState("");
    const [hobbies, setHobbies] = useState<HobbieOption[]>([]);

    const addHobby = (hobby: HobbieOption) => {
        setHobbies((prev) => {
            if (prev.includes(hobby)) { // If hobby is already selected, remove it cause it was toggled off
                return prev.filter((h) => h !== hobby);
            }
            return [...prev, hobby];
        });
    }
    const addEmojieToName = (name: string) => {
        switch (name.toLowerCase()) {
            case "travel":
                return "🌍";
            case "photography":
                return "📸";
            case "food":
                return "🍔";
            case "music":
                return "🎵";
            case "technology":
                return "💻";
            case "sports":
                return "🏀";
            case "reading":
                return "📚";
            case "fitness":
                return "💪";
            case "gaming":
                return "🎮";
            case "art":
                return "🎨";
            case "nature":
                return "🌿";
            case "fashion":
                return "👗";
            case "movies":
                return "🎬";
            case "gardening":
                return "🌱";
            case "science":
                return "🧪";
            case "history":
                return "🏛️";
            case "architecture":
                return "🏗️";
            case "animals":
                return "🐾";
            case "books":
                return "📖";
            default:
                return "👤";
        }
    }
    useEffect(() => {
        if (currentStep === 2) {
            const userPreferences: userPreferencesType = {
                name,
                hobbie: hobbies
            };

            try {
                 AsyncStorage.setItem('userPreferences', JSON.stringify(userPreferences))

                AsyncStorage.setItem('onboardingCompleted', JSON.stringify(true))
            }
            catch (error) {
                console.error("Error saving user preferences:", error);
            }

        }

    }, [currentStep]);

    return (
        <Dialog open={currentStep < 3} onOpenChange={() => { }}>
            <DialogContent>
                <DialogHeader>
                    <DialogTitle>Onboarding</DialogTitle>
                    <DialogDescription>
                        Welcome to the onboarding process!
                    </DialogDescription>
                </DialogHeader>

                <View>
                    {currentStep === 0 && (<>
                        <Text className="text-gray-300">Please Add Your Name</Text>
                        <TextInput
                            placeholder="Enter your name"
                            className="border border-gray-300 p-2 rounded text-white mt-2"
                            value={name}
                            onChangeText={setName}
                        />
                    </>)}
                    {currentStep === 1 && (<>
                        <Text className="text-gray-300">Please Select Your Preferences</Text>
                        <ScrollView style={{ maxHeight: 300 }} className='mt-2' showsVerticalScrollIndicator={true}>
                            {
                                allHobbies.map((hobby) => (
                                    <Pressable key={hobby} onPress={() => addHobby(hobby)} className='flex-row items-center mb-2 flex gap-2 mt-2'>
                                        <Checkbox value={hobbies.includes(hobby)}></Checkbox>
                                        <Text className='ml-2 text-white'>{hobby + " " + addEmojieToName(hobby)}</Text>
                                    </Pressable>
                                ))
                            }
                        </ScrollView>
                    </>)}

                </View>
                <DialogFooter>
                    <Pressable className="bg-blue-500 p-2 rounded" onPress={() => setCurrentStep((prev) => prev + 1)}>
                        <Text className="text-white">Next</Text>
                    </Pressable>
                </DialogFooter>
            </DialogContent>
        </Dialog>
    );
}