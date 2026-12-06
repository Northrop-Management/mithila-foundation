const supportedTargets = new Set(["hi", "mai"]);
const maxTextsPerRequest = 50;
const maxTextLength = 5000;
const maxRequestCharacters = 30000;
const isValidTexts = (value: unknown): value is string[] =>
  Array.isArray(value) &&
  value.length > 0 &&
  value.length <= maxTextsPerRequest &&
  value.every(
    (text) =>
      typeof text === "string" &&
      text.trim().length > 0 &&
      text.length <= maxTextLength,
  );

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function badRequest(message: string) {
  return Response.json({ error: message }, { status: 400 });
}

export async function POST(request: Request) {
  const apiKey = process.env.GOOGLE_TRANSLATE_API_KEY;
  if (!apiKey) {
    return Response.json(
      { error: "Google Cloud Translation is not configured on this server." },
      { status: 503 },
    );
  }

  let payload: unknown;
  try {
    payload = await request.json();
  } catch {
    return badRequest("Submit a valid translation request.");
  }

  if (!isRecord(payload)) {
    return badRequest("Submit a valid translation request.");
  }

  const targetLanguage = payload.targetLanguage;
  const texts = payload.texts;
  if (
    typeof targetLanguage !== "string" ||
    !supportedTargets.has(targetLanguage)
  ) {
    return badRequest("The requested target language is not supported.");
  }

  if (!isValidTexts(texts)) {
    return badRequest("The translation text is empty or exceeds request limits.");
  }

  const sourceTexts = texts;
  if (
    sourceTexts.reduce((total, text) => total + text.length, 0) >
    maxRequestCharacters
  ) {
    return badRequest("The translation request exceeds the character limit.");
  }

  let googleResponse: Response;
  try {
    googleResponse = await fetch(
      `https://translation.googleapis.com/language/translate/v2?key=${encodeURIComponent(apiKey)}`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          q: sourceTexts,
          source: "en",
          target: targetLanguage,
          format: "text",
        }),
        signal: AbortSignal.timeout(10000),
      },
    );
  } catch {
    console.error("Google Cloud Translation request failed before a response.");
    return Response.json(
      { error: "Google Cloud Translation could not be reached. Please retry." },
      { status: 502 },
    );
  }

  if (!googleResponse.ok) {
    console.error(
      `Google Cloud Translation returned status ${googleResponse.status}.`,
    );
    return Response.json(
      { error: "Google Cloud Translation rejected the request. Please retry." },
      { status: 502 },
    );
  }

  let googlePayload: unknown;
  try {
    googlePayload = await googleResponse.json();
  } catch {
    console.error("Google Cloud Translation returned invalid JSON.");
    return Response.json(
      { error: "Google Cloud Translation returned an invalid response." },
      { status: 502 },
    );
  }

  const data = isRecord(googlePayload) ? googlePayload.data : undefined;
  const rawTranslations = isRecord(data) ? data.translations : undefined;
  if (!Array.isArray(rawTranslations)) {
    console.error("Google Cloud Translation returned incomplete results.");
    return Response.json(
      { error: "Google Cloud Translation returned incomplete results." },
      { status: 502 },
    );
  }

  const translatedTexts: string[] = [];
  for (const translation of rawTranslations) {
    if (
      !isRecord(translation) ||
      typeof translation.translatedText !== "string"
    ) {
      console.error("Google Cloud Translation returned incomplete results.");
      return Response.json(
        { error: "Google Cloud Translation returned incomplete results." },
        { status: 502 },
      );
    }

    translatedTexts.push(translation.translatedText);
  }

  if (translatedTexts.length !== sourceTexts.length) {
    console.error("Google Cloud Translation returned incomplete results.");
    return Response.json(
      { error: "Google Cloud Translation returned incomplete results." },
      { status: 502 },
    );
  }

  const translations = sourceTexts.map((sourceText, index) => {
    const translatedText = translatedTexts[index];
    if (translatedText === undefined) {
      throw new Error("Missing Google Cloud Translation result.");
    }

    return { sourceText, translatedText };
  });

  return Response.json({
    translations,
  });
}
