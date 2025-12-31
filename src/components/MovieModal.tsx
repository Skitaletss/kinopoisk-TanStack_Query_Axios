import React, { useEffect } from 'react';
import type { MovieDetailsResponse } from '../types/movie.types';

interface MovieModalProps {
  isOpen: boolean;
  onClose: () => void;
  movieDetails: MovieDetailsResponse | undefined;
  isLoading: boolean;
}

export const MovieModal: React.FC<MovieModalProps> = ({ 
  isOpen, 
  onClose, 
  movieDetails, 
  isLoading 
}) => {
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }

    return () => {
      document.body.style.overflow = '';
    };
  }, [isOpen]);

  if (!isOpen) return null;

  const handleBackdropClick = (e: React.MouseEvent<HTMLDivElement>) => {
    if (e.target === e.currentTarget) {
      onClose();
    }
  };

  return (
    <div className="modal active" onClick={handleBackdropClick}>
      <div className="modal-content">
        <button className="close-btn" onClick={onClose}>
          ×
        </button>
        
        {isLoading && (
          <div className="loader-container">
            <div className="loader"></div>
          </div>
        )}

        {!isLoading && movieDetails && (
          <div className="modal-details">
            <div className="modal-poster-wrapper">
              <div className="modal-poster">
                {movieDetails.Poster !== 'N/A' ? (
                  <img src={movieDetails.Poster} alt={movieDetails.Title} />
                ) : (
                  <div style={{ padding: '100px', textAlign: 'center', fontSize: '4rem' }}>
                    🎬
                  </div>
                )}
              </div>
            </div>
            <div className="modal-info">
              <h2>{movieDetails.Title}</h2>
              <p><strong>Released:</strong> {movieDetails.Released}</p>
              <p><strong>Runtime:</strong> {movieDetails.Runtime}</p>
              <p><strong>Genre:</strong> {movieDetails.Genre}</p>
              <p><strong>Country:</strong> {movieDetails.Country}</p>
              <p><strong>Director:</strong> {movieDetails.Director}</p>
              <p><strong>Writer:</strong> {movieDetails.Writer}</p>
              <p><strong>Actors:</strong> {movieDetails.Actors}</p>
              <p><strong>Awards:</strong> {movieDetails.Awards}</p>
              {movieDetails.Plot !== 'N/A' && (
                <p><strong>Plot:</strong> {movieDetails.Plot}</p>
              )}
              {movieDetails.imdbRating !== 'N/A' && (
                <p><strong>IMDB Rating:</strong> {movieDetails.imdbRating}/10</p>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
