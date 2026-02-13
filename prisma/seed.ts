import { PrismaClient, Prisma } from "../src/app/generated/prisma/client";
import { PrismaPg } from "@prisma/adapter-pg";
import "dotenv/config";

const adapter = new PrismaPg({
  connectionString: process.env.DATABASE_URL,
});

const prisma = new PrismaClient({
  adapter,
});

const noteData: Prisma.NoteCreateInput[] = [
  {
    title: "First note",
    content: "This is a seeded note.",
  },
  {
    title: "Second note",
    content: "Edit or delete this note from /notes.",
  },
];

export async function main() {
  for (const note of noteData) {
    await prisma.note.create({ data: note });
  }
}

main()
  .catch((error) => {
    console.error(error);
    process.exitCode = 1;
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
