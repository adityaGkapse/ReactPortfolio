import React, { useState } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import MovieData from "../Data/APIFetch";
import { Gallery, Item } from "react-photoswipe-gallery";
import "photoswipe/dist/photoswipe.css";
import "../Style/ProductCard.css";


const trailerLinks = {
  tt0086190: "https://www.youtube.com/embed/5UfA_aKBGMc",
};

const MovieDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [qrVisible, setQrVisible] = useState(false);

  const movie = MovieData.find((m) => m.id === id);
  if (!movie) return <p>Movie not found</p>;

  const relatedMovies = MovieData.filter(
    (m) => m.id !== movie.id && m.genre.some((g) => movie.genre.includes(g))
  ).slice(0, 10);

  return (
    <>
      <div className="prime-container">
        <div className="prime-hero">
          {/* LEFT */}
          <div className="prime-left">
            <h1 className="prime-title">{movie.title}</h1>
            <p className="prime-description">{movie.description}</p>

            <div className="prime-tags">
              <span className="tag">IMDb {movie.rating}</span>
              <span className="tag">{movie.year}</span>
              <span className="tag">U/A 13+</span>
              <span className="tag">{movie.genre.join(", ")}</span>
            </div>

            <div className="prime-actions">
              <a href={movie.imdb_link} target="_blank" rel="noreferrer">
                <button className="prime-btn prime-watch">▶ Watch</button>
              </a>
              <button
                className="prime-btn prime-rent"
                onClick={() => setQrVisible(true)}
              >
                🛒 Rent
              </button>
              <button className="prime-btn">More Options</button>
              <button className="prime-icon">👍</button>
              <button className="prime-icon">➕</button>
              <button className="prime-icon">🔗</button>
            </div>
          </div>

          {/* RIGHT */}
          <div className="prime-right">
            {trailerLinks[movie.imdbid] ? (
              <iframe
                className="prime-trailer"
                src={trailerLinks[movie.imdbid]}
                title="Trailer"
                frameBorder="0"
                allowFullScreen
              ></iframe>
            ) : (
              <Gallery>
                <Item
                  original={movie.big_image}
                  thumbnail={movie.big_image}
                  width="600"
                  height="800"
                  title={movie.title}
                >
                  {({ ref, open }) => (
                    <img
                      ref={ref}
                      onClick={open}
                      src={movie.big_image}
                      alt={movie.title}
                      className="prime-image"
                      style={{ cursor: "zoom-in" }}
                    />
                  )}
                </Item>
              </Gallery>
            )}
          </div>
        </div>

        {/* Related Movies */}
        <div className="prime-related">
          <h2 className="prime-related-h2">Customers also watched</h2>
          <div className="prime-scroll no-scrollbar">
            {relatedMovies.map((movie) => (
              <Link
                to={`/movie/${movie.id}`}
                key={movie.id}
                style={{ textDecoration: "none", color: "inherit" }}
              >
                <div className="scroll-card">
                  <img src={movie.image} alt={movie.title} />
                  <p>{movie.title}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </div>

      {/* QR Code Popup */}
      {qrVisible && (
        <div className="qr-popup-overlay" onClick={() => setQrVisible(false)}>
          <div className="qr-popup-card" onClick={(e) => e.stopPropagation()}>
            <img
              src="https://images.seeklogo.com/logo-png/21/2/qr-code-logo-png_seeklogo-217342.png"
              alt="QR Code"
              className="qr-code-image"
            />
            <p>Scan this QR code to Rent 🛒</p>
            <button className="close-btn" onClick={() => setQrVisible(false)}>
              Close
            </button>
          </div>
        </div>
      )}
    </>
  );
};

export default MovieDetails;
