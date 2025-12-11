import axios from "axios";
const OPENAI_API_KEY = "";
const OPENAI_API_BASE_URL = "https://api.openai.com";

const api = axios.create({
  baseURL: OPENAI_API_BASE_URL,
  headers: {
    Authorization: `Bearer ${OPENAI_API_KEY}`,
    "Content-Type": "application/json",
  },
});

export const generateTale = async (prompt: string): Promise<string> => {
  try {
    const response = await api.post(
      `${OPENAI_API_BASE_URL}/v1/chat/completions`,
      {
        model: "gpt-4o-2024-08-06",
        response_format: {
          type: "json_object",
        },
        messages: [
          {
            role: "user",
            content: prompt,
          },
        ],
        max_tokens: 4096,
        temperature: 0.7,
      }
    );
    console.log(`waiting`);
    return response.data.choices[0].message.content;
  } catch (error) {
    throw new Error(`Failed to generate text: ${error}`);
  }
};

export const textToSpeech = async (input: string): Promise<string> => {
  try {
    const response = await api.post(
      `${OPENAI_API_BASE_URL}/v1/audio/speech`,
      {
        model: "tts-1-hd",
        voice: "nova",
        input: input,
      },
      { responseType: "blob" }
    );
    return URL.createObjectURL(response.data);
  } catch (error) {
    throw new Error(`Error: ${error}`);
  }
};
