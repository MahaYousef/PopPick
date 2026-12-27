import Navbar from "./navbar";
import { useState } from 'react';
import MovieRow from "./moiveRow";
import "./MainPage.css";



const main=({onChatButton})=>{

const [page,setPage]=useState("Home");

const genres = [
  { id: 35, name: "Comedy" },
  { id: 28, name: "Action" },
  { id: 10749, name: "Romance" },
  { id: 27, name: "Horror" },
  { id: 18, name: "Drama" },
  { id: 878, name: "Sci-Fi" },
  { id: 53, name: "Thriller" },
  { id: 16, name: "Animation" },
];

return(
    <>
   
    { page=== "Home" && 
        (
 <>
           
<Navbar page="Home" onChatButton={onChatButton} onBackButton={()=> setPage("Home")}/>
{genres.map((genre) => (
  <section key={genre.id} class="genre-section">
    <a class="genre-link" onClick={() => setPage(genre.name)}>
      {genre.name} <span>See All</span>
    </a>
    <div>
       <MovieRow genre={genre.id} layout="movie-row"/>
    </div>
  </section>
))}
 </>    
  )
    }


{ genres.map((genre) => (
    page === genre.name && (
        <>
        <Navbar page={genre.name} onChatButton={onChatButton} onBackButton={()=> setPage("Home")} />
        <div>
           <MovieRow genre={genre.id} layout="movie-grid"/>
        </div>
        </>
    )))}
 <footer className="credits">
  <p>This product uses the TMDB API but is not endorsed or certified by TMDB.</p>
  <img src="/tmdb.svg" alt="TMDB logo" />
</footer>
 </>
)



}


export default main;