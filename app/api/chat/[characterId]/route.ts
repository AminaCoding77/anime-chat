import { prisma } from "@/lib/db";
import { NextResponse } from "next/server";
import { GoogleGenerativeAI } from "@google/generative-ai";

const genAI = new GoogleGenerativeAI("AIzaSyBMQe41ynBdpqvyAp_bazHMjXyE2n3x_Ik");
const ai = genAI.getGenerativeModel({ model: "gemini-2.0-flash" });

export async function POST(
  req: Request,
  context: { params: Promise<{ characterId: string }> }
) {
  try {
    const { characterId } = await context.params;
    const { message } = await req.json();

    const character = await prisma.character.findUnique({
      where: { id: characterId },
    });

    if (!character) {
      return NextResponse.json(
        { error: "character not found!" },
        { status: 404 }
      );
    }

    const prompt = [
      {
        role: "user",
        parts: [{ text: `SYSTEM INSTRUCTION:\n${character.systemPrompt}` }],
      },

      {
        role: "user",
        parts: [{ text: message }],
      },
    ];

    const results = await ai.generateContent({
      contents: prompt,
    });

    const reply = results.response.text();

    await prisma.messages.createMany({
      data: [
        { role: "user", content: message, characterId },
        { role: "assistant", content: reply, characterId },
      ],
    });

    return NextResponse.json(reply);
  } catch (error) {
    console.log(error);
    return NextResponse.json({ error: "Medkue error ntr" }, { status: 500 });
  }
}

export async function GET(
  req: Request,
  context: { params: Promise<{ characterId: string }> }
) {
  const { characterId } = await context.params;
  const character = await prisma.character.findUnique({
    where: { id: characterId },
  });

  return NextResponse.json(character);
}
