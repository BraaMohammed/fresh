
import { HobbieOption } from "@/types/LocalStroageTypes";

export function generateSearchQuery(hobbies: HobbieOption[]): string {
    // Keywords optimized for Unsplash API searches
    const keywordMap: Record<HobbieOption, string[]> = {
        travel: ['landscape', 'mountain', 'beach', 'city', 'nature', 'sunset', 'adventure', 'road'],
        photography: ['camera', 'lens', 'portrait', 'street', 'black and white', 'vintage', 'studio'],
        food: ['restaurant', 'cooking', 'coffee', 'dessert', 'kitchen', 'ingredients', 'fresh'],
        music: ['concert', 'guitar', 'piano', 'headphones', 'studio', 'vinyl', 'festival'],
        technology: ['computer', 'code', 'workspace', 'gadgets', 'innovation', 'digital', 'modern'],
        sports: ['football', 'basketball', 'tennis', 'running', 'gym', 'outdoor', 'athlete'],
        reading: ['book', 'library', 'literature', 'bookshelf', 'study', 'learning', 'knowledge'],
        fitness: ['workout', 'exercise', 'yoga', 'gym', 'health', 'strength', 'training'],
        gaming: ['video games', 'esports', 'controller', 'gaming setup', 'computer games', 'retro gaming'],
        art: ['painting', 'sculpture', 'gallery', 'canvas', 'brush', 'creativity', 'artwork'],
        nature: ['forest', 'wildlife', 'trees', 'flowers', 'outdoor', 'environment', 'natural'],
        fashion: ['style', 'clothing', 'model', 'runway', 'accessories', 'designer', 'trendy'],
        movies: ['cinema', 'film', 'theater', 'entertainment', 'hollywood', 'movie theater'],
        gardening: ['plants', 'flowers', 'garden', 'greenhouse', 'botanical', 'herbs', 'farming'],
        science: ['laboratory', 'research', 'experiment', 'microscope', 'discovery', 'innovation'],
        history: ['museum', 'ancient', 'archaeology', 'artifacts', 'historical', 'heritage'],
        architecture: ['building', 'structure', 'design', 'modern', 'urban', 'skyscraper', 'construction'],
        animals: ['pets', 'wildlife', 'zoo', 'cute animals', 'nature', 'domestic animals', 'safari'],
        books: ['library', 'reading', 'literature', 'bookstore', 'study', 'education', 'novel']
    };

    // If user has only one hobby, use single hobby approach
    if (hobbies.length === 1) {
        const hobby = hobbies[0];
        const keywords = keywordMap[hobby];
        const randomKeyword = keywords[Math.floor(Math.random() * keywords.length)];
        
        const singleHobbyQueries = [
            randomKeyword,
            `${randomKeyword} lifestyle`,
            `beautiful ${randomKeyword}`,
            `${randomKeyword} photography`,
            `minimalist ${randomKeyword}`,
            `${hobby} ${randomKeyword}`
        ];
        
        return singleHobbyQueries[Math.floor(Math.random() * singleHobbyQueries.length)];
    }

    // Generate more personalized queries by combining hobbies
    const primaryHobby = hobbies[Math.floor(Math.random() * hobbies.length)];
    const secondaryHobby = hobbies[Math.floor(Math.random() * hobbies.length)];
    
    const primaryKeywords = keywordMap[primaryHobby];
    const secondaryKeywords = keywordMap[secondaryHobby];
    
    const primaryKeyword = primaryKeywords[Math.floor(Math.random() * primaryKeywords.length)];
    const secondaryKeyword = secondaryKeywords[Math.floor(Math.random() * secondaryKeywords.length)];

    // Create diverse query patterns for better personalization
    const combinedQueries = [
        // Direct hobby combinations
        `${primaryHobby} ${secondaryHobby}`,
        `${secondaryHobby} ${primaryHobby}`,
        
        // Keyword combinations
        `${primaryKeyword} ${secondaryKeyword}`,
        `${secondaryKeyword} ${primaryKeyword}`,
        
        // Mixed hobby and keyword combinations
        `${primaryHobby} ${secondaryKeyword}`,
        `${secondaryHobby} ${primaryKeyword}`,
        
        // Lifestyle and aesthetic combinations
        `${primaryKeyword} ${secondaryHobby} lifestyle`,
        `${secondaryKeyword} ${primaryHobby} aesthetic`,
        `beautiful ${primaryKeyword} ${secondaryKeyword}`,
        `minimalist ${primaryHobby} ${secondaryHobby}`,
        
        // Activity-based combinations
        `${primaryKeyword} and ${secondaryKeyword}`,
        `${primaryHobby} meets ${secondaryHobby}`,
        
        // Single hobby with enhanced keywords (fallback for variety)
        primaryKeyword,
        secondaryKeyword,
        `${primaryKeyword} photography`,
        `${secondaryKeyword} art`
    ];
    
    // Return a random personalized query
    return combinedQueries[Math.floor(Math.random() * combinedQueries.length)];
}