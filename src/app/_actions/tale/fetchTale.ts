import { OptionsFetchTale } from "./_lib/types";
import { formatRawTale } from "./_lib/utils";

/**
 * ServerAction для генерирования сказки через ChatGPT на основе промпта
 */
export async function fetchTale(prompt: string, options: OptionsFetchTale) {
  const apiUrl = "https://api.openai.com/v1/chat/completions";

  const data = {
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
    temperature: 0.7,
    max_tokens: 4096,
  };

  try {
    const response = await fetch(apiUrl, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        // Authorization: `Bearer ${process.env.SECRET_KEY}`,
        Authorization: ``,
      },
      body: JSON.stringify(data),
      cache: "no-store",
    });

    const result = await response.json();
    if (result.error) {
      throw new Error(
        result.error?.message || "Произошла ошибка при генерировании сказки"
      );
    }

    const rawTale = result?.choices?.[0]?.message?.content || null;
    const tale = formatRawTale(JSON.parse(rawTale), options);

    return tale;
  } catch (error) {
    console.error("Error OPEN_API REQUEST:", error);

    throw error;
  }
}
