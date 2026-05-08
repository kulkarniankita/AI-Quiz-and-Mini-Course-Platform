import OpenAI from "openai";

const apiKey = process.env.OPENAI_API_KEY;
const openai = new OpenAI({ apiKey });

export const autoCompleteText = async ({
  text,
}: {
  text: FormDataEntryValue;
}) => {
  const response = await openai.chat.completions.create({
    messages: [
      {
        role: "system",
        content:
          "You are a grocery assistant. The user is typing a grocery item. Auto-complete it to the most likely grocery item name. Return JSON with key completed_text containing just the full item name (e.g. if they type 'ora' return 'Orange', if they type 'ban' return 'Banana'). Only return a single grocery item name.",
      },
      {
        role: "user",
        content: text as string,
      },
    ],
    response_format: {
      type: "json_object",
    },
    model: "gpt-3.5-turbo",
  });

  const messageContent = response.choices[0].message?.content || "";

  return JSON.parse(messageContent);
};
