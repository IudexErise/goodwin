import { fetchTale } from '@/app/_actions/tale/fetchTale';
import { saveTale } from '@/app/_actions/tale/saveTale';

export async function POST(request: Request) {
  try {
    const { prompt, options } = await request.json();

    const taleData = await fetchTale(prompt, options);

    await saveTale(taleData);

    return new Response(JSON.stringify(taleData), {
      headers: {
        'Content-Type': 'application/json',
      },
    });
  } catch (error) {
    return new Response(
      JSON.stringify({ error: 'Failed to fetch tale data' }),
      {
        status: 500,
        headers: {
          'Content-Type': 'application/json',
        },
      }
    );
  }
}
