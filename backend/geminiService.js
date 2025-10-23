// geminiService.js
const { GoogleGenerativeAI } = require('@google/generative-ai');
require('dotenv').config();

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

// Disease and fertilizer database
const diseaseDatabase = {
  "Early Blight": {
    symptoms: "Dark spots on lower leaves, yellowing, defoliation, concentric rings on spots",
    prevention: "Proper spacing, avoid overhead watering, crop rotation, remove plant debris",
    treatment: "Remove affected leaves, apply fungicide, improve air circulation, avoid wetting leaves"
  },
  "Bacterial Spot": {
    symptoms: "Small dark spots on leaves and fruit, water-soaked appearance, yellow halos",
    prevention: "Use disease-free seeds, avoid overhead watering, proper spacing",
    treatment: "Remove affected parts, apply copper fungicide, improve air circulation"
  },
  "Leaf Mold": {
    symptoms: "Yellow spots on upper leaf surface, fuzzy gray mold on underside",
    prevention: "Good air circulation, avoid overhead watering, proper spacing",
    treatment: "Remove affected leaves, apply fungicide, improve ventilation"
  },
  "Leaf Miner": {
    symptoms: "White or brown tunnels in leaves, leaf damage, reduced photosynthesis",
    prevention: "Remove affected leaves, use row covers, beneficial insects",
    treatment: "Remove infested leaves, apply neem oil, introduce beneficial insects"
  },
  "Mosaic Virus": {
    symptoms: "Mottled yellow and green patterns on leaves, stunted growth, distorted leaves",
    prevention: "Use virus-free seeds, control aphids, avoid touching plants when wet",
    treatment: "Remove infected plants, control aphids, disinfect tools"
  },
  "Septoria": {
    symptoms: "Small dark spots with yellow halos on leaves, defoliation",
    prevention: "Mulch around plants, avoid overhead watering, proper spacing",
    treatment: "Remove affected leaves, apply fungicide, improve air circulation"
  },
  "Spider Mites": {
    symptoms: "Tiny webs on leaves, yellow stippling, leaf drop",
    prevention: "Regular inspection, proper humidity, beneficial insects",
    treatment: "Spray with water, apply neem oil, introduce predatory mites"
  },
  "Yellow Leaf Curl Virus": {
    symptoms: "Yellowing and curling of leaves, stunted growth, reduced fruit",
    prevention: "Use resistant varieties, control whiteflies, remove weeds",
    treatment: "Remove infected plants, control whiteflies, use resistant varieties"
  },
  "Healthy": {
    symptoms: "Green, firm leaves, normal growth, no spots or discoloration",
    prevention: "Maintain good growing conditions, regular monitoring",
    treatment: "Continue current care practices, monitor for early signs of problems"
  }
};

const fertilizerDatabase = {
  "Neem Cake": {
    type: "organic",
    composition: { N: 2.5, P: 0.5, K: 0.5 },
    dosage: { seedling: "50g", vegetative: "100g", flowering: "150g" },
    application: "Mix with soil or apply around plant base",
    frequency: "Every 30 days",
    benefits: "Natural pest control, soil improvement, slow-release nutrients",
    warnings: "May have strong odor, avoid over-application"
  },
  "Compost": {
    type: "organic",
    composition: { N: 1.5, P: 1.0, K: 1.5 },
    dosage: { seedling: "200g", vegetative: "400g", flowering: "600g" },
    application: "Mix with soil or top-dress around plants",
    frequency: "Every 45 days",
    benefits: "Improves soil structure, provides micronutrients, retains moisture",
    warnings: "Ensure compost is well-rotted to avoid burning roots"
  },
  "NPK 10-10-10": {
    type: "inorganic",
    composition: { N: 10, P: 10, K: 10 },
    dosage: { seedling: "5g", vegetative: "10g", flowering: "15g" },
    application: "Dissolve in water and apply to soil",
    frequency: "Every 14 days",
    benefits: "Balanced nutrients, quick absorption, precise application",
    warnings: "Don't over-apply, can burn roots if misused"
  },
  "Bone Meal": {
    type: "organic",
    composition: { N: 3, P: 15, K: 0 },
    dosage: { seedling: "20g", vegetative: "40g", flowering: "60g" },
    application: "Mix with soil at planting or side-dress",
    frequency: "Every 60 days",
    benefits: "High phosphorus for root development, slow-release",
    warnings: "May attract animals, use sparingly"
  },
  "Fish Emulsion": {
    type: "organic",
    composition: { N: 5, P: 2, K: 2 },
    dosage: { seedling: "10ml", vegetative: "20ml", flowering: "30ml" },
    application: "Dilute in water and apply to soil",
    frequency: "Every 21 days",
    benefits: "Quick nitrogen boost, micronutrients, soil microbes",
    warnings: "Strong smell, dilute properly to avoid burning"
  }
};

const getGeminiResponse = async (userMessage, context = {}) => {
  try {
    const model = genAI.getGenerativeModel({ model: "gemini-pro" });
    
    const systemPrompt = `You are a helpful AI assistant specialized in tomato plant health. 
Your goal is to answer user questions about tomato diseases, fertilizers, and treatments using the provided database.

Important rules:
1. **Scope**: You only provide **text-based advice**. You do NOT process images.
2. **Disease Guidance**: Describe typical symptoms, preventive measures, and management tips.
3. **Fertilizer Recommendations**: Suggest fertilizers from the database with dosage, application method, and frequency.
4. **Non-Chemical Advice**: Suggest non-chemical treatments like removing infected leaves, pruning, crop rotation.
5. **Context Awareness**: Consider user-provided information (soil type, growth stage, weather).
6. **Response Style**: Use simple, clear language suitable for farmers. Provide step-by-step instructions.
7. **Do Not**: Suggest anything outside the database, give medical advice, or pretend to see images.

Disease Database:
${JSON.stringify(diseaseDatabase, null, 2)}

Fertilizer Database:
${JSON.stringify(fertilizerDatabase, null, 2)}

User Context: ${JSON.stringify(context, null, 2)}

User Question: ${userMessage}

Provide a helpful, accurate response based on the database and context.`;

    const result = await model.generateContent(systemPrompt);
    const response = await result.response;
    return response.text();
  } catch (error) {
    console.error('Gemini API Error:', error);
    return "I'm sorry, I'm having trouble connecting to my knowledge base. Please try again later or contact support.";
  }
};

module.exports = {
  getGeminiResponse,
  diseaseDatabase,
  fertilizerDatabase
};
