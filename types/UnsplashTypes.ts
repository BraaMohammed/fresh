 export type UnsplashPhoto = { // photo object from Unsplash API 'random' endpoint 
  id: string;
  // Use this for image alt text for accessibility
  alt_description: string | null; 
  width: number;
  height: number;
  urls: {
    raw: string;
    full: string;
    regular: string;
    small: string;
  };
  user: {
    // The photographer's real name
    name: string; 
    // Their Unsplash username
    username: string; 
  };
  // Use this if you want to link back to the photo page
  links: {
    html: string; 
  };
};


export type UnsplashSearchResult = {
  total: number;
  total_pages: number;
  results: UnsplashPhoto[];
};


