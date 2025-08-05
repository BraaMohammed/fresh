import { UnsplashPhoto } from "./UnsplashTypes";

export const allHobbies = [
  'travel',
  'photography', 
  'food',
  'music',
  'technology',
  'sports',
  'reading',
  'fitness',
  'gaming',
  'art',
  'nature',
  'fashion',
  'movies',
  'gardening',
  'science',
  'history',
  'architecture',
  'animals',
  'books'
] as const;

export type HobbieOption = typeof allHobbies[number];

export type userPreferencesType = {
  hobbie: HobbieOption[];
  name: string;
}
export type localStorageTypeAfterParse = {
  lovedImages: UnsplashPhoto[];
  userPreferences: userPreferencesType;
  onboardingCompleted: boolean;
};
