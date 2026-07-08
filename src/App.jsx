
import "./App.css";
import { useState, useEffect, use } from "react";

import Movie from "./components/Movie";

const API_KEY = import.meta.env.VITE_TMDB_API_KEY;
const POSTER_ROOT = "https://image.tmdb.org/t/p/w300";

const App = () => {

  const [movies, setMovies] = useState([]);
  const [filteredMovies, setFilteredMovies] = useState([]);
  const [searchInput, setSearchInput] = useState("");

  const [highestBudget, setHighestBudget] = useState(null);
  const [highestRevenue, setHighestRevenue] = useState(null);
  const [highestRated, setHighestRated] = useState(null);

  const getHighestBudget = (movies) => {
    return movies.reduce((highest, movie) => {
      return movie.budget > highest.budget ? movie : highest;
    });
  };

  const getHighestRevenue = (movies) => {
    return movies.reduce((highest, movie) => {
      return movie.revenue > highest.revenue ? movie : highest;
    });
  };

  const getHighestRated = (movies) => {
    return movies.reduce((highest, movie) => {
      return movie.voteAvg > highest.voteAvg ? movie : highest;
    });
  };

  const createMovie = async (movieData) => {
    
    const request = `https://api.themoviedb.org/3/movie/${movieData.id}`
    const options = {
      method: 'GET',
      headers: {
        accept: 'application/json', 
        Authorization: `Bearer ${API_KEY}`
      }
    }
    
    const response = await fetch(request, options)
    const data = await response.json()
        
      const movie = {
        title: movieData.title,
        release_date: movieData.release_date,
        summary: movieData.overview,
        poster: POSTER_ROOT + movieData.poster_path,
        numVotes: movieData.vote_count,
        voteAvg: movieData.vote_average,
        budget: data.budget,
        revenue: data.revenue 
      }
    
    return movie
  }

  useEffect(() => {

    const getMovies = async () => {

      const request = "https://api.themoviedb.org/3/movie/now_playing?language=en-US&page=1"
      const options = {
        method: 'GET',
        headers: {
          accept: 'application/json',
          Authorization: `Bearer ${API_KEY}`
        }
      };

      const response = await fetch(request, options)
      const data = await response.json()
      const movieList = await Promise.all(data.results.map(movie => (createMovie(movie))))

      setMovies(movieList)
      setHighestBudget(getHighestBudget(movieList))
      setHighestRevenue(getHighestRevenue(movieList))
      setHighestRated(getHighestRated(movieList))

    }
      
    getMovies().catch(console.error)

    }, []
  )

  const searchItems = (searchValue) => {
    setSearchInput(searchValue)

    if (searchValue != "") {
      const filteredData = movies.filter(movie => (
        movie.title.toLowerCase().includes(searchValue.toLowerCase()))
      )
      setFilteredMovies(filteredData)
    } 
    else {
      setFilteredMovies(movies)
    }
  }

  return (
    <>
    <h1> Now Playing: Movies </h1>

    <div className="statistics">
      <h2> Highest Earnings: {highestRevenue?.title} - ${highestRevenue?.revenue.toLocaleString()}</h2>
      <h2> Highest Rated: {highestRated?.title} - {highestRated?.voteAvg.toLocaleString()}/10</h2>
      <h2> Biggest Budget: {highestBudget?.title} - ${highestBudget?.budget.toLocaleString()}</h2>
    </div>

    <input 
          type="text"
          placeholder='Search...'
          onChange={(inputString) => searchItems(inputString.target.value)} 
    />

    <ul>
      {searchInput.length > 0 
        ? filteredMovies.map(movie => (
            <Movie
              key={movie.title}
              name={movie.title}
              releaseDate={movie.release_date}
              summary={movie.summary}
              poster={movie.poster}
              numVotes={movie.numVotes}
              rating={movie.voteAvg}
              earnings={movie.revenue}
              budget={movie.budget}
            />
          ))
        : movies?.map(movie => (
            <Movie
              key={movie.title}
              name={movie.title}
              releaseDate={movie.release_date}
              summary={movie.summary}
              poster={movie.poster}
              numVotes={movie.numVotes}
              rating={movie.voteAvg}
              earnings={movie.revenue}
              budget={movie.budget}
            />
          ))
      }
    </ul>
    </>
  )
};

export default App;