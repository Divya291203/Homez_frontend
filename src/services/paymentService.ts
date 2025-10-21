import { useInfiniteQuery, useQuery } from "@tanstack/react-query";
import { api } from "@/utils/apiAxios";
import { QUERY_KEYS } from "@/lib/queryClient";
import API_CONSTANT from "@/utils/apiConstant";
import type { PaymentResponse } from "@/types/payment";

export const paymentApiFunctions = {
	getPaymentsByLeaseId: async (
		leaseId: string,
		page: number = 1,
		limit: number = 10,
		status: string = "all"
	): Promise<PaymentResponse> => {
		const response = await api.get(
			API_CONSTANT.PAYMENTS.GET_BY_LEASE_ID(leaseId, status),
			{
				params: { page, limit },
			}
		);
		return response.data.data;
	},
	getPaymentHistory: async (
		page: number,
		limit: number,
		status: string
	): Promise<PaymentResponse> => {
		const response = await api.get(API_CONSTANT.PAYMENTS.GET_HISTORY(status), {
			params: { page, limit },
		});
		return response.data.data;
	},

	getTotalPayments: async () => {
		const response = await api.get(API_CONSTANT.STATS.LANDLORD.TOTAL_PAYMENTS);
		return response.data.data;
	},
};

export const useGetPaymentsByLease = (
	leaseId: string,
	limit: number = 10,
	status: string = "all"
) => {
	return useInfiniteQuery({
		queryKey: [QUERY_KEYS.PAYMENTS, leaseId, status],
		queryFn: ({ pageParam = 1 }) =>
			paymentApiFunctions.getPaymentsByLeaseId(
				leaseId,
				pageParam,
				limit,
				status
			),
		getNextPageParam: (lastPage) => {
			if (lastPage.pagination.hasNextPage) {
				return lastPage.pagination.page + 1;
			}
			return undefined;
		},
		initialPageParam: 1,
		enabled: !!leaseId,
	});
};

export const useGetPaymentHistory = (limit: number = 10, status: string) => {
	return useInfiniteQuery({
		queryKey: [QUERY_KEYS.PAYMENT_HISTORY, status],
		queryFn: ({ pageParam = 1 }) =>
			paymentApiFunctions.getPaymentHistory(pageParam, limit, status),
		getNextPageParam: (lastPage) => {
			if (lastPage.pagination.hasNextPage) {
				return lastPage.pagination.page + 1;
			}
			return undefined;
		},
		initialPageParam: 1,
	});
};

export const useGetTotalPayments = () => {
	return useQuery({
		queryKey: [QUERY_KEYS.TOTAL_PAYMENTS],
		queryFn: paymentApiFunctions.getTotalPayments,
	});
};
