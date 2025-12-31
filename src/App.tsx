import { useState, useCallback } from 'react';
import { SearchForm } from './components/SearchForm';
import { MoviesGrid } from './components/MoviesGrid';
import { MovieModal } from './components/MovieModal';
import { Loader } from './components/Loader';
import { useMovieSearch } from './hooks/useMovieSearch';
import { useMovieDetails } from './hooks/useMovieDetails';
import type { Movie } from './types/movie.types';

function App() {
  const [searchParams, setSearchParams] = useState({ title: '', type: '' });
  const [currentPage, setCurrentPage] = useState(1);
  const [allMovies, setAllMovies] = useState<Movie[]>([]);
  const [shouldSearch, setShouldSearch] = useState(false);
  const [selectedMovieId, setSelectedMovieId] = useState<string | null>(null);

  const { data, isLoading, error } = useMovieSearch(
    searchParams.title,
    searchParams.type,
    currentPage,
    shouldSearch
  );

  const { 
    data: movieDetails, 
    isLoading: isLoadingDetails 
  } = useMovieDetails(selectedMovieId);

  const handleSearch = useCallback((title: string, type: string) => {
    setSearchParams({ title, type });
    setCurrentPage(1);
    setAllMovies([]);
    setShouldSearch(true);
  }, []);

  const handleLoadMore = useCallback(() => {
    setCurrentPage(prev => prev + 1);
  }, []);

  const handleShowDetails = useCallback((movieId: string) => {
    setSelectedMovieId(movieId);
  }, []);

  const handleCloseModal = useCallback(() => {
    setSelectedMovieId(null);
  }, []);

  // Об'єднання результатів пошуку
  if (data?.Search && currentPage === 1 && allMovies.length === 0) {
    setAllMovies(data.Search);
  } else if (data?.Search && currentPage > 1) {
    const newMovies = data.Search.filter(
      movie => !allMovies.some(m => m.imdbID === movie.imdbID)
    );
    if (newMovies.length > 0) {
      setAllMovies(prev => [...prev, ...newMovies]);
    }
  }

  const totalResults = data?.totalResults ? parseInt(data.totalResults) : 0;
  const totalPages = Math.ceil(totalResults / 10);
  const hasMore = currentPage < totalPages;

  const showError = (message: string) => {
    let errorMessage = message;
    
    if (message.includes('Too many results')) {
      errorMessage = `⚠️ Знайдено занадто багато результатів!\n\n` +
                     `API OMDB вимагає більш точного запиту.\n\n` +
                     `Спробуйте:\n` +
                     `• Вводити повну назву англійською: "Home Alone" замість "Один дома"\n` +
                     `• Додати рік випуску: "Home Alone 1990"\n` +
                     `• Використовувати повну назву: "The Matrix" замість "Matrix"`;
    } else if (message.includes('Movie not found')) {
      errorMessage = '❌ Фільм не знайдено.\n\nСпробуйте:\n• Перевірити правильність назви\n• Ввести назву англійською\n• Використати інший варіант назви';
    }
    
    alert(errorMessage);
  };

  if (error) {
    showError(error.message);
  }

  return (
    <div className="container">
      <header>
        <h1>Кінопошук</h1>
        <p className="subtitle">Movie Database Explorer</p>
      </header>

      <SearchForm onSearch={handleSearch} isLoading={isLoading && currentPage === 1} />

      {shouldSearch && allMovies.length > 0 && (
        <div className="films-section">
          <h2 className="films-title">Films:</h2>
          
          {isLoading && currentPage === 1 ? (
            <Loader />
          ) : (
            <>
              <MoviesGrid movies={allMovies} onShowDetails={handleShowDetails} />
              
              {isLoading && currentPage > 1 && <Loader />}
              
              {hasMore && !isLoading && (
                <div className="more-btn-container">
                  <button id="moreBtn" onClick={handleLoadMore}>
                    <span>More</span>
                  </button>
                </div>
              )}
            </>
          )}
        </div>
      )}

      <MovieModal
        isOpen={selectedMovieId !== null}
        onClose={handleCloseModal}
        movieDetails={movieDetails}
        isLoading={isLoadingDetails}
      />
    </div>
  );
}

export default App;
