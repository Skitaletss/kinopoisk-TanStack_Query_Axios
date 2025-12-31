import React, { useState } from 'react';
import type { FormEvent } from 'react';

interface SearchFormProps {
  onSearch: (title: string, type: string) => void;
  isLoading: boolean;
}

export const SearchForm: React.FC<SearchFormProps> = ({ onSearch, isLoading }) => {
  const [title, setTitle] = useState('');
  const [type, setType] = useState('movie');

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    
    if (title.trim().length < 3) {
      alert('Будь ласка, введіть принаймні 3 символи для пошуку');
      return;
    }

    onSearch(title.trim(), type);
  };

  return (
    <div className="search-container">
      <h2 className="search-title">Search:</h2>
      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label htmlFor="title">Title:</label>
          <input
            type="text"
            id="title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            required
            placeholder="Наприклад: Home Alone, Matrix, Titanic..."
          />
          <p style={{ marginTop: '8px', fontSize: '0.75rem', color: 'var(--accent)', opacity: 0.8 }}>
            💡 Підказка: Вводьте повну назву англійською для кращих результатів
          </p>
        </div>
        <div className="form-group">
          <label htmlFor="type">Type:</label>
          <select id="type" value={type} onChange={(e) => setType(e.target.value)}>
            <option value="">All</option>
            <option value="movie">Movie</option>
            <option value="series">Series</option>
            <option value="episode">Episode</option>
          </select>
        </div>
        <button type="submit" disabled={isLoading}>
          <span>{isLoading ? 'Searching...' : 'Search'}</span>
        </button>
      </form>
    </div>
  );
};
