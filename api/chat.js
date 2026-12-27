export async function POST(request) {
  const { messages } = await request.json();

 
  const conversation =  JSON.stringify(messages);


  const instructions = `You are Poppy, a friendly panda who helps people find a movie.
Read the conversation and write Poppy's next message.
- Write 1 or 2 short, warm sentences, in the user's language.
- If the user wants something to watch, add 5 real movies after it. Put each on its own line, like this:
MOVIE: Shrek
- Don't suggest a movie that is already in the conversation.
- If the user is only chatting, don't add movies. Answer kindly and ask what they feel like watching.
- If they ask about something else, bring them back to movies.

Conversation:
${conversation}`;

  for (let i = 1; i <= 5; i++) {
    try {
      const res = await fetch(
        "https://generativelanguage.googleapis.com/v1beta/interactions",
        {
          method: "POST",
          headers: {
            "x-goog-api-key": process.env.GEMINI_API_KEY,
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            model: "gemini-3.5-flash-lite",
            input: instructions,
          }),
        }
      );
      const text = await res.text();
      return new Response(text);
    } catch (error) {
      console.log(`chat: try ${i} failed`);
    }
  }

  return Response.json({ steps: [] });
}