export async function GET(request) {
  const { searchParams } = new URL(request.url);
  const title = searchParams.get("title");

  for (let i = 1; i <= 5; i++) {
    try {
      const res = await fetch(
        `https://api.themoviedb.org/3/search/movie?query=${encodeURIComponent(title)}`,
        { headers: { Authorization: `Bearer ${process.env.TMDB_TOKEN}` } }
      );
      const text = await res.text();
      return new Response(text);
    } catch (error) {
      console.log(`${title}: try ${i} failed`);
    }
  }

  return Response.json({ results: [] });
}