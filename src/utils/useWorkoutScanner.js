import { GoogleGenerativeAI } from "@google/generative-ai";

export const scanWorkoutImage = async (base64Image, mimeType, apiKey) => {
    if (!apiKey) {
        throw new Error("Missing Gemini API Key. Please configure it in the Settings page.");
    }
    
    const genAI = new GoogleGenerativeAI(apiKey);

    const prompt = `
    Analyze this workout image and extract the structure. Return ONLY a valid JSON object matching this schema perfectly:
    {
      "warmup": "any warm up text found, or empty string",
      "strength": "any strength or skill text found, or empty string",
      "metcon": {
        "type": "Chipper" | "AMRAP" | "EMOM" | "For Time" | "Other" (guess based on the text context),
        "timeCap": "time cap if mentioned (e.g. 14 min)",
        "description": "the workout exercises line by line"
      }
    }
    Make sure the response is strictly JSON. Do not use markdown blocks like \`\`\`json.
    `;

    // Extract the base64 data part from the data URL format "data:image/jpeg;base64,...""
    const dataString = base64Image.includes(',') ? base64Image.split(',')[1] : base64Image;

    const imageParts = [
        {
            inlineData: {
                data: dataString,
                mimeType
            },
        },
    ];

    const modelsToTry = ["gemini-2.5-flash", "gemini-2.0-flash", "gemini-1.5-pro", "gemini-pro", "gemini-flash"];
    let lastError = null;

    for (const modelName of modelsToTry) {
        try {
            const model = genAI.getGenerativeModel({ model: modelName });
            const result = await model.generateContent([prompt, ...imageParts]);
            const response = await result.response;
            let text = response.text();
            
            console.log(`Success with model ${modelName}. Raw Output:`, text);
            
            // Clean up markdown block if the model outputs it despite the prompt
            text = text.replace(/```json/gi, '').replace(/```/g, '').trim();
            
            return JSON.parse(text);
        } catch (error) {
            console.warn(`Model ${modelName} failed:`, error.message);
            lastError = error;
            
            // If the error isn't about the model missing (404), it's probably an API Key/Auth error
            if (!error.message.includes('404') && !error.message.includes('not found')) {
                throw new Error(error.message);
            }
        }
    }

    throw new Error(lastError?.message || "Failed to find a supported Gemini model on your API tier.");
};
