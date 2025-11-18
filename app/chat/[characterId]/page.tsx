"use client";
import { useParams } from "next/navigation";
import { prisma } from "@/lib/db";
import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";

type CharacterType = {
  id: string;
  name: string;
  systemPrompt: string;
};

const Chat = () => {
  const params = useParams();
  const characterId = params.characterId as string;
  const [character, setCharacter] = useState<CharacterType | null>(null);
  const [input, setInput] = useState("");
  const [reply, setReply] = useState("");

  const BringCharacter = async () => {
    const res = await fetch(`/api/chat/${characterId}`, {
      method: "GET",
    });

    if (res.ok) {
      const jsonRes = await res.json();
      setCharacter(jsonRes);
    } else {
      console.log("something wrong with bringing character");
    }
  };

  const SendChat = async () => {
    const res = await fetch(`/api/chat/${characterId}`, {
      method: "POST",
      body: JSON.stringify({
        message: input,
      }),
    });

    if (res.ok) {
      const jsonRes = await res.json();
      setReply(jsonRes);
      console.log(jsonRes);
    } else {
      console.log("ALDAAA");
    }
  };

  useEffect(() => {
    BringCharacter();
  }, []);
  return (
    <div className="flex flex-col m-10 w-screen gap-15">
      <div className="w-200">
        <div className="text-[20px] font-bold">{character?.name}</div>
        <div>{character?.systemPrompt}</div>
      </div>
      <div className="w-200 h-fit flex flex-col gap-2 border-2 border-gray-300 rounded-sm p-5">
        <div>{character?.name}</div>
        <hr className="border-1 border-gray-400"></hr>
        <div className="w-190 h-50 border border-gray-300">{reply}</div>
        <div className="flex gap-3">
          <input
            placeholder="Enter text..."
            className="text-sm border border-gray-200 rounded-xl py-2 px-2 w-70 "
            value={input}
            onChange={(e) => {
              setInput(e.target.value);
            }}
          />
          <Button
            onClick={() => {
              SendChat();
            }}
          >
            Send
          </Button>
        </div>
      </div>
    </div>
  );
};

export default Chat;
