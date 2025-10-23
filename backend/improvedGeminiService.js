// improvedGeminiService.js
const { GoogleGenerativeAI } = require('@google/generative-ai');
require('dotenv').config();

// Check if API key is configured
const API_KEY = process.env.GEMINI_API_KEY;

if (!API_KEY || API_KEY === 'your_gemini_api_key_here') {
  console.warn('⚠️ GEMINI_API_KEY not configured. Chatbot will use fallback responses.');
}

const genAI = API_KEY && API_KEY !== 'your_gemini_api_key_here' 
  ? new GoogleGenerativeAI(API_KEY) 
  : null;

// Enhanced disease and fertilizer database
const diseaseDatabase = {
  "Early Blight": {
    symptoms: "Dark spots on lower leaves, yellowing, defoliation, concentric rings on spots",
    prevention: "Proper spacing, avoid overhead watering, crop rotation, remove plant debris",
    treatment: "Remove affected leaves, apply fungicide, improve air circulation, avoid wetting leaves",
    severity: "High",
    season: "Wet conditions"
  },
  "Bacterial Spot": {
    symptoms: "Small dark spots on leaves and fruit, water-soaked appearance, yellow halos",
    prevention: "Use disease-free seeds, avoid overhead watering, proper spacing",
    treatment: "Remove affected parts, apply copper fungicide, improve air circulation",
    severity: "Medium",
    season: "Warm and humid"
  },
  "Leaf Mold": {
    symptoms: "Yellow spots on upper leaf surface, fuzzy gray mold on underside",
    prevention: "Good air circulation, avoid overhead watering, proper spacing",
    treatment: "Remove affected leaves, apply fungicide, improve ventilation",
    severity: "Medium",
    season: "High humidity"
  },
  "Leaf Miner": {
    symptoms: "White or brown tunnels in leaves, leaf damage, reduced photosynthesis",
    prevention: "Remove affected leaves, use row covers, beneficial insects",
    treatment: "Remove infested leaves, apply neem oil, introduce beneficial insects",
    severity: "Low",
    season: "Any season"
  },
  "Mosaic Virus": {
    symptoms: "Mottled yellow and green patterns on leaves, stunted growth, distorted leaves",
    prevention: "Use virus-free seeds, control aphids, avoid touching plants when wet",
    treatment: "Remove infected plants, control aphids, disinfect tools",
    severity: "High",
    season: "Any season"
  },
  "Septoria": {
    symptoms: "Small dark spots with yellow halos on leaves, defoliation",
    prevention: "Mulch around plants, avoid overhead watering, proper spacing",
    treatment: "Remove affected leaves, apply fungicide, improve air circulation",
    severity: "Medium",
    season: "Wet conditions"
  },
  "Spider Mites": {
    symptoms: "Tiny webs on leaves, yellow stippling, leaf drop",
    prevention: "Regular inspection, proper humidity, beneficial insects",
    treatment: "Spray with water, apply neem oil, introduce predatory mites",
    severity: "Low",
    season: "Dry conditions"
  },
  "Yellow Leaf Curl Virus": {
    symptoms: "Yellowing and curling of leaves, stunted growth, reduced fruit",
    prevention: "Use resistant varieties, control whiteflies, remove weeds",
    treatment: "Remove infected plants, control whiteflies, use resistant varieties",
    severity: "High",
    season: "Any season"
  },
  "Healthy": {
    symptoms: "Green, firm leaves, normal growth, no spots or discoloration",
    prevention: "Maintain good growing conditions, regular monitoring",
    treatment: "Continue current care practices, monitor for early signs of problems",
    severity: "None",
    season: "All seasons"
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
    warnings: "May have strong odor, avoid over-application",
    bestFor: ["Early Blight", "Bacterial Spot", "General health"]
  },
  "Compost": {
    type: "organic",
    composition: { N: 1.5, P: 1.0, K: 1.5 },
    dosage: { seedling: "200g", vegetative: "400g", flowering: "600g" },
    application: "Mix with soil or top-dress around plants",
    frequency: "Every 45 days",
    benefits: "Improves soil structure, provides micronutrients, retains moisture",
    warnings: "Ensure compost is well-rotted to avoid burning roots",
    bestFor: ["All diseases", "General health", "Soil improvement"]
  },
  "NPK 10-10-10": {
    type: "inorganic",
    composition: { N: 10, P: 10, K: 10 },
    dosage: { seedling: "5g", vegetative: "10g", flowering: "15g" },
    application: "Dissolve in water and apply to soil",
    frequency: "Every 14 days",
    benefits: "Balanced nutrients, quick absorption, precise application",
    warnings: "Don't over-apply, can burn roots if misused",
    bestFor: ["General health", "Nutrient deficiency"]
  },
  "Bone Meal": {
    type: "organic",
    composition: { N: 3, P: 15, K: 0 },
    dosage: { seedling: "20g", vegetative: "40g", flowering: "60g" },
    application: "Mix with soil at planting or side-dress",
    frequency: "Every 60 days",
    benefits: "High phosphorus for root development, slow-release",
    warnings: "May attract animals, use sparingly",
    bestFor: ["Root development", "Flowering", "Fruiting"]
  },
  "Fish Emulsion": {
    type: "organic",
    composition: { N: 5, P: 2, K: 2 },
    dosage: { seedling: "10ml", vegetative: "20ml", flowering: "30ml" },
    application: "Dilute in water and apply to soil",
    frequency: "Every 21 days",
    benefits: "Quick nitrogen boost, micronutrients, soil microbes",
    warnings: "Strong smell, dilute properly to avoid burning",
    bestFor: ["Nitrogen deficiency", "General health"]
  },
  "Copper Fungicide": {
    type: "inorganic",
    composition: { Cu: 50 },
    dosage: { seedling: "2ml", vegetative: "3ml", flowering: "4ml" },
    application: "Spray on affected leaves",
    frequency: "Every 7-10 days",
    benefits: "Effective against fungal diseases",
    warnings: "Don't overuse, can be toxic to beneficial insects",
    bestFor: ["Early Blight", "Leaf Mold", "Septoria"]
  }
};

// Fallback responses when Gemini is not available
const fallbackResponses = {
  "greeting": "Hello! I'm your tomato plant care assistant. I can help you with disease identification, fertilizer recommendations, and general plant care advice. What would you like to know?",
  "disease_help": "I can help you identify tomato diseases like Early Blight, Bacterial Spot, Leaf Mold, and more. I can also suggest both organic and inorganic treatments. What specific disease are you dealing with?",
  "fertilizer_help": "I can recommend fertilizers based on your plant's needs. I have information about organic options like Neem Cake and Compost, as well as inorganic fertilizers like NPK. What's your plant's current growth stage?",
  "general_help": "I'm here to help with tomato plant care! I can assist with disease identification, fertilizer recommendations, soil advice, and general growing tips. What do you need help with?",
  "error": "I'm having trouble connecting to my knowledge base right now. Please try again in a moment, or feel free to ask about tomato diseases, fertilizers, or plant care!"
};

const getGeminiResponse = async (userMessage, context = {}) => {
  try {
    // Check if Gemini is properly configured
    if (!genAI) {
      console.log('🤖 Using fallback response (Gemini not configured)');
      return getFallbackResponse(userMessage, context);
    }

    console.log('🤖 Processing with Gemini AI...');
    const model = genAI.getGenerativeModel({ model: "gemini-pro" });
    
    const systemPrompt = `You are TomatoBot, a specialized AI assistant for tomato plant care and disease management. You are an expert in:

🌱 TOMATO PLANT CARE:
- Disease identification and treatment
- Organic and inorganic fertilizer recommendations  
- Soil management and plant nutrition
- Growth stages and seasonal care
- Pest and disease prevention

📋 YOUR KNOWLEDGE BASE:
Disease Database: ${JSON.stringify(diseaseDatabase, null, 2)}

Fertilizer Database: ${JSON.stringify(fertilizerDatabase, null, 2)}

🎯 RESPONSE GUIDELINES:
1. Be friendly, helpful, and encouraging
2. Use emojis to make responses engaging
3. Provide specific, actionable advice
4. Include both organic and inorganic options when relevant
5. Consider the user's context: ${JSON.stringify(context, null, 2)}
6. Give step-by-step instructions when appropriate
7. Always mention safety precautions for chemical treatments
8. Be conversational but professional

User Question: ${userMessage}

Respond as TomatoBot with helpful, specific advice:`;

    const result = await model.generateContent(systemPrompt);
    const response = await result.response;
    const text = response.text();
    
    console.log('✅ Gemini response received');
    return text;
    
  } catch (error) {
    console.error('❌ Gemini API Error:', error.message);
    console.log('🤖 Falling back to local responses...');
    return getFallbackResponse(userMessage, context);
  }
};

const getFallbackResponse = (userMessage, context = {}) => {
  const message = userMessage.toLowerCase();
  
  // Greeting detection
  if (message.includes('hello') || message.includes('hi') || message.includes('hey')) {
    return fallbackResponses.greeting;
  }
  
  // Disease-related queries
  if (message.includes('disease') || message.includes('sick') || message.includes('problem') || 
      message.includes('blight') || message.includes('spot') || message.includes('mold')) {
    return `🌱 I can help with tomato diseases! Common issues include:

🔴 **Early Blight**: Dark spots with concentric rings
🟡 **Bacterial Spot**: Small dark spots with yellow halos  
🟢 **Leaf Mold**: Yellow spots with fuzzy gray underside
🕷️ **Spider Mites**: Tiny webs and yellow stippling

For treatment, I recommend:
• **Organic**: Neem oil, copper fungicide, remove affected leaves
• **Inorganic**: Chemical fungicides, proper spacing, good air circulation

What specific symptoms are you seeing? I can provide detailed treatment plans! 🌿`;
  }
  
  // Fertilizer queries
  if (message.includes('fertilizer') || message.includes('nutrient') || message.includes('feed')) {
    return `🌿 Here are my fertilizer recommendations:

**ORGANIC OPTIONS:**
🌱 **Neem Cake**: 50-150g per plant, every 30 days
🍃 **Compost**: 200-600g per plant, every 45 days  
🐟 **Fish Emulsion**: 10-30ml per plant, every 21 days
🦴 **Bone Meal**: 20-60g per plant, every 60 days

**INORGANIC OPTIONS:**
⚗️ **NPK 10-10-10**: 5-15g per plant, every 14 days
🧪 **Copper Fungicide**: 2-4ml per plant, every 7-10 days

What's your plant's current growth stage? I can give specific dosage recommendations! 🌱`;
  }
  
  // General care
  if (message.includes('care') || message.includes('grow') || message.includes('plant')) {
    return `🌱 **Tomato Plant Care Tips:**

🌞 **Light**: 6-8 hours of direct sunlight daily
💧 **Water**: Deep watering 2-3 times per week
🌡️ **Temperature**: 65-85°F ideal
🌱 **Soil**: Well-draining, pH 6.0-6.8
✂️ **Pruning**: Remove suckers, support with stakes
🐛 **Pests**: Regular inspection, beneficial insects

**Growth Stages:**
🌱 **Seedling** (0-3 weeks): Gentle care, consistent moisture
🌿 **Vegetative** (3-8 weeks): Regular feeding, support
🌸 **Flowering** (8-12 weeks): Balanced nutrients, pollination
🍅 **Fruiting** (12+ weeks): Potassium-rich feeding

Need specific advice for any stage? I'm here to help! 🌿`;
  }
  
  // Default response
  return fallbackResponses.general_help;
};

// Test function to verify Gemini connection
const testGeminiConnection = async () => {
  try {
    if (!genAI) {
      console.log('⚠️ Gemini not configured - using fallback mode');
      return false;
    }
    
    const model = genAI.getGenerativeModel({ model: "gemini-pro" });
    const result = await model.generateContent("Hello, are you working?");
    const response = await result.response;
    console.log('✅ Gemini connection successful:', response.text());
    return true;
  } catch (error) {
    console.error('❌ Gemini connection failed:', error.message);
    return false;
  }
};

module.exports = {
  getGeminiResponse,
  testGeminiConnection,
  diseaseDatabase,
  fertilizerDatabase,
  fallbackResponses
};
