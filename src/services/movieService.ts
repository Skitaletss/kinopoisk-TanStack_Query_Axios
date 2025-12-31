import axios from 'axios';
import type { SearchResponse, MovieDetailsResponse, ErrorResponse } from '../types/movie.types';

const API_KEY: string = 'aa1d2179';
const BASE_URL: string = 'https://www.omdbapi.com/';

const apiClient = axios.create({
  baseURL: BASE_URL,
  params: {
    apikey: API_KEY,
  },
});

export const movieService = {
  searchMovies: async (title: string, type: string = '', page: number = 1): Promise<SearchResponse> => {
    const params: Record<string, string | number> = {
      s: title,
      page,
    };

    if (type) {
      params.type = type;
    }

    const response = await apiClient.get<SearchResponse | ErrorResponse>('', { params });
    
    if (response.data.Response === 'False') {
      const errorData = response.data as ErrorResponse;
      throw new Error(errorData.Error || 'Movie not found');
    }

    return response.data as SearchResponse;
  },

  getMovieDetails: async (movieId: string): Promise<MovieDetailsResponse> => {
    const response = await apiClient.get<MovieDetailsResponse | ErrorResponse>('', {
      params: {
        i: movieId,
        plot: 'full',
      },
    });

    if (response.data.Response === 'False') {
      const errorData = response.data as ErrorResponse;
      throw new Error(errorData.Error || 'Movie details not found');
    }

    return response.data as MovieDetailsResponse;
  },
};
