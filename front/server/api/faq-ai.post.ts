import { randomUUID } from "node:crypto";

interface LangflowResponseNode {
  outputs?: Array<{
    outputs?: Array<{
      results?: {
        message?: {
          text?: string;
        };
      };
    }>;
  }>;
}

const extractAnswer = (payload: unknown): string | null => {
  const body = payload as LangflowResponseNode | undefined;
  return body?.outputs?.[0]?.outputs?.[0]?.results?.message?.text?.trim() || null;
};

export default defineEventHandler(async (event) => {
  const config = useRuntimeConfig();
  const { question } = await readBody<{ question?: string }>(event);

  if (!question || !question.trim()) {
    throw createError({ statusCode: 400, statusMessage: "Question is required" });
  }

  if (!config.langflowApiKey || !config.langflowRunUrl) {
    throw createError({ statusCode: 500, statusMessage: "Langflow is not configured" });
  }

  const response = await $fetch<unknown>(config.langflowRunUrl, {
    method: "POST",
    headers: {
      "x-api-key": config.langflowApiKey,
    },
    body: {
      output_type: "chat",
      input_type: "chat",
      input_value: question.trim(),
      session_id: randomUUID(),
    },
  });

  const answer = extractAnswer(response) ?? "Ответ не найден. Попробуйте переформулировать вопрос.";
  return { answer };
});
