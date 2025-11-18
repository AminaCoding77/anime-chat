import { prisma } from "@/lib/db";
import Link from "next/link";

export const CharacterPage = async () => {
  const characters = await prisma.character.findMany();

  if (characters.length === 0)
    return (
      <p className="text-center text-gray-500 pt-4">
        No characters present. Create one first.
      </p>
    );

  return (
    <div className="w-screen flex flex-col items-center mt-10">
      <div className="text-[30px]">Choose your character</div>
      <div className="flex flex-col items-center mt-20 p-6 gap-4 border border-solid ">
        {characters.map((character) => {
          return (
            <Link href={`/chat/${character.id}`} key={character.id}>
              <div className="bg-blue-300 text-black p-2 rounded">
                <strong>{character.name}</strong> {character.id}
              </div>
            </Link>
          );
        })}
      </div>
    </div>
  );
};
