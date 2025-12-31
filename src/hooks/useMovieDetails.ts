import { useQuery } from '@tanstack/react-query';
import { movieService } from '../services/movieService';

export const useMovieDetails = (movieId: string | null) => {
  return useQuery({
    queryKey: ['movie', movieId],
    queryFn: () => movieService.getMovieDetails(movieId!),
    enabled: !!movieId,
    retry: 1,
    staleTime: 10 * 60 * 1000, 
  });
};
