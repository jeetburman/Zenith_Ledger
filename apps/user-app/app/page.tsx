import { PrismaClient } from "@repo/db/client";
const client = new PrismaClient();


export default function Home() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 text-white font-bold text-3xl">
      Tailwind is working! 🚀
    </div>
  );
}
