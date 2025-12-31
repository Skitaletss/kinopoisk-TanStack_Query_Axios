import { useQuery } from '@tanstack/react-query';
import { movieService } from '../services/movieService';

export const useMovieSearch = (title: string, type: string, page: number, enabled: boolean = true) => {
  return useQuery({
    queryKey: ['movies', title, type, page],
    queryFn: () => movieService.searchMovies(title, type, page),
    enabled: enabled && title.length >= 3,
    retry: 1,
    staleTime: 5 * 60 * 1000, 
  });
};
