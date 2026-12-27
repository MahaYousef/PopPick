<div align="center">

# 🍿 PopPick

### Stop scrolling. Ask a panda.

Tell Poppy what you feel like watching, in your own words, and she'll find the movie.

![React](https://img.shields.io/badge/React-22160f?style=for-the-badge&logo=react&logoColor=61DAFB)
![Vite](https://img.shields.io/badge/Vite-22160f?style=for-the-badge&logo=vite&logoColor=ffbf49)
![Gemini](https://img.shields.io/badge/Gemini-22160f?style=for-the-badge&logo=googlegemini&logoColor=8ab4f8)
![TMDB](https://img.shields.io/badge/TMDB-22160f?style=for-the-badge&logo=themoviedatabase&logoColor=01b4e4)
![Vercel](https://img.shields.io/badge/Vercel-22160f?style=for-the-badge&logo=vercel&logoColor=white)

**[Try PopPick](https://movie-night-picker-eta.vercel.app)**



</div>

---

## 🐼 Meet Poppy



## 😩 The problem

You sit down to watch a movie. Thirty minutes later, you're still scrolling and the popcorn is gone.

Filters like "Comedy" and "2010s" don't help much when what you really mean is *"something light, I had a bad day"*. So I built an app that understands the second one.

##  What it does

| | |
|---|---|
|  **Understands your words** | Describe a mood, a story or a situation, not a filter |
|  **Remembers the chat** | Say "older ones" or "something shorter" and Poppy follows |
|  **Checks the AI** | Every suggestion is looked up on TMDB, and titles that aren't found are skipped |
|  **Lets you browse** | 8 genres in scrolling rows, each with its own full page |
|  **Survives bad internet** | Failed requests are tried again, up to 5 times |
|  **Keeps keys secret** | API keys stay on the server and never reach the browser |

##  How it works

**The AI suggests. TMDB checks.**

```mermaid
flowchart LR
    A[💬 You] --> B[api/chat]
    B --> C[Gemini]
    C -->|reply + titles| D[api/search]
    D --> E[(TMDB)]
    E -->|posters + ratings| F[🐼 Poppy answers]
```

An AI can invent a movie that doesn't exist. That's why Poppy never shows a title straight from the AI: each one has to be found on TMDB first.

## 🧩 The hard parts

**Making an AI's answer usable.** The app needs a friendly sentence *and* a list of titles from one block of text. Gemini is asked to mark each title with `MOVIE:`, so the code can tell Poppy's words from her suggestions.

**Giving her a memory.** The AI doesn't remember anything between messages. The app sends the last 12 messages each time, with only the movie names, to keep it small.

**One failed request used to crash everything.** The home page asks for 8 genres at once, so a single dropped connection stopped the app. Now each request tries again, and if it still fails, only that row is empty.

## 🚀 Run it yourself

You need [Node.js](https://nodejs.org), a free [Vercel](https://vercel.com) account, a [TMDB](https://www.themoviedb.org/settings/api) API Read Access Token, and a [Gemini](https://aistudio.google.com/apikey) API key.

```bash
# 1. Get the project
git clone ADD_YOUR_GITHUB_LINK_HERE
cd movie-night-picker
npm install
npm install -g vercel

# 2. Connect it to Vercel and save your keys
vercel link
vercel env add TMDB_TOKEN development
vercel env add GEMINI_API_KEY development

# 3. Start it
vercel dev
```

Open http://localhost:3000 and say hi to Poppy. 🐼

> Use `vercel dev`, not `npm run dev`, because `npm run dev` doesn't run the `api` folder.

<details>
<summary><b>📁 Project structure</b></summary>

```
api/
  movies.js    movies for one genre
  search.js    finds a movie by its title
  chat.js      asks Gemini for Poppy's answer
public/        animations and logo
src/
  components/  the pages, navbar and movie cards
  App.jsx      chooses which page to show
```

</details>

## 💡 What's next

- [ ] Trailers and movie details
- [ ] A watchlist
- [ ] "Load more" on the genre pages

## 🙏 Credits

This product uses the TMDB API but is not endorsed or certified by TMDB.

<div align="center">

---

Made with 🍿 by **ADD_YOUR_NAME_HERE**

*This was my first React app. If Poppy found you a good movie, give it a ⭐*

</div>
