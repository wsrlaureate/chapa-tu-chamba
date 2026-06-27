export const runtime = 'nodejs';

const DEFAULT_MODEL_ID = 'eleven_multilingual_v2';
const MAX_TEXT_LENGTH = 1200;

interface TextToSpeechPayload {
  text?: unknown;
  voiceId?: unknown;
  modelId?: unknown;
}

function getString(value: unknown): string {
  return typeof value === 'string' ? value.trim() : '';
}

export async function POST(request: Request) {
  const apiKey = process.env.ELEVENLABS_API_KEY;

  if (!apiKey) {
    return Response.json(
      { error: 'Falta configurar ELEVENLABS_API_KEY en .env.local.' },
      { status: 500 }
    );
  }

  let payload: TextToSpeechPayload;

  try {
    payload = (await request.json()) as TextToSpeechPayload;
  } catch {
    return Response.json({ error: 'El cuerpo de la solicitud no es JSON valido.' }, { status: 400 });
  }

  const text = getString(payload.text);
  const voiceId = getString(payload.voiceId);
  const modelId = getString(payload.modelId) || process.env.ELEVENLABS_MODEL_ID || DEFAULT_MODEL_ID;

  if (!text) {
    return Response.json({ error: 'Falta el texto para generar la voz.' }, { status: 400 });
  }

  if (text.length > MAX_TEXT_LENGTH) {
    return Response.json(
      { error: `El texto supera el limite de ${MAX_TEXT_LENGTH} caracteres.` },
      { status: 400 }
    );
  }

  if (!voiceId) {
    return Response.json({ error: 'Falta el voiceId de ElevenLabs.' }, { status: 400 });
  }

  const response = await fetch(
    `https://api.elevenlabs.io/v1/text-to-speech/${encodeURIComponent(voiceId)}/stream?output_format=mp3_44100_128`,
    {
      method: 'POST',
      headers: {
        Accept: 'audio/mpeg',
        'Content-Type': 'application/json',
        'xi-api-key': apiKey,
      },
      body: JSON.stringify({
        text,
        model_id: modelId,
        voice_settings: {
          stability: 0.42,
          similarity_boost: 0.85,
          style: 0.25,
          use_speaker_boost: true,
        },
      }),
    }
  );

  if (!response.ok || !response.body) {
    const details = await response.text().catch(() => '');
    return Response.json(
      {
        error: 'ElevenLabs no pudo generar el audio.',
        details: details.slice(0, 300),
      },
      { status: response.status || 502 }
    );
  }

  return new Response(response.body, {
    status: 200,
    headers: {
      'Cache-Control': 'no-store',
      'Content-Type': response.headers.get('content-type') || 'audio/mpeg',
    },
  });
}
