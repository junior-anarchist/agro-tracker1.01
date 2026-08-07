'use client';

import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { api } from '@/lib/api';
import { useAuth } from '@/lib/auth';

interface Farm {
  id: string;
  name: string;
  size: number;
  sizeUnit: string;
  location: string;
  userId: string;
  createdAt: string;
  updatedAt: string;
}

interface Field {
  id: string;
  name: string;
  size: number;
  sizeUnit: string;
  soilType?: string;
  farmId: string;
}

interface FarmRecord {
  id: string;
  crop: string;
  activity: string;
  notes?: string;
  recordedAt: string;
  fieldId?: string;
}

interface Harvest {
  id: string;
  crop: string;
  quantity: number;
  unit: string;
  quality?: string;
  harvestDate: string;
}

interface Expense {
  id: string;
  category: string;
  amount: number;
  currency: string;
  description?: string;
  expenseDate: string;
}

interface Sale {
  id: string;
  crop: string;
  quantity: number;
  unit: string;
  pricePerUnit: number;
  buyer?: string;
  saleDate: string;
}

interface FarmAnalytics {
  totalFarms: number;
  totalFields: number;
  totalArea: number;
  cropsPlanted: string[];
  recentActivities: FarmRecord[];
  harvests: Harvest[];
  expenses: { total: number; byCategory: Record<string, number> };
  sales: { total: number; byCrop: Record<string, number> };
}

interface FarmsResponse {
  data: Farm[];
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

export function useFarms() {
  const { accessToken } = useAuth();
  const queryClient = useQueryClient();

  const useFarmList = () => {
    return useQuery({
      queryKey: ['farms'],
      queryFn: () => fetchWithAuth<FarmsResponse>('/farms', accessToken),
    });
  };

  const useFarm = (id: string) => {
    return useQuery({
      queryKey: ['farms', id],
      queryFn: () => fetchWithAuth<Farm>(`/farms/${id}`, accessToken),
      enabled: !!id,
    });
  };

  const useFarmAnalytics = (farmId?: string) => {
    return useQuery({
      queryKey: ['farms', 'analytics', farmId],
      queryFn: () => {
        const query = farmId ? `?farmId=${farmId}` : '';
        return fetchWithAuth<FarmAnalytics>(`/farms/analytics${query}`, accessToken);
      },
    });
  };

  const useCreateFarm = () => {
    return useMutation({
      mutationFn: (data: { name: string; size: number; sizeUnit: string; location: string }) =>
        mutateWithAuth('/farms', 'POST', data, accessToken),
      onSuccess: () => {
        queryClient.invalidateQueries({ queryKey: ['farms'] });
      },
    });
  };

  const useUpdateFarm = () => {
    return useMutation({
      mutationFn: ({ id, data }: { id: string; data: Partial<Farm> }) =>
        mutateWithAuth(`/farms/${id}`, 'PATCH', data, accessToken),
      onSuccess: (_, variables) => {
        queryClient.invalidateQueries({ queryKey: ['farms', variables.id] });
        queryClient.invalidateQueries({ queryKey: ['farms'] });
      },
    });
  };

  const useDeleteFarm = () => {
    return useMutation({
      mutationFn: (id: string) => mutateWithAuth(`/farms/${id}`, 'DELETE', undefined, accessToken),
      onSuccess: () => {
        queryClient.invalidateQueries({ queryKey: ['farms'] });
      },
    });
  };

  const useAddField = () => {
    return useMutation({
      mutationFn: ({ farmId, data }: { farmId: string; data: { name: string; size: number; sizeUnit: string; soilType?: string } }) =>
        mutateWithAuth(`/farms/${farmId}/fields`, 'POST', data, accessToken),
      onSuccess: (_, variables) => {
        queryClient.invalidateQueries({ queryKey: ['farms', variables.farmId] });
        queryClient.invalidateQueries({ queryKey: ['farms'] });
      },
    });
  };

  const useAddRecord = () => {
    return useMutation({
      mutationFn: ({ farmId, data }: { farmId: string; data: Omit<FarmRecord, 'id'> }) =>
        mutateWithAuth(`/farms/${farmId}/records`, 'POST', data, accessToken),
      onSuccess: (_, variables) => {
        queryClient.invalidateQueries({ queryKey: ['farms', variables.farmId] });
        queryClient.invalidateQueries({ queryKey: ['farms', 'analytics'] });
      },
    });
  };

  const useAddHarvest = () => {
    return useMutation({
      mutationFn: ({ farmId, data }: { farmId: string; data: Omit<Harvest, 'id'> }) =>
        mutateWithAuth(`/farms/${farmId}/harvests`, 'POST', data, accessToken),
      onSuccess: (_, variables) => {
        queryClient.invalidateQueries({ queryKey: ['farms', variables.farmId] });
        queryClient.invalidateQueries({ queryKey: ['farms', 'analytics'] });
      },
    });
  };

  const useAddExpense = () => {
    return useMutation({
      mutationFn: ({ farmId, data }: { farmId: string; data: Omit<Expense, 'id'> }) =>
        mutateWithAuth(`/farms/${farmId}/expenses`, 'POST', data, accessToken),
      onSuccess: (_, variables) => {
        queryClient.invalidateQueries({ queryKey: ['farms', variables.farmId] });
        queryClient.invalidateQueries({ queryKey: ['farms', 'analytics'] });
      },
    });
  };

  const useAddSale = () => {
    return useMutation({
      mutationFn: ({ farmId, data }: { farmId: string; data: Omit<Sale, 'id'> }) =>
        mutateWithAuth(`/farms/${farmId}/sales`, 'POST', data, accessToken),
      onSuccess: (_, variables) => {
        queryClient.invalidateQueries({ queryKey: ['farms', variables.farmId] });
        queryClient.invalidateQueries({ queryKey: ['farms', 'analytics'] });
      },
    });
  };

  return {
    useFarmList,
    useFarm,
    useFarmAnalytics,
    useCreateFarm,
    useUpdateFarm,
    useDeleteFarm,
    useAddField,
    useAddRecord,
    useAddHarvest,
    useAddExpense,
    useAddSale,
  };
}
