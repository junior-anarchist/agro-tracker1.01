'use client';

import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { api } from '@/lib/api';
import { useAuth } from '@/lib/auth';

interface Market {
  id: string;
  name: string;
  county: string;
  region: string;
  commodities: string[];
}

interface MarketPrice {
  id: string;
  commodityId: string;
  commodityName: string;
  marketId: string;
  marketName: string;
  price: number;
  unit: string;
  currency: string;
  recordedAt: string;
}

interface PriceHistory {
  date: string;
  price: number;
  commodityName: string;
}

interface MarketsResponse {
  data: Market[];
  page: number;
  limit: number;
  total: number;
  totalPages: number;
}

interface PricesResponse {
  data: MarketPrice[];
  page: number;
  limit: number;
  total: number;
  totalPages: number;
}

interface HistoryResponse {
  data: PriceHistory[];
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

export function useMarkets() {
  const { accessToken } = useAuth();

  const useMarketList = (params?: { county?: string; region?: string; page?: number; limit?: number }) => {
    return useQuery({
      queryKey: ['markets', 'list', params],
      queryFn: () => {
        const searchParams = new URLSearchParams();
        if (params?.county) searchParams.set('county', params.county);
        if (params?.region) searchParams.set('region', params.region);
        if (params?.page) searchParams.set('page', String(params.page));
        if (params?.limit) searchParams.set('limit', String(params.limit));
        const query = searchParams.toString();
        return fetchWithAuth<MarketsResponse>(
          `/markets${query ? `?${query}` : ''}`,
          accessToken
        );
      },
    });
  };

  const useMarketPrices = (params?: {
    commodityId?: string;
    marketId?: string;
    startDate?: string;
    endDate?: string;
    page?: number;
    limit?: number;
  }) => {
    return useQuery({
      queryKey: ['markets', 'prices', params],
      queryFn: () => {
        const searchParams = new URLSearchParams();
        if (params?.commodityId) searchParams.set('commodityId', params.commodityId);
        if (params?.marketId) searchParams.set('marketId', params.marketId);
        if (params?.startDate) searchParams.set('startDate', params.startDate);
        if (params?.endDate) searchParams.set('endDate', params.endDate);
        if (params?.page) searchParams.set('page', String(params.page));
        if (params?.limit) searchParams.set('limit', String(params.limit));
        const query = searchParams.toString();
        return fetchWithAuth<PricesResponse>(
          `/markets/prices${query ? `?${query}` : ''}`,
          accessToken
        );
      },
    });
  };

  const usePriceHistory = (params?: { commodityId?: string; marketId?: string; days?: number }) => {
    return useQuery({
      queryKey: ['markets', 'history', params],
      queryFn: () => {
        const searchParams = new URLSearchParams();
        if (params?.commodityId) searchParams.set('commodityId', params.commodityId);
        if (params?.marketId) searchParams.set('marketId', params.marketId);
        if (params?.days) searchParams.set('days', String(params.days));
        const query = searchParams.toString();
        return fetchWithAuth<HistoryResponse>(
          `/markets/history${query ? `?${query}` : ''}`,
          accessToken
        );
      },
    });
  };

  return {
    useMarketList,
    useMarketPrices,
    usePriceHistory,
  };
}
