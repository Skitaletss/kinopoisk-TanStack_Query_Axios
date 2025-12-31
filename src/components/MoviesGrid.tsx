import React from 'react';
import type { Movie } from '../types/movie.types';
import { MovieCard } from './MovieCard';

interface MoviesGridProps {
  movies: Movie[];
  onShowDetails: (movieId: string) => void;
}

export const MoviesGrid: React.FC<MoviesGridProps> = ({ movies, onShowDetails }) => {
  return (
    <div className="films-grid">
      {movies.map((movie, index) => (
        <MovieCard
          key={movie.imdbID}
          movie={movie}
          index={index}
          onShowDetails={onShowDetails}
        />
      ))}
    </div>
  );
};
