import React, { createContext, useContext, useReducer } from "react";

type Action = {
  type: "METADATA";
  payload: any;
};
type State = {
  access_token: string;
  company_name: string;
  currency: string;
  tenant_id: string;
  timezone_offset: string;
  user: {
    id: string;
    email: string;
    first_name: string;
    last_name: string;
    full_name: string;
    role: string;
    tenant_id: string;
    verified: boolean;
  };
};
// Define the initial state
const initialState: State = {
  access_token: "",
  company_name: "",
  currency: "",
  tenant_id: "",
  timezone_offset: "",
  user: {
    id: "",
    email: "",
    first_name: "",
    last_name: "",
    full_name: "",
    role: "",
    tenant_id: "",
    verified: false,
  },
};

// Define a reducer function
const reducer = (state: State, action: Action) => {
  switch (action.type) {
    case "METADATA":
      const payload = action.payload;
      return {
        ...state,
        access_token: payload?.access_token,
        company_name: payload?.company_name,
        currency: payload?.currency,
        tenant_id: payload?.tenant_id,
        timezone_offset: payload?.timezone_offset,
        user: {
          ...state.user,
          id: payload?.user?.id,
          email: payload?.user?.email,
          first_name: payload?.user?.first_name,
          last_name: payload?.user?.last_name,
          full_name: payload?.user?.full_name,
          role: payload?.user?.role,
          tenant_id: payload?.user?.tenant_id,
          verified: payload?.user?.verified,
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
