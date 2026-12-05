
import TaskListClient from './components/TaskListClient';
import { getSemuaTugas } from '@/lib/taskStore';

interface Quote {
  quote: string;
  author: string;
}

async function getMotivasi(): Promise<Quote> {
  try {
    const response = await fetch(
  'https://dummyjson.com/quotes/random',
  { cache: 'force-cache' }
);

    if (!response.ok) {
      throw new Error('Gagal mengambil motivasi');
    }

    return await response.json();
  } catch {
    return {
      quote: 'Small steps every day lead to big results.',
      author: 'Unknown',
    };
  }
}

export default async function Home() {
  const [daftarTugas, motivasi] = await Promise.all([
    Promise.resolve(getSemuaTugas()),
    getMotivasi(),
  ]);

  return (
  <>
    <div className="bg-[#fff5f8] px-4 pt-6 md:px-10">
      <div className="mx-auto max-w-6xl">
        <div className="rounded-2xl border border-[#f5d5e2] bg-white p-5 shadow-sm">
          <p className="mb-2 text-sm font-semibold text-[#c05e88]">
            ✨ DAILY MOTIVATION
          </p>
          <p className="text-base font-medium text-[#80576b]">
            "{motivasi.quote}"
          </p>
          <p className="mt-2 text-right text-sm text-[#b18498]">
            — {motivasi.author}
          </p>
        </div>
      </div>
    </div>

    <TaskListClient initialTasks={daftarTugas} />
  </>
);
}
