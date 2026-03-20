import { GoogleGenAI } from '@google/genai';

export default async function handler(req: any, res: any) {
  // Only allow POST requests
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  try {
    // Vercel Node.js runtime automatically parses the body for us
    const { prompt, config: modelConfig } = req.body;

    if (!prompt) {
      return res.status(400).json({ error: 'Prompt is required' });
    }

    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      return res.status(500).json({ error: 'GEMINI_API_KEY environment variable is not configured' });
    }

    // Initialize Gemini with the server-side API key
    const genAI = new GoogleGenAI({ apiKey });
    
    // Use the required model: gemini-2.5-flash
    const response = await genAI.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
      config: modelConfig,
    });

    // Return the response text in the required format
    return res.status(200).json({ text: response.text });
  } catch (error: any) {
    console.error('Gemini API Error:', error);
    return res.status(500).json({ 
      error: error.message || 'Internal server error during Gemini API call' 
    });
  }
}
