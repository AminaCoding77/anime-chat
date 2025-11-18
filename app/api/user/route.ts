import { prisma } from "@/lib/db";
import { NextResponse } from "next/server";

export const POST = async (req: Request, res: Response) => {
  const body = await req.json();
  const { name, systemPrompt } = body;

  const createdCharacter = await prisma.character.create({
    data: {
      name: name,
      systemPrompt: systemPrompt,
    },
  });

  return NextResponse.json(createdCharacter);
};
