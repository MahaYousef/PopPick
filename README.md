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

<img width="959" height="509" alt="Screenshot 2026-12-27 160321" src="https://github.com/user-attachments/assets/bc3752e0-5108-41d8-a66d-8ec0d6b10440" />

</div>

---

## 🐼 Meet Poppy

<img width="959" height="509" alt="Screenshot 2026-12-27 160638" src="https://github.com/user-attachments/assets/af447f71-12d8-4ee5-963c-945bc34ea109" />


## The problem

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


## Credits

This product uses the TMDB API but is not endorsed or certified by TMDB.

<div align="center">

---

Made with 🍿 by **Maha Yousef**


</div>
