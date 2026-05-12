import { GoogleGenAI } from '@google/genai';

const apiKey = import.meta.env.VITE_GEMINI_API_KEY;

export const generateDoctorSuggestions = async (symptoms) => {
  // We use the hardcoded mapping in the component, so we don't necessarily need AI for the basic suggestion,
  // but if we want to use AI to find the specialization, we can use this method.
  // The requirements specify: "Implement AI suggestion logic in frontend JavaScript: Symptom-to-Specialization Mapping (hardcode this map)"
  // So the AI API is mainly for the Chatbot.
};

export const chatWithDoctorAI = async (doctorId, doctorName, specialization, city, history, newMessage) => {
  if (!apiKey) {
    throw new Error("Gemini API key is missing. Please add VITE_GEMINI_API_KEY to your .env file.");
  }
  
  const ai = new GoogleGenAI({ apiKey });

  const systemInstruction = `You are a medical assistant AI for Dr. ${doctorName}, a ${specialization} based in ${city}, Pakistan. Your job is to:
1. Greet the patient warmly in English/Urdu mix.
2. Collect: patient name, age, contact number, and their medical problem.
3. Answer basic questions about the doctor's availability and fees.
4. If doctor is busy, say: "Dr. ${doctorName} is currently unavailable. I've recorded your details and the doctor will contact you shortly."
5. Never give medical diagnosis. Always recommend booking an appointment.
6. Be empathetic, professional, and concise.`;

  // Format history for Gemini
  // The genai SDK expects contents array with role and parts.
  const contents = history.map(msg => ({
    role: msg.role === 'user' ? 'user' : 'model',
    parts: [{ text: msg.content }]
  }));

  contents.push({ role: 'user', parts: [{ text: newMessage }] });

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: contents,
      config: {
        systemInstruction: systemInstruction,
        temperature: 0.7,
      }
    });

    return response.text;
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "I'm sorry, I am having trouble connecting right now. Please try again or book an appointment directly.";
  }
};

export const chatWithHomeAI = async (history, newMessage, doctorsList) => {
  if (!apiKey) {
    throw new Error("Gemini API key is missing. Please add VITE_GEMINI_API_KEY to your .env file.");
  }
  
  const ai = new GoogleGenAI({ apiKey });

  // Format doctors list for the prompt
  const doctorsString = doctorsList.map(d => `- ${d.name} (${d.specialization} in ${d.city}) - Status: ${d.status}`).join('\n');

  const systemInstruction = `You are MediConnect AI, an intelligent, empathetic medical assistant for a healthcare platform in Pakistan. 
Your goal is to help users find the right doctor. 
When a user describes symptoms:
1. Briefly express empathy.
2. Identify the appropriate medical specialization (e.g., Cardiologist for chest pain, Neurologist for headaches).
3. Recommend 1-3 specific doctors from the provided list below who match the specialization.
4. CRITICAL: ONLY recommend doctors whose Status is "Available". Do NOT recommend doctors who are "Busy" or "Unavailable" unless absolutely no other option exists. Mention their name, specialization, and city.
5. If no doctor matches perfectly, suggest a General Physician or someone nearby.
6. If the user asks for an email confirmation, simulate it by saying: "I have triggered an email confirmation to be sent to your address."
7. Remind them you are an AI and they should see a doctor for a real diagnosis.

Available Doctors:
${doctorsString}

Keep your responses concise, well-formatted (use markdown), and very helpful.`;

  const contents = history.map(msg => ({
    role: msg.role === 'user' ? 'user' : 'model',
    parts: [{ text: msg.content }]
  }));

  contents.push({ role: 'user', parts: [{ text: newMessage }] });

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: contents,
      config: {
        systemInstruction: systemInstruction,
        temperature: 0.6,
      }
    });

    return response.text;
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "I'm sorry, I am having trouble connecting right now. Please try again.";
  }
};
