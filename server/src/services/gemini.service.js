const { GoogleGenerativeAI } = require("@google/generative-ai");
require('dotenv').config();

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

const generateStream = async (systemInstruction, history, message, config = {}) => {
    try {
        const model = genAI.getGenerativeModel({
            model: "gemini-2.5-flash-lite",
            systemInstruction: systemInstruction
        });

        const chat = model.startChat({
            history: history,
            generationConfig: {
                temperature: config.temperature || 0.7,
                maxOutputTokens: config.max_tokens || 2048,
                topP: 0.95,
                topK: 40
            }
        });

        const result = await chat.sendMessageStream(message);
        return result;
    } catch (error) {
        console.error("Gemini API Error:", error);
        throw error;
    }
};

module.exports = { generateStream };
