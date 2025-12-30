import fs from 'fs/promises';
import Link from 'next/link';
import path from 'path';

// Define the type for a single machine
type Machine = {
  id: number;
  name: string;
  manufacturer: string;
  probability: string;
  image: string;
};

export default async function Home() {
  // Construct the full path to the data file.
  // Note: In a real app, you might fetch this from an API,
  // but for this example, we're reading from the local filesystem.
  const dataFilePath = path.join(process.cwd(), 'data/machines.json');

  // Read and parse the data file
  const fileContents = await fs.readFile(dataFilePath, 'utf8');
  const machines: Machine[] = JSON.parse(fileContents);

  return (
    <div className="flex min-h-screen flex-col items-center p-24 bg-zinc-50 dark:bg-black">
      <main className="w-full max-w-3xl">
        <h1 className="text-4xl font-bold text-center mb-8 text-black dark:text-zinc-50">
          My Pachinko & Slot Collection
        </h1>
        <ul className="space-y-4">
          {machines.map((machine) => (
            <li key={machine.id} className="bg-white dark:bg-zinc-800 shadow-md rounded-lg p-4">
              <Link href={`/machines/${machine.id}`} className="text-xl font-semibold text-blue-600 dark:text-blue-400 hover:underline">
                {machine.name}
              </Link>
              <p className="text-zinc-600 dark:text-zinc-400">{machine.manufacturer}</p>
            </li>
          ))}
        </ul>
      </main>
    </div>
  );
}
