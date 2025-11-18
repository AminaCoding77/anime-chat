// "use client";
import { useParams } from "next/navigation";
import { prisma } from "@/lib/db";
import { useEffect, useState } from "react";

type CharacterType = {
  id: string;
  name: string;
  systemPrompt: string;
};

const Chat = async () => {
  //   const params = useParams();
  const characterId = params.characterId as string;
  //   const [character, setCharacter] = useState<CharacterType | null>(null);

  //   const BringCharacter = async () => {
  const character = await prisma.character.findUnique({
    where: { id: characterId },
  });

  //     setCharacter(character);
  //   };

  //   useEffect(() => {
  //     BringCharacter();
  //   }, []);
  return (
    <div>
      <div>{character?.name}</div>
      <div>{character?.systemPrompt}</div>
    </div>
  );
};

export default Chat;
