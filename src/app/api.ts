// apiService.js
const apiFetch = async (endpoint: string, options?: any) => {
  const { method = "GET", body } = options;
  const offset = new Date().getTimezoneOffset();
  const hours = Math.abs(parseInt((offset / 60).toString()))
    .toString()
    .padStart(2, "0");
  const minutes = Math.abs(offset % 60)
    .toString()
    .padStart(2, "0");
  const sign = offset <= 0 ? "+" : "-";
  const metaData: { access_token: string; user: User } = JSON.parse(
    localStorage.getItem("metaData") || "{}"
  );
  const activeCompany: User["tenants"][number] = JSON.parse(
    localStorage.getItem("activeCompany") || "{}"
  );
  const headers = {
    "Content-Type": "application/json",
    Authorization: `Bearer ${metaData?.access_token}`,
    "X-TENANT-ID": activeCompany?.tenant_id,
    time_zone_offset: `${sign}${hours}:${minutes}`,
    ...(options.headers || {}),
  };
  if (options?.headers?.["Content-Type"] === "multipart/form-data")
    delete headers["Content-Type"];
  try {
    const response = await fetch(
      `${process.env.NEXT_PUBLIC_BASE_URL}${endpoint}`,
      {
        method,
        headers,
        ...(body && {
          body:
            options?.headers?.["Content-Type"] === "multipart/form-data"
              ? body
              : JSON.stringify(body),
        }),
      }
    );
    if (!response.ok) {
      const error = await response.json();
      if (error.http_status === "UNAUTHORIZED") {
        const currentPath = location.pathname + location.search;
        sessionStorage.setItem("redirectPath", currentPath);
        window.location.href = "/login";
      }
      throw error;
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
  body: any = {},
  headers?: any
) => {
  return apiFetch(endpoint, {
    method,
    body,
    headers,
  });
};
// Functions
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import {
  ACTIVITIES,
  ANNUAL_REVENUE,
  AUTH,
  AVAILABLE_ERP,
  BLOCK_EMAILS,
  CALLBACK,
  CANCEL,
  CHANGE_PASSWORD,
  COMPANY,
  CONFIRM,
  CONSTANT_RANGE,
  COUNTRY,
  CUSTOMER_RANGE,
  CUSTOMER_VALIDATION,
  CUSTOMERS,
  DELIVERY_DETAILS,
  EMPLOYEE_RANGE,
  ERP,
  FORGOT_PASSWORD,
  HIGHLIGHTS,
  ITEMS,
  LINE_ITEMS,
  LOGIN,
  LOGO,
  MARK_AS_VALIDATED,
  MISSING_ITEMS,
  NYLAS,
  ORDER_DESK,
  PASSWORD,
  RECENT_SALES_ORDERS,
  REFRESH,
  REQUEST_CHANGE,
  RESET_PASSWORD,
  ROLE,
  SALES_ORDERS,
  SHIPPING_ADDRESS,
  STATUS,
  TABLE_VIEW,
  UOM,
  UPDATE,
  UPDATE_AND_CONFIRM,
  USERS,
  VERIFY,
  VERIFY_EMAIL,
  VERIFY_PASSWORD_RESET,
  VERSION1,
} from "./utils/apiUrls";
import {
  Activity,
  Company,
  Country,
  Customer,
  CustomerAddress,
  CustomerItems,
  DeliveryDetails,
  IHighlights,
  Integration,
  IResponse,
  LoginCredentials,
  OrderDesk,
  ROLES,
  SalesOrder,
  User,
  UserDetails,
} from "./types";

export const useLogin = () => {
  return useMutation({
    mutationFn: (credentials: LoginCredentials) =>
      postData(VERSION1 + USERS + LOGIN, "POST", credentials),
    onSuccess: (data) => {
      const metaData: { user: User } = data?.data;
      if (metaData) {
        let tenant = localStorage.getItem("activeCompany");
        let existingTenant;
        if (tenant) {
          tenant = JSON.parse(tenant);
          existingTenant = metaData?.user?.tenants?.some(
            (ten) =>
              ten.tenant_id ===
              (tenant as unknown as User["tenants"][number])?.tenant_id
          );
        }
        // store in local storage
        localStorage.setItem("metaData", JSON.stringify(metaData));
        if (
          (!tenant || (!!tenant && Object.keys(tenant).length === 0)) &&
          !existingTenant
        )
          localStorage.setItem(
            "activeCompany",
            JSON.stringify(metaData?.user?.tenants?.[0])
          );
      }
    },
    onError: (error) => {
      console.error("Login failed", error);
    },
  });
};
// send code to email
export const useSendCodeToEmail = () => {
  return useMutation({
    mutationFn: (email: string) =>
      postData(VERSION1 + AUTH + FORGOT_PASSWORD, "POST", { email }),
    onError: (error) => {
      console.error("Failed to send code to email", error);
    },
  });
};
// verify password reset
export const useVerifyPasswordReset = () => {
  return useMutation({
    mutationFn: (data: { email: string; code: number }) =>
      postData(VERSION1 + AUTH + VERIFY_PASSWORD_RESET, "POST", data),
    onError: (error) => {
      console.error("Failed to verify password reset", error);
    },
  });
};
// reset password
export const useResetPassword = () => {
  return useMutation({
    mutationFn: (data: { email: string; newPassword: string }) =>
      postData(VERSION1 + AUTH + RESET_PASSWORD, "PUT", data),
    onError: (error) => {
      console.error("Failed to reset password", error);
    },
  });
};
// change temp password
export const useChangeTempPassword = () => {
  return useMutation({
    mutationFn: (data: {
      email: string;
      new_password: string;
      tenant_id: string;
    }) => postData(VERSION1 + USERS + CHANGE_PASSWORD, "PUT", data),
    onError: (error) => {
      console.error("Change temp password failed", error);
    },
  });
};
// verify email
export const useVerifyEmail = () => {
  return useMutation({
    mutationFn: (data: {
      email: string;
      verificationCode: number;
      tenantId: string;
    }) => postData(VERSION1 + USERS + VERIFY_EMAIL, "POST", data),
    onError: (error) => {
      // Handle verify email error
      console.error("Verify email failed", error);
    },
  });
};

// integration callback
export const useIntegrationCallback = (query: string) => {
  return useQuery<IResponse<any>>({
    queryKey: ["callback"],
    queryFn: () => getData(VERSION1 + COMPANY + ERP + CALLBACK + query),
    refetchOnWindowFocus: false,
    enabled: false,
  });
};
// nylad callback
export const useNylasCallback = (query: string) => {
  return useQuery<IResponse<any>>({
    queryKey: ["callback"],
    queryFn: () => getData(VERSION1 + NYLAS + CALLBACK + query),
    refetchOnWindowFocus: false,
    enabled: false,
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
// get highlights
export const useHighlights = () => {
  return useQuery<IResponse<IHighlights>>({
    queryKey: ["highlights"],
    queryFn: () => getData(VERSION1 + COMPANY + SALES_ORDERS + HIGHLIGHTS),
    refetchOnWindowFocus: false,
    enabled: false,
  });
};

// get sales orders
export const useSalesOrders = (filters?: { page?: string }) => {
  return useQuery({
    queryKey: ["saleorders", filters],
    queryFn: () => {
      const newFilters = Object.entries(filters || {}).filter(
        ([_key, value]) => !!value
      );
      return getData(
        VERSION1 +
          COMPANY +
          SALES_ORDERS +
          (newFilters ? "?" + new URLSearchParams(newFilters).toString() : "")
      );
    },
    refetchOnWindowFocus: false,
    enabled: false,
    gcTime: 0,
  });
};
// get sales order
export const useSalesOrder = (id: string, enabled?: boolean) => {
  return useQuery<IResponse<SalesOrder>>({
    queryKey: ["saleorder", id],
    queryFn: () => getData(`${VERSION1 + COMPANY + SALES_ORDERS}/${id}`),
    refetchOnWindowFocus: false,
    enabled: enabled ?? true,
  });
};
// get single sales order detail for processing status
export const useSalesOrderDetail = (id: string, enabled?: boolean) => {
  return useQuery<IResponse<SalesOrder>>({
    queryKey: ["singlesaleorder", id],
    queryFn: () =>
      getData(`${VERSION1 + COMPANY + SALES_ORDERS}/${id}${TABLE_VIEW}`),
    refetchOnWindowFocus: false,
    enabled: false,
  });
};
// get sales order statuses
export const useSalesOrderStatuses = () => {
  return useQuery<IResponse<{ key: string; label: string }[]>>({
    queryKey: ["saleorderstatuses"],
    queryFn: () => getData(`${VERSION1 + COMPANY + SALES_ORDERS + STATUS}`),
    refetchOnWindowFocus: false,
  });
};
// create sales order
export const useCreateSalesOrder = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({
      customer_id,
      customer_shipping_address_id,
      delivery_date,
      data,
    }: {
      customer_id: string;
      customer_shipping_address_id: string;
      delivery_date: string;
      data: { type: "FILE" | "TEXT"; text: string; file: FormData };
    }) =>
      postData(
        VERSION1 +
          COMPANY +
          SALES_ORDERS +
          `?customer_id=${customer_id}&customer_shipping_address_id=${customer_shipping_address_id}&delivery_date=${delivery_date}`,
        "POST",
        data.type === "TEXT" ? { text: data.text } : data.file,
        {
          "Content-Type":
            data.type === "TEXT" ? "application/json" : "multipart/form-data",
        }
      ),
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
      // queryClient.invalidateQueries({ queryKey: ["saleorder", salesOrderId] });
      queryClient.invalidateQueries({ queryKey: ["activities"] });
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
      queryClient.invalidateQueries({ queryKey: ["activities"] });
    },
    onError: (error) => {
      console.error("Failed to delete sales order item", error);
    },
  });
};
// delete missing item
export const useDeleteSalesOrderMissingItem = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({
      salesOrderId,
      missing_item_id,
    }: {
      salesOrderId: string;
      missing_item_id: string;
    }) =>
      postData(
        `${
          VERSION1 + COMPANY + SALES_ORDERS
        }/${salesOrderId}${MISSING_ITEMS}/${missing_item_id}`,
        "DELETE"
      ),
    onSuccess: (_, { salesOrderId }) => {
      queryClient.invalidateQueries({ queryKey: ["saleorder", salesOrderId] });
      queryClient.invalidateQueries({ queryKey: ["activities"] });
    },
    onError: (error) => {
      console.error("Failed to delete sales order missing item", error);
    },
  });
};
// confirm sales order
export const useConfirmSalesOrder = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ id, body }: { id: string; body: any }) =>
      postData(
        `${VERSION1 + COMPANY + SALES_ORDERS}/${id}${UPDATE_AND_CONFIRM}`,
        "PUT",
        body
      ),
    onSuccess: (_, id) => {
      queryClient.invalidateQueries({ queryKey: ["saleorders"] });
      queryClient.invalidateQueries({ queryKey: ["saleorder", id] });
    },
    onError: (error) => {
      console.error("Failed to confirm sales order", error);
    },
  });
};
// delete sales order
export const useDeleteSalesOrder = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ salesOrderId }: { salesOrderId: string }) =>
      postData(
        `${VERSION1 + COMPANY + SALES_ORDERS}/${salesOrderId}`,
        "DELETE"
      ),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["saleorders"] });
    },
    onError: (error) => {
      console.error("Failed to delete sales order", error);
    },
  });
};
// cancel sales order
export const useCancelSalesOrder = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({
      salesOrderId,
      reason,
    }: {
      salesOrderId: string;
      reason: string;
    }) =>
      postData(
        `${VERSION1 + COMPANY + SALES_ORDERS}/${salesOrderId}${CANCEL}`,
        "PUT",
        { reason }
      ),
    onSuccess: (_, { salesOrderId }) => {
      queryClient.invalidateQueries({ queryKey: ["saleorder", salesOrderId] });
      queryClient.invalidateQueries({ queryKey: ["activities"] });
    },
    onError: (error) => {
      console.error("Failed to delete sales order", error);
    },
  });
};
// mark as validated
export const useMarkAsValidated = () => {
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
        }/${salesOrderId}${LINE_ITEMS}/${line_item_id}${MARK_AS_VALIDATED}`,
        "PUT"
      ),
    onSuccess: (_, { salesOrderId }) => {
      queryClient.invalidateQueries({ queryKey: ["saleorder", salesOrderId] });
      queryClient.invalidateQueries({ queryKey: ["activities"] });
    },
    onError: (error) => {
      console.error("Failed to mark as validate sales order item", error);
    },
  });
};
// verify order
export const useOrderVerify = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ salesOrderId }: { salesOrderId: string }) =>
      postData(
        `${VERSION1 + COMPANY + SALES_ORDERS}/${salesOrderId}${VERIFY}`,
        "PUT"
      ),
    onSuccess: (_, { salesOrderId }) => {
      queryClient.invalidateQueries({ queryKey: ["saleorder", salesOrderId] });
      queryClient.invalidateQueries({ queryKey: ["activities"] });
    },
    onError: (error) => {
      console.error("Failed to verify sales order", error);
    },
  });
};
// activities
export const useActivities = (id: string) => {
  return useQuery<
    IResponse<{
      customer_id: string;
      customer_name: string;
      activities: Activity[];
    }>
  >({
    queryKey: ["activities"],
    queryFn: () =>
      getData(VERSION1 + COMPANY + SALES_ORDERS + `/${id}` + ACTIVITIES),
    refetchOnWindowFocus: false,
    gcTime: 0,
  });
};
// customer history
export const useCustomerHistory = ({
  salesOrderId,
  customerId,
}: {
  salesOrderId: string;
  customerId: string;
}) => {
  return useQuery<IResponse<SalesOrder[]>>({
    queryKey: ["customerhistory", salesOrderId, customerId],
    queryFn: () =>
      getData(
        VERSION1 +
          COMPANY +
          SALES_ORDERS +
          `/${salesOrderId}` +
          RECENT_SALES_ORDERS +
          CUSTOMERS +
          `/${customerId}`
      ),
    refetchOnWindowFocus: false,
    enabled: false,
  });
};
// change customer of sales order
export const useChangeSalesOrderCustomer = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ salesOrderId, data }: { salesOrderId: string; data: any }) =>
      postData(
        `${VERSION1 + COMPANY + SALES_ORDERS}/${salesOrderId}${UPDATE}`,
        "PUT",
        data
      ),
    onSuccess: (_, { salesOrderId }) => {
      queryClient.invalidateQueries({ queryKey: ["saleorder", salesOrderId] });
    },
    onError: (error) => {
      console.error("Failed to change sales order customer", error);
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
// get logo
export const useLogo = () => {
  return useQuery<{ data: string }>({
    queryKey: ["logo"],
    queryFn: () => getData(VERSION1 + COMPANY + LOGO),
    refetchOnWindowFocus: false,
    enabled: false,
  });
};
// update logo
export const useUpdateLogo = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (logoData: FormData) =>
      postData(VERSION1 + COMPANY + LOGO, "POST", logoData, {
        "Content-Type": "multipart/form-data",
      }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["company"] });
    },
    onError: (error) => {
      console.error("Failed to update logo", error);
    },
  });
};
// delete logo
export const useDeleteLogo = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: () => postData(VERSION1 + COMPANY + LOGO, "DELETE"),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["company"] });
    },
    onError: (error) => {
      console.error("Failed to delete logo", error);
    },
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
// request change
export const useRequestChange = () => {
  return useMutation({
    mutationFn: () =>
      postData(`${VERSION1 + COMPANY + ORDER_DESK + REQUEST_CHANGE}`, "POST"),
    onSuccess: () => {},
    onError: (error) => {
      console.error("Failed to request order email change", error);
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
export const useCustomers = (search: string) => {
  return useQuery<IResponse<Customer[]>>({
    queryKey: ["customers"],
    queryFn: () =>
      getData(VERSION1 + COMPANY + CUSTOMERS + `?search=${search}`),
    refetchOnWindowFocus: false,
    enabled: false,
    staleTime: 0,
    gcTime: 0,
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
// customers address
export const useCustomersAddress = (id: string) => {
  return useQuery<IResponse<CustomerAddress[]>>({
    queryKey: ["customersaddress"],
    queryFn: () =>
      getData(VERSION1 + COMPANY + CUSTOMERS + `/${id}` + SHIPPING_ADDRESS),
    refetchOnWindowFocus: false,
    enabled: false,
  });
};
// customer confirm
export const useCustomerConfirm = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({
      customer_id,
      salesOrder_id,
      customer_shipping_address_id,
    }: {
      customer_id: string;
      salesOrder_id: string;
      customer_shipping_address_id: string;
    }) =>
      postData(
        VERSION1 +
          COMPANY +
          SALES_ORDERS +
          `/${salesOrder_id}` +
          CUSTOMER_VALIDATION +
          CONFIRM,
        "PUT",
        {
          customer_id,
          customer_shipping_address_id,
        }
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
export const useCustomerItems = (
  customerId: string,
  search: string,
  pricing: boolean = false,
  shippingAddressId: string
) => {
  return useQuery<IResponse<CustomerItems[]>>({
    queryKey: ["customerItems", customerId, shippingAddressId],
    queryFn: () => {
      const baseUrl = VERSION1 + COMPANY + CUSTOMERS + `/${customerId}`;
      const itemsUrl = `${baseUrl}/${shippingAddressId}${ITEMS}`;
      return getData(`${itemsUrl}?search=${search}&pricing=${pricing}`);
    },
    refetchOnWindowFocus: false,
    enabled: false,
  });
};

// fetch all users from the company
export const useAllUsers = () => {
  return useQuery<IResponse<UserDetails[]>>({
    queryKey: ["allUsers"],
    queryFn: () => getData(VERSION1 + COMPANY + USERS),
    refetchOnWindowFocus: false,
  });
};
// add user
export const useAddUser = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (user: Omit<UserDetails, "full_name" | "id">) =>
      postData(VERSION1 + COMPANY + USERS, "POST", user),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["allUsers"] });
    },
    onError: (error) => {
      console.error("Failed to add user", error);
    },
  });
};
// delete user
export const useDeleteUser = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (userId: string) =>
      postData(VERSION1 + COMPANY + USERS + `/${userId}`, "DELETE"),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["allUsers"] });
    },
    onError: (error) => {
      console.error("Failed to delete user", error);
    },
  });
};
// get user by user id
export const useUserById = (userId: string) => {
  return useQuery<IResponse<UserDetails>>({
    queryKey: ["user", userId],
    queryFn: () => getData(VERSION1 + COMPANY + USERS + `/${userId}`),
    refetchOnWindowFocus: false,
  });
};
// update user details
export const useUpdateUserDetails = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (user: Pick<User, "id" | "first_name" | "last_name">) =>
      postData(VERSION1 + COMPANY + USERS + `/${user.id}`, "PUT", {
        first_name: user.first_name,
        last_name: user.last_name,
      }),
    onSuccess: (_, user) => {
      queryClient.invalidateQueries({ queryKey: ["user", user.id] });
    },
    onError: (error) => {
      console.error("Failed to update user details", error);
    },
  });
};
// change user password
export const useChangeUserPassword = () => {
  return useMutation({
    mutationFn: ({
      userId,
      data,
    }: {
      userId: string;
      data: { old_password: string; new_password: string };
    }) =>
      postData(
        VERSION1 + COMPANY + USERS + `/${userId}` + PASSWORD,
        "PUT",
        data
      ),
    onError: (error) => {
      console.error("Failed to change user password", error);
    },
  });
};
// update user role
export const useUpdateUserRole = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ userId, user_role }: { userId: string; user_role: ROLES }) =>
      postData(
        VERSION1 +
          COMPANY +
          USERS +
          `/${userId}` +
          ROLE +
          `?user_role=${user_role}`,
        "PUT"
      ),
    onSuccess: (data) => {
      queryClient.invalidateQueries({ queryKey: ["allUsers"] });
    },
    onError: (error) => {
      console.error("Failed to update user role", error);
    },
  });
};

// get order desk email
export const useGetOrderDeskEmails = () => {
  return useQuery<IResponse<OrderDesk>>({
    queryKey: ["orderDeskEmails"],
    queryFn: () => getData(VERSION1 + COMPANY + ORDER_DESK),
  });
};
// update order desk email
export const useAddOrderDeskEmail = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ data }: { data: { email: string } }) =>
      postData(VERSION1 + COMPANY + ORDER_DESK, "POST", data),
    onError: (error) => {
      console.error("Failed to update order desk email", error);
    },
  });
};
// delete order desk email
export const useDeleteOrderDeskEmail = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ id }: { id: string }) =>
      postData(VERSION1 + COMPANY + ORDER_DESK + `/${id}`, "DELETE"),
    onSuccess: (data) => {
      queryClient.invalidateQueries({ queryKey: ["orderDeskEmails"] });
    },
    onError: (error) => {
      console.error("Failed to delete order desk email", error);
    },
  });
};
// get restricted order desk email
export const useGetRestrictedOrderDeskEmails = () => {
  return useQuery<IResponse<{ blocked_emails: string[] }>>({
    queryKey: ["restrictedOrderDeskEmails"],
    queryFn: () => getData(VERSION1 + COMPANY + ORDER_DESK + BLOCK_EMAILS),
  });
};
// restricted order desk email
export const useRestrictedEmail = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ data }: { data: { email: string } }) =>
      postData(
        VERSION1 + COMPANY + ORDER_DESK + BLOCK_EMAILS + `?email=${data.email}`,
        "POST"
      ),
    onSuccess: (data) => {
      queryClient.invalidateQueries({
        queryKey: ["restrictedOrderDeskEmails"],
      });
    },
    onError: (error) => {
      console.error("Failed to add restricted order desk email", error);
    },
  });
};
// delete blocked order desk email
export const useDeleteRestrictedOrderDeskEmail = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ email }: { email: string }) =>
      postData(
        VERSION1 + COMPANY + ORDER_DESK + BLOCK_EMAILS + `?email=${email}`,
        "DELETE"
      ),
    onSuccess: (data) => {
      queryClient.invalidateQueries({
        queryKey: ["restrictedOrderDeskEmails"],
      });
    },
    onError: (error) => {
      console.error("Failed to delete restricted order desk email", error);
    },
  });
};

// get ERP data
export const useGetERPData = () => {
  return useQuery<IResponse<Integration>>({
    queryKey: ["erpData"],
    queryFn: () => getData(VERSION1 + COMPANY + ERP),
    refetchOnWindowFocus: false,
  });
};
// get Available ERP data
export const useGetAvailableERPData = () => {
  return useQuery<IResponse<any>>({
    queryKey: ["availableErpData"],
    queryFn: () => getData(VERSION1 + AVAILABLE_ERP),
    enabled: false,
  });
};
// delete ERP data
export const useDeleteERPData = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: () => postData(VERSION1 + COMPANY + ERP, "DELETE"),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["erpData"] });
    },
    onError: (error) => {
      console.error("Failed to delete ERP data", error);
    },
  });
};
// add ERP data
export const useAddERPData = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ data }: { data: any }) =>
      postData(VERSION1 + COMPANY + ERP + AUTH, "POST", data),
    onError: (error) => {
      console.error("Failed to add ERP data", error);
    },
  });
};
