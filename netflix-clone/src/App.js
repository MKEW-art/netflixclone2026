import React, { useEffect, useState } from "react";
import axios from "./utils/axios";
import requests from "./utils/requests";

function App() {
  const [movies, setMovies] = useState([]);

  useEffect(() => {
    axios
      .get(requests.fetchTrending)
      .then((response) => {
        console.log(response.data.results);
        setMovies(response.data.results);
      })
      .catch((error) => {
        console.log("Error fetching movies:", error);
      });
  }, []);

  return (
    <div
      style={{
        backgroundColor: "#111",
        color: "white",
        minHeight: "100vh",
        padding: "20px",
      }}
    >
      <h1>Netflix Clone</h1>
      <h2>Trending Movies</h2>

      <div style={{ display: "flex", flexWrap: "wrap", gap: "20px" }}>
        {movies.map((movie) => (
          <div key={movie.id} style={{ width: "180px" }}>
            <img
              src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`}
              alt={movie.title || movie.name}
              style={{ width: "100%", borderRadius: "8px" }}
            />

            <h4>{movie.title || movie.name}</h4>
          </div>
        ))}
      </div>
    </div>
  );
}

export default App;
