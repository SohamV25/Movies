import { useState } from "react";
import MovieCard from "../components/MovieCard";


function Home() {

    const [searchQuery, setSearchQuery] = useState("")

    const movies = [
        { id: 1, title: "Inception", releaseDate: "2010-07-16" },
        { id: 2, title: "The Dark Knight", releaseDate: "2008-07-18" },
        { id: 3, title: "Interstellar", releaseDate: "2014-11-07" },
        { id: 4, title: "Spider-Man: Across the Spider-Verse", releaseDate: "2023-06-02" },
        { id: 5, title: "Dune: Part Two", releaseDate: "2024-03-01" },
    ];

    const handleSearch = (event) => {
        event.preventDefault();
        alert(searchQuery);
    }

    return (
        <div className="home">
            <form action="" onSubmit={handleSearch} className="search-form">
                <input type="text" placeholder="Search for movies ..." className="search-input" value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} />
                <button type="submit" className="search-button">Search</button>
            </form>
            <div className="movies-grid">
                {movies.map((movie) => { return <MovieCard movie={movie} key={movie.id} /> })}
            </div>
        </div>
    );
}

export default Home