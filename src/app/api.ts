// apiService.js
const apiFetch = async (endpoint: string, options?: any) => {
  const { method = "GET", body } = options;
  const metaData = JSON.parse(localStorage.getItem("metaData") || "{}");
  const headers = {
    "Content-Type": "application/json",
    Authorization: `Bearer ${metaData?.access_token}`,
    "X-TENANT-ID": metaData?.tenant_id,
    ...(options.headers || {}),
  };

  try {
    const response = await fetch(
      `${process.env.NEXT_PUBLIC_BASE_URL}${endpoint}`,
      {
        method,
        headers,
        ...(body && { body: JSON.stringify(body) }),
      }
    );
    if (!response.ok) {
      const error = await response.json();
      if (error.http_status === "UNAUTHORIZED") {
        window.location.href = "/login";
      } else throw new Error(error.message || "API Error");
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
  ANNUAL_REVENUE,
  COMPANY,
  CONFIRM,
  CONSTANT_RANGE,
  COUNTRY,
  CUSTOMER_RANGE,
  CUSTOMER_VALIDATION,
  CUSTOMERS,
  DELIVERY_DETAILS,
  EMPLOYEE_RANGE,
  ITEMS,
  LINE_ITEMS,
  LOGIN,
  REFRESH,
  SALES_ORDERS,
  UOM,
  USERS,
  VERSION1,
} from "./utils/apiUrls";
import {
  Company,
  Country,
  Customer,
  CustomerItems,
  DeliveryDetails,
  IResponse,
  LoginCredentials,
  SalesOrder,
} from "./types";

export const useLogin = () => {
  return useMutation({
    mutationFn: (credentials: LoginCredentials) =>
      postData(VERSION1 + USERS + LOGIN, "POST", credentials),
    onSuccess: (data) => {
      const metaData = data?.data;
      if (metaData) {
        // store in local storage
        localStorage.setItem("metaData", JSON.stringify(metaData));
      }
    },
    onError: (error) => {
      // Handle login error
      console.error("Login failed", error);
    },
  });
};

// get countries
export const useCountries = () => {
  return useQuery<IResponse<Country[]>>({
    queryKey: ["countries"],
    queryFn: () => getData(VERSION1 + COUNTRY),
    refetchOnWindowFocus: false,
  });
};
// get customer ranges
export const useCustomerRanges = () => {
  return useQuery<IResponse<{ key: string; label: string }[]>>({
    queryKey: ["customers"],
    queryFn: () =>
      getData(VERSION1 + COMPANY + CONSTANT_RANGE + CUSTOMER_RANGE),
    refetchOnWindowFocus: false,
  });
};
// get employee ranges
export const useEmployeeRanges = () => {
  return useQuery<IResponse<{ key: string; label: string }[]>>({
    queryKey: ["employees"],
    queryFn: () =>
      getData(VERSION1 + COMPANY + CONSTANT_RANGE + EMPLOYEE_RANGE),
    refetchOnWindowFocus: false,
  });
};
// get Annual revenue
export const useAnnualRevenue = () => {
  return useQuery<IResponse<{ key: string; label: string }[]>>({
    queryKey: ["annual_revenue"],
    queryFn: () =>
      getData(VERSION1 + COMPANY + CONSTANT_RANGE + ANNUAL_REVENUE),
    refetchOnWindowFocus: false,
  });
};
// get units
export const useUnits = ({
  id,
  enabled = true,
}: {
  id: string;
  enabled?: boolean;
}) => {
  return useQuery<IResponse<string[]>>({
    queryKey: ["units"],
    queryFn: () => getData(VERSION1 + COMPANY + CUSTOMERS + `/${id}` + UOM),
    enabled: enabled,
  });
};
// get sales orders
export const useSalesOrders = (filters?: any) => {
  return useQuery({
    queryKey: ["saleorders"],
    queryFn: () =>
      getData(
        VERSION1 +
          COMPANY +
          SALES_ORDERS +
          (filters ? "?" + new URLSearchParams(filters) : "")
      ),
  });
};
// get sales order
export const useSalesOrder = (id: string) => {
  return useQuery<IResponse<SalesOrder>>({
    queryKey: ["saleorder", id],
    queryFn: () => getData(`${VERSION1 + COMPANY + SALES_ORDERS}/${id}`),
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
    mutationFn: ({ salesOrderId, data }: { salesOrderId: string; data: any }) =>
      postData(
        `${VERSION1 + COMPANY + SALES_ORDERS}/${salesOrderId}`,
        "PUT",
        data
      ),
    onSuccess: (_, { salesOrderId }) => {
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
      line_item_id,
    }: {
      salesOrderId: string;
      line_item_id: string;
    }) =>
      postData(
        `${
          VERSION1 + COMPANY + SALES_ORDERS
        }/${salesOrderId}${LINE_ITEMS}/${line_item_id}`,
        "DELETE"
      ),
    onSuccess: (_, { salesOrderId }) => {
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
      postData(`${VERSION1 + COMPANY + SALES_ORDERS}/${id}${CONFIRM}`, "POST"),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["saleorders"] });
    },
    onError: (error) => {
      console.error("Failed to create sales order", error);
    },
  });
};

// company
export const useCompany = () => {
  return useQuery<IResponse<Company>>({
    queryKey: ["company"],
    queryFn: () => getData(VERSION1 + COMPANY),
    refetchOnWindowFocus: false,
  });
};
// update company
export const useUpdateCompany = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (company: Company) =>
      postData(VERSION1 + COMPANY, "PUT", company),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["company"] });
    },
    onError: (error) => {
      console.error("Failed to update company", error);
    },
  });
};
// update delivery details
export const useUpdateDeliveryDetails = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (details: DeliveryDetails) =>
      postData(VERSION1 + COMPANY + DELIVERY_DETAILS, "PUT", details),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["company"] });
    },
    onError: (error) => {
      console.error("Failed to update delivery details", error);
    },
  });
};
// customers
export const useCustomers = () => {
  return useQuery<IResponse<Customer[]>>({
    queryKey: ["customers"],
    queryFn: () => getData(VERSION1 + COMPANY + CUSTOMERS),
    refetchOnWindowFocus: false,
  });
};
// refresh customers
export const useRefreshCustomers = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: () => getData(VERSION1 + COMPANY + CUSTOMERS + REFRESH),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["customers"] });
    },
    onError: (error) => {
      console.error("Failed to refresh customers", error);
    },
  });
};
// customer confirm
export const useCustomerConfirm = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (customerId: string) =>
      postData(
        VERSION1 +
          COMPANY +
          SALES_ORDERS +
          `/${customerId}` +
          CUSTOMER_VALIDATION +
          CONFIRM,
        "PUT"
      ),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["customers"] });
    },
    onError: (error) => {
      console.error("Failed to confirm customer", error);
    },
  });
};
// get customer items
export const useCustomerItems = (customerId: string) => {
  return useQuery<IResponse<CustomerItems[]>>({
    queryKey: ["customerItems", customerId],
    queryFn: () =>
      getData(VERSION1 + COMPANY + CUSTOMERS + `/${customerId}` + ITEMS),
    refetchOnWindowFocus: false,
  });
};
