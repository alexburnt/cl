// apiService.js
const BASE_URL = "https://api.example.com";
const apiFetch = async (endpoint: string, options?: any) => {
  const { method = "GET", body } = options;
  const headers = {
    "Content-Type": "application/json",
    ...(options.headers || {}),
  };

  try {
    const response = await fetch(`${BASE_URL}${endpoint}`, {
      method,
      headers,
      ...(body && { body: JSON.stringify(body) }),
    });
    if (!response.ok) {
      const error = await response.json();
      throw new Error(error.message || "API Error");
    }

    return await response.json();
  } catch (error) {
    console.error("API fetch error:", error);
    throw error;
  }
};
// Common method for GET requests
export const getData = (endpoint: string) => {
  return apiFetch(endpoint, { method: "GET" });
};
// Common method for mutation requests
export const postData = (
  endpoint: string,
  method: "POST" | "PUT" | "DELETE",
  body: any = {}
) => {
  return apiFetch(endpoint, {
    method,
    body,
  });
};
// Functions
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import {
  CONFIRM,
  CUSTOMERS,
  ITEMS,
  LOGIN,
  SALES_ORDERS,
  UNITS,
} from "./utils/apiUrls";
import { IResponse, LoginCredentials, SalesOrder } from "./types";

export const useLogin = () => {
  return useMutation({
    mutationFn: (credentials: LoginCredentials) =>
      postData(LOGIN, "POST", credentials),
    onSuccess: (data) => {
      // store in local storage
      localStorage.setItem("user", JSON.stringify(data));
    },
    onError: (error) => {
      // Handle login error
      console.error("Login failed", error);
    },
  });
};
// get customers
export const useCustomers = () => {
  return useQuery({
    queryKey: ["customers"],
    queryFn: () => getData(CUSTOMERS),
    refetchOnWindowFocus: false,
  });
};

// get units
export const useUnits = () => {
  return useQuery({
    queryKey: ["units"],
    queryFn: () => getData(UNITS),
  });
};

// get sales orders
export const useSalesOrders = (filters?: any) => {
  return useQuery({
    queryKey: ["saleorders"],
    queryFn: () =>
      getData(
        SALES_ORDERS + (filters ? "?" + new URLSearchParams(filters) : "")
      ),
  });
};

// get sales order
export const useSalesOrder = (id: string) => {
  return useQuery<IResponse<SalesOrder>>({
    queryKey: ["saleorder", id],
    queryFn: () => getData(`${SALES_ORDERS}/${id}`),
  });
};

// create sales order
export const useCreateSalesOrder = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (data: any) => postData(SALES_ORDERS, "POST", data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["saleorders"] });
    },
    onError: (error) => {
      console.error("Failed to create sales order", error);
    },
  });
};

// update sales order item
export const useUpdateSalesOrderItem = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({
      salesOrderId,
      itemId,
      data,
    }: {
      salesOrderId: string;
      itemId: string;
      data: any;
    }) =>
      postData(
        `${SALES_ORDERS}/${salesOrderId}/${ITEMS}/${itemId}`,
        "PUT",
        data
      ),
    onSuccess: ({ salesOrderId }) => {
      queryClient.invalidateQueries({ queryKey: ["saleorder", salesOrderId] });
    },
    onError: (error) => {
      console.error("Failed to update sales order item", error);
    },
  });
};

// delete sales order item
export const useDeleteSalesOrderItem = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({
      salesOrderId,
      itemId,
    }: {
      salesOrderId: string;
      itemId: string;
    }) =>
      postData(`${SALES_ORDERS}/${salesOrderId}/${ITEMS}/${itemId}`, "DELETE"),
    onSuccess: ({ salesOrderId }) => {
      queryClient.invalidateQueries({ queryKey: ["saleorder", salesOrderId] });
    },
    onError: (error) => {
      console.error("Failed to delete sales order item", error);
    },
  });
};

// confirm sales order
export const useConfirmSalesOrder = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (id: string) =>
      postData(`${SALES_ORDERS}/${id}${CONFIRM}`, "POST"),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["saleorders"] });
    },
    onError: (error) => {
      console.error("Failed to create sales order", error);
    },
  });
};
