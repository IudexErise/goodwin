import { NextRequest, NextResponse } from 'next/server';
import OpenAI from 'openai';

export async function POST(req: NextRequest) {
  const openai = new OpenAI({
    apiKey: process.env.SECRET_KEY,
  });
  console.log(req);
  const input = await req.json();
  const tale = input.tale;
  const voice = input.voice;

  try {
    const audio = await openai.audio.speech.create({
      model: 'tts-1-hd',
      voice: voice,
      input: tale,
    });
    const buffer = Buffer.from(await audio.arrayBuffer());
    return NextResponse.json(buffer);
  } catch (error) {
    throw new Error(`Error: ${error}`);
  }
}
