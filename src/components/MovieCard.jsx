import React, { Component } from "react";
import { Link } from "react-router-dom";
import Slider from "react-slick"; // ✅ Import Slider
import MovieData from "../Data/APIFetch";
import Banner from "./banner";
import "../Style/movie.css";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

class MovieCard extends Component {
  groupByGenre = () => {
    const genreMap = {};
    MovieData.forEach((movie) => {
      movie.genre.forEach((g) => {
        if (!genreMap[g]) genreMap[g] = [];
        genreMap[g].push(movie);
      });
    });
    return genreMap;
  };

  render() {
    const groupedMovies = this.groupByGenre();

    // Slider settings
    const settings = {
      dots: false,
      infinite: false,
      speed: 500,
      slidesToShow: 6,
      slidesToScroll: 4,
      responsive: [
        {
          breakpoint: 1024,
          settings: {
            slidesToShow: 3,
            slidesToScroll: 2,
          },
        },
        {
          breakpoint: 768,
          settings: {
            slidesToShow: 4,
            slidesToScroll: 2,
          },
        },
        {
          breakpoint: 480,
          settings: {
            slidesToShow: 2,
            slidesToScroll: 3,
          },
        },
      ],
    };

    return (
      <>
      <Banner />
        {Object.entries(groupedMovies).map(([genre, movies]) => (
          <div key={genre} className="genre-section">
            <h2 className="genre" style={{ color: "#58a6ff", marginTop: "30px" }}>
              {genre} →
            </h2>
            <Slider {...settings}>
              {movies.map((movie) => (
                <div key={movie.id}>
                  <Link
                    to={`/movie/${movie.id}`}
                    style={{ textDecoration: "none", color: "inherit" }}
                  >
                    <div className="movie-card">
                      <img src={movie.image} alt={movie.title} />
                      <h3>{movie.title}</h3>
                      <p>{movie.genre.join(", ")}</p>
                      <p>⭐ {movie.rating}</p>
                    </div>
                  </Link>
                </div>
              ))}
            </Slider>
          </div>
        ))}
      </>
    );
  }
}

export default MovieCard;
