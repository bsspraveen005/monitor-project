const { GoogleGenerativeAI } = require('@google/generative-ai');

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

const translateText = async (text, targetLang, sourceLang = 'auto') => {
  try {
    const model = genAI.getGenerativeModel({ model: 'gemini-1.5-flash' });
    const prompt = `Translate the following text to ${targetLang}. 
    ${sourceLang !== 'auto' ? `Source language is ${sourceLang}.` : 'Detect the source language automatically.'}
    Only return the translated text without any explanations or extra characters.
    Text: "${text}"`;

    const result = await model.generateContent(prompt);
    const response = await result.response;
    return response.text().trim();
  } catch (error) {
    console.error('Gemini Translation Error:', error);
    return text; // Fallback to original text
  }
};

const getSuggestions = async (messageContext, userLang) => {
  try {
    const model = genAI.getGenerativeModel({ model: 'gemini-1.5-flash' });
    const prompt = `Based on the following chat context, provide 3 short, helpful reply suggestions in ${userLang}.
    Context: ${messageContext}
    Format the output as a simple JSON array of strings: ["suggestion1", "suggestion2", "suggestion3"]
    Only return the JSON.`;

    const result = await model.generateContent(prompt);
    const response = await result.response;
    const text = response.text().trim();
    return JSON.parse(text.substring(text.indexOf('['), text.lastIndexOf(']') + 1));
  } catch (error) {
    console.error('Gemini Suggestion Error:', error);
    return [];
  }
};

const fixGrammar = async (text, targetLang) => {
  try {
    const model = genAI.getGenerativeModel({ model: 'gemini-1.5-flash' });
    const prompt = `Improve the grammar and clarity of the following text while keeping it in ${targetLang}.
    Text: "${text}"
    Only return the improved text.`;

    const result = await model.generateContent(prompt);
    const response = await result.response;
    return response.text().trim();
  } catch (error) {
    console.error('Gemini Grammar Error:', error);
    return text;
  }
};

module.exports = {
  translateText,
  getSuggestions,
  fixGrammar
};
