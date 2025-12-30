import fs from 'fs/promises';
import Link from 'next/link';
import path from 'path';
import { notFound } from 'next/navigation';

// Define the type for a single machine
type Machine = {
  id: number;
  name: string;
  manufacturer: string;
  probability: string;
  image: string; // Assuming the image path is a string
};

// This is the props type for our page component,
// it receives the dynamic route parameter `id`
type PageProps = {
  params: {
    id: string;
  };
};

// Function to fetch all machine data
async function getMachines(): Promise<Machine[]> {
  const dataFilePath = path.join(process.cwd(), 'data/machines.json');
  const fileContents = await fs.readFile(dataFilePath, 'utf8');
  return JSON.parse(fileContents);
}

// Function to fetch a single machine by its ID
async function getMachineById(id: number): Promise<Machine | undefined> {
  const machines = await getMachines();
  return machines.find((machine) => machine.id === id);
}


export default async function MachineDetailPage({ params }: PageProps) {
  // Convert the ID from the URL (string) to a number
  const machineId = parseInt(params.id, 10);

  // Fetch the specific machine's data
  const machine = await getMachineById(machineId);

  // If no machine is found with that ID, show a 404 page
  if (!machine) {
    notFound();
  }

  return (
    <div className="flex min-h-screen flex-col items-center p-8 md:p-24 bg-zinc-50 dark:bg-black">
      <main className="w-full max-w-2xl bg-white dark:bg-zinc-800 shadow-xl rounded-lg p-8">
        <h1 className="text-3xl md:text-4xl font-bold mb-4 text-black dark:text-zinc-50">
          {machine.name}
        </h1>
        <div className="space-y-2 text-lg">
          <p className="text-zinc-700 dark:text-zinc-300">
            <span className="font-semibold">Manufacturer:</span> {machine.manufacturer}
          </p>
          <p className="text-zinc-700 dark:text-zinc-300">
            <span className="font-semibold">Jackpot Probability:</span> {machine.probability}
          </p>
        </div>

        {/*
          // Placeholder for the image. In a real app, you'd use the Next.js Image component.
          // For now, we'll just show the path.
          <div className="mt-6">
             <p className="text-sm text-zinc-500">Image path: {machine.image}</p>
          </div>
        */}

        <div className="mt-8">
          <Link href="/" className="text-blue-600 dark:text-blue-400 hover:underline">
            &larr; Back to List
          </Link>
        </div>
      </main>
    </div>
  );
}
