
import { GoogleGenAI, Type } from "@google/genai";
import type { Difficulty, WordAndClue, GameData } from '../types';

const API_KEY = process.env.API_KEY;

if (!API_KEY) {
  throw new Error("API_KEY environment variable is not set.");
}

const ai = new GoogleGenAI({ apiKey: API_KEY });

const scrambleWord = (word: string): string => {
  if (word.length <= 1) return word;
  let scrambled = word;
  let attempts = 0;
  // Ensure the scrambled word is different from the original
  while (scrambled === word && attempts < 10) {
    const a = scrambled.split('');
    const n = a.length;
    for (let i = n - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    scrambled = a.join('');
    attempts++;
  }
  return scrambled;
};

const getPromptDetails = (difficulty: Difficulty) => {
    switch(difficulty) {
        case 'Easy':
            return {
                wordType: "simple, common 4-6 letter English nouns",
                wordCount: 5,
                imageStyle: "A clear, simple, high-quality photograph of a single"
            };
        case 'Medium':
            return {
                wordType: "common 7-9 letter English nouns or verbs",
                wordCount: 7,
                imageStyle: "A high-quality, detailed photograph of"
            };
        case 'Hard':
            return {
                wordType: "less common, abstract, or complex 10+ letter English nouns, verbs or adjectives",
                wordCount: 10,
                imageStyle: "An artistic, high-quality, illustrative photograph representing the concept of"
            };
    }
}


export const generateGameData = async (difficulty: Difficulty): Promise<GameData[]> => {
  try {
    const { wordType, wordCount, imageStyle } = getPromptDetails(difficulty);

    // 1. Generate words and clues with Gemini
    const wordGenResponse = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: `Generate ${wordCount} ${wordType} for a word game. For each word, provide a one-sentence clue. The words should be suitable for image generation. Ensure the words are lowercase.`,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            properties: {
              word: {
                type: Type.STRING,
                description: 'The word to be guessed.',
              },
              clue: {
                type: Type.STRING,
                description: 'A clue for the word.',
              },
            },
            required: ["word", "clue"],
          },
        },
      },
    });

    const wordsAndClues: WordAndClue[] = JSON.parse(wordGenResponse.text);

    if (!wordsAndClues || wordsAndClues.length === 0) {
        console.error("Gemini failed to return words and clues.");
        return [];
    }

    // 2. Generate images for each word with Imagen
    const gameDataPromises = wordsAndClues.map(async ({ word, clue }) => {
      const imageResponse = await ai.models.generateImages({
        model: 'imagen-3.0-generate-002',
        prompt: `${imageStyle} "${word}". White background, vibrant colors, studio lighting.`,
        config: {
          numberOfImages: 1,
          outputMimeType: 'image/png',
          aspectRatio: '1:1',
        },
      });

      const base64ImageBytes = imageResponse.generatedImages[0].image.imageBytes;
      const imageUrl = `data:image/png;base64,${base64ImageBytes}`;
      const scrambledWord = scrambleWord(word);

      return { word, clue, imageUrl, scrambledWord };
    });

    return await Promise.all(gameDataPromises);

  } catch (error) {
    console.error("Error generating game data:", error);
    throw new Error("Failed to generate game data from API.");
  }
};
