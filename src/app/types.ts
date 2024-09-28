import { integrationStatus, Status } from "./utils/constants";

export interface LoginCredentials {
  email: string;
  password: string;
}
export interface IResponse<T> {
  data: T;
  error: string;
}
export interface Customer {
  id: string;
  customer_name: string;
}
export interface SalesOrderItem {
  id: string;
  name: string;
  price: string;
  quantity: string;
  total: string;
}
export interface InputDetails {
  text: string;
  file: string;
  type: "text" | "file" | "pdf";
}
export interface FilterData {
  customers: Customer[];
  date: {
    from: string;
    to: string;
  };
  status: keyof typeof Status;
}
export interface PriceDetails {
  sub_total: string;
  tax: string;
  total: string;
}
export interface SalesOrder {
  id: string;
  customer_id: string;
  sales_order_id: string;
  sales_order_number: string;
  customer_name: string;
  sales_order_date: string;
  total: string;
  status: keyof typeof Status;
  price_details: PriceDetails;
  items: SalesOrderItem[];
  shipping_address: string;
  suggestions: SalesOrderItem[];
  input_details: InputDetails;
}

export interface Integration {
  id: string;
  name: string;
  logo_url: string;
  status: keyof typeof integrationStatus;
  instructions: string[];
  properties: {
    name: string;
    value: string;
    type: "text" | "password";
  }[];
}
