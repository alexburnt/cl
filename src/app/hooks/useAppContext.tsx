import React, { createContext, useContext, useReducer } from "react";
import { SalesOrder, SalesOrderItem, User } from "../types";

type Action = {
  type:
    | "METADATA"
    | "ACTIVE_COMPANY"
    | "SWITCHING_COMPANY"
    | "SALES_ORDER"
    | "SALES_ORDER_LINE_ITEMS";
  payload?:
    | { access_token: string; user: User }
    | User["tenants"][number]
    | Partial<SalesOrder>
    | (SalesOrderItem & { new: boolean; newly_added: boolean });
};
type State = {
  access_token: string;
  user: User;
  activeCompany: User["tenants"][number];
  isSwitchingCompany: boolean;
  salesOrder: Partial<SalesOrder>;
};
// initial state
const initialState: State = {
  access_token: "",
  user: {
    id: "",
    email: "",
    first_name: "",
    last_name: "",
    full_name: "",
    tenants: [
      {
        tenant_id: "",
        user_role: "ADMIN",
        tenant_identifier: "",
        time_zone_offset: "",
        currency: "",
        country: "",
        company_name: "",
        company_logo: "",
        locale: "",
      },
    ],
    verified: false,
    temp_password: false,
  },
  activeCompany: {
    tenant_id: "",
    user_role: "ADMIN",
    tenant_identifier: "",
    time_zone_offset: "",
    currency: "",
    country: "",
    company_name: "",
    company_logo: "",
    locale: "",
  },
  isSwitchingCompany: false,
  salesOrder: {},
};

// Define a reducer function
const reducer = (state: State, action: Action): State => {
  switch (action.type) {
    case "METADATA":
      const payload = action.payload as Omit<State, "activeCompany">;
      return {
        ...state,
        access_token: payload?.access_token,
        user: {
          ...state.user,
          id: payload?.user?.id,
          email: payload?.user?.email,
          first_name: payload?.user?.first_name,
          last_name: payload?.user?.last_name,
          full_name: payload?.user?.full_name,
          tenants: payload?.user?.tenants,
          verified: payload?.user?.verified,
          temp_password: payload?.user?.temp_password,
        },
      };
    case "ACTIVE_COMPANY":
      localStorage.setItem("activeCompany", JSON.stringify(action.payload));
      return {
        ...state,
        activeCompany: action.payload as unknown as User["tenants"][number],
      };
    case "SWITCHING_COMPANY":
      return {
        ...state,
        isSwitchingCompany: !state.isSwitchingCompany,
      };
    case "SALES_ORDER":
      return {
        ...state,
        salesOrder: {
          ...state.salesOrder,
          ...(action.payload as Partial<SalesOrder>),
        },
      };
    case "SALES_ORDER_LINE_ITEMS":
      const items = state.salesOrder.line_items || [];
      items.push(action.payload as any);
      return {
        ...state,
        salesOrder: {
          ...state.salesOrder,
          line_items: items,
        },
      };
    default:
      return state;
  }
};
// Create a context
const AppContext = createContext<[State, React.Dispatch<Action>]>([
  initialState,
  () => {},
]);

// Create a provider component
export const AppProvider = ({ children }: { children: React.ReactNode }) => {
  const [state, dispatch] = useReducer(reducer, initialState);

  return (
    <AppContext.Provider value={[state, dispatch]}>
      {children}
    </AppContext.Provider>
  );
};

// Custom hook to use the AppContext
export const useAppContext = () => {
  return useContext(AppContext);
};

// ... existing code ...
