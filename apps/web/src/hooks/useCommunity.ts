'use client';

import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { api } from '@/lib/api';
import { useAuth } from '@/lib/auth';

interface Category {
  id: string;
  name: string;
  description?: string;
  questionCount: number;
}

interface User {
  id: string;
  name: string;
  avatar?: string;
}

interface Question {
  id: string;
  title: string;
  content: string;
  categoryId?: string;
  category?: Category;
  userId: string;
  user: User;
  tags?: string[];
  viewCount: number;
  answerCount: number;
  voteCount: number;
  isAnswered: boolean;
  isBookmarked: boolean;
  createdAt: string;
  updatedAt: string;
}

interface Answer {
  id: string;
  content: string;
  questionId: string;
  userId: string;
  user: User;
  isAccepted: boolean;
  voteCount: number;
  createdAt: string;
  updatedAt: string;
}

interface Comment {
  id: string;
  content: string;
  questionId?: string;
  answerId?: string;
  userId: string;
  user: User;
  createdAt: string;
}

interface QuestionsResponse {
  data: Question[];
  page: number;
  limit: number;
  total: number;
  totalPages: number;
}

interface QuestionResponse {
  data: Question & { answers: Answer[]; comments: Comment[] };
}

interface CategoriesResponse {
  data: Category[];
}

async function fetchWithAuth<T>(
  endpoint: string,
  token: string | null
): Promise<T> {
  const response = await api.get<T>(endpoint, token || undefined);
  if (!response.success) {
    throw new Error(response.message || 'Failed to fetch');
  }
  return response.data as T;
}

async function mutateWithAuth<T>(
  endpoint: string,
  method: 'POST' | 'PATCH' | 'DELETE',
  body?: unknown,
  token?: string | null
): Promise<T> {
  const response = method === 'POST'
    ? api.post<T>(endpoint, body, token || undefined)
    : method === 'PATCH'
      ? api.patch<T>(endpoint, body, token || undefined)
      : api.delete<T>(endpoint, token || undefined);
  if (!(await response).success) {
    throw new Error((await response).message || 'Failed to mutate');
  }
  return (await response).data as T;
}

export function useCommunity() {
  const { accessToken } = useAuth();
  const queryClient = useQueryClient();

  const useCategories = () => {
    return useQuery({
      queryKey: ['community', 'categories'],
      queryFn: () => fetchWithAuth<CategoriesResponse>('/community/categories', accessToken),
    });
  };

  const useQuestions = (params?: {
    categoryId?: string;
    userId?: string;
    page?: number;
    limit?: number;
    sort?: 'recent' | 'popular';
  }) => {
    return useQuery({
      queryKey: ['community', 'questions', params],
      queryFn: () => {
        const searchParams = new URLSearchParams();
        if (params?.categoryId) searchParams.set('categoryId', params.categoryId);
        if (params?.userId) searchParams.set('userId', params.userId);
        if (params?.page) searchParams.set('page', String(params.page));
        if (params?.limit) searchParams.set('limit', String(params.limit));
        if (params?.sort) searchParams.set('sort', params.sort);
        const query = searchParams.toString();
        return fetchWithAuth<QuestionsResponse>(
          `/community/questions${query ? `?${query}` : ''}`,
          accessToken
        );
      },
    });
  };

  const useQuestion = (id: string) => {
    return useQuery({
      queryKey: ['community', 'question', id],
      queryFn: () => fetchWithAuth<QuestionResponse>(`/community/questions/${id}`, accessToken),
      enabled: !!id,
    });
  };

  const useCreateQuestion = () => {
    return useMutation({
      mutationFn: (data: { title: string; content: string; categoryId?: string; tags?: string[] }) =>
        mutateWithAuth('/community/questions', 'POST', data, accessToken),
      onSuccess: () => {
        queryClient.invalidateQueries({ queryKey: ['community', 'questions'] });
      },
    });
  };

  const useUpdateQuestion = () => {
    return useMutation({
      mutationFn: ({ id, data }: { id: string; data: { title?: string; content?: string; categoryId?: string } }) =>
        mutateWithAuth(`/community/questions/${id}`, 'PATCH', data, accessToken),
      onSuccess: (_, variables) => {
        queryClient.invalidateQueries({ queryKey: ['community', 'questions', variables.id] });
        queryClient.invalidateQueries({ queryKey: ['community', 'questions'] });
      },
    });
  };

  const useDeleteQuestion = () => {
    return useMutation({
      mutationFn: (id: string) => mutateWithAuth(`/community/questions/${id}`, 'DELETE', undefined, accessToken),
      onSuccess: () => {
        queryClient.invalidateQueries({ queryKey: ['community', 'questions'] });
      },
    });
  };

  const useAddAnswer = () => {
    return useMutation({
      mutationFn: ({ questionId, content }: { questionId: string; content: string }) =>
        mutateWithAuth(`/community/questions/${questionId}/answers`, 'POST', { content }, accessToken),
      onSuccess: (_, variables) => {
        queryClient.invalidateQueries({ queryKey: ['community', 'question', variables.questionId] });
        queryClient.invalidateQueries({ queryKey: ['community', 'questions'] });
      },
    });
  };

  const useAcceptAnswer = () => {
    return useMutation({
      mutationFn: ({ questionId, answerId }: { questionId: string; answerId: string }) =>
        mutateWithAuth(`/community/answers/${answerId}/accept`, 'POST', undefined, accessToken),
      onSuccess: (_, variables) => {
        queryClient.invalidateQueries({ queryKey: ['community', 'question', variables.questionId] });
      },
    });
  };

  const useVote = () => {
    return useMutation({
      mutationFn: (data: { questionId?: string; answerId?: string; value: number }) =>
        mutateWithAuth('/community/votes', 'POST', data, accessToken),
      onSuccess: () => {
        queryClient.invalidateQueries({ queryKey: ['community', 'questions'] });
        queryClient.invalidateQueries({ queryKey: ['community', 'question'] });
      },
    });
  };

  return {
    useCategories,
    useQuestions,
    useQuestion,
    useCreateQuestion,
    useUpdateQuestion,
    useDeleteQuestion,
    useAddAnswer,
    useAcceptAnswer,
    useVote,
  };
}
