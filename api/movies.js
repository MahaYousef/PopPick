export async function GET(request) {
  const { searchParams } = new URL(request.url);
  const genre = searchParams.get("genre");

  for (let i = 1; i <= 5; i++) {
    try {
      const res = await fetch(
        `https://api.themoviedb.org/3/discover/movie?with_genres=${genre}`,
        { headers: { Authorization: `Bearer ${process.env.TMDB_TOKEN}` } }
      );
      const text = await res.text();
      return new Response(text);
    } catch (error) {
      console.log(`${genre}: try ${i} failed`);
    }
  }

  return Response.json({ results: [] });
}