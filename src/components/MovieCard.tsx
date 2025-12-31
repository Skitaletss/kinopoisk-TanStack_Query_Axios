import React from 'react';
import type { Movie } from '../types/movie.types';

interface MovieCardProps {
  movie: Movie;
  index: number;
  onShowDetails: (movieId: string) => void;
}

export const MovieCard: React.FC<MovieCardProps> = ({ movie, index, onShowDetails }) => {
  const posterUrl = movie.Poster !== 'N/A' ? movie.Poster : '';
  const posterHTML = posterUrl ? (
    <img src={posterUrl} alt={movie.Title} />
  ) : (
    <span>🎬</span>
  );

  return (
    <div 
      className="film-card" 
      style={{ animationDelay: `${index * 0.1}s` }}
    >
      <div className="film-poster">
        {posterHTML}
      </div>
      <div className="film-info">
        <h3 className="film-title">{movie.Title}</h3>
        <p className="film-year">{movie.Year}</p>
        <button 
          className="details-btn" 
          onClick={() => onShowDetails(movie.imdbID)}
        >
          <span>Details</span>
        </button>
      </div>
    </div>
  );
};
