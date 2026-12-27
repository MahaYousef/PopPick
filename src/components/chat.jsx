import { useState, Fragment } from "react";
import Navbar from "./navbar";
import "./chat.css";

const Chat = ({ onBackButton }) => {

  const [text, setText] = useState("");
  const [loading, setLoading] = useState(false);
  const [messages, setMessages] = useState([
    { from: "poppy", text: "Hi, I'm Poppy! What do you feel like watching?" },
  ]);

 
  const addMessage = (from, text, movies = []) => {
    setMessages((old) => [...old, { from, text, movies }]);
  };

  // ask TMDB for one title, and take the first match
  const findMovie = async (title) => {
    const res = await fetch(`/api/search?title=${encodeURIComponent(title)}`);
    const data = await res.json();
    return data.results[0];
  };

  const handleSend = async () => {
  if (text.trim() === "" || loading) return;

  // the old messages + the new one
  const allMessages = [...messages, { from: "user", text: text, movies: [] }];
  setMessages(allMessages);
  setText("");
  setLoading(true);

  try {
    // send the last 12 messages, with only the movie names
    const res = await fetch("/api/chat", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        messages: allMessages.slice(-12).map((m) => ({
          from: m.from,
          text: m.text,
          movies: (m.movies ?? []).map((movie) => movie.title),
        })),
      }),
    });
    const data = await res.json();

    // get the AI's answer and cut it into lines
    const lines = data.steps
      .find((step) => step.type === "model_output")
      .content.find((part) => part.type === "text")
      .text.split("\n")
      .filter((line) => line.trim() !== "");

    //lines with MOVIE: are titles, the others are Poppy's words
    const titles = lines
      .filter((line) => line.includes("MOVIE:"))
      .map((line) => line.split("MOVIE:")[1].trim());
    const reply = lines.filter((line) => !line.includes("MOVIE:")).join("\n");

  
    const found = await Promise.all(titles.map(findMovie));
    const movies = found.filter((movie) => movie && movie.poster_path);

    addMessage("poppy", reply || "Here's what I found for you:", movies);
  } catch (error) {
    console.log(error);
    addMessage("poppy", "Oops, something went wrong. Please try again!");
  }

  setLoading(false);
};

  return (
    <div className="chat-page">
      <Navbar page="Poppy" onBackButton={onBackButton} />

      <div className="messages">
        {messages.map((message, index) => (
          <Fragment key={index}>
            <p className={`bubble ${message.from}`}>{message.text}</p>

            {message.movies?.length > 0 && (
              <div className="chat-movies">
                {message.movies.map((movie) => (
                  <div key={movie.id}>
                    <img
                      src={`https://image.tmdb.org/t/p/w342${movie.poster_path}`}
                      alt={movie.title}
                    />
                    <h3>{movie.title}</h3>
                    <p>⭐ {movie.vote_average.toFixed(1)}</p>
                  </div>
                ))}
              </div>
            )}
          </Fragment>
        ))}

        {loading && <p className="bubble poppy">Poppy is typing... 🐼</p>}
      </div>

      <div className="chat-input">
        <input
          value={text}
          onChange={(event) => setText(event.target.value)}
          onKeyDown={(event) => event.key === "Enter" && handleSend()}
          placeholder="Describe your movie..."
        />
        <button onClick={handleSend}>➤</button>
      </div>
    </div>
  );
};

export default Chat;