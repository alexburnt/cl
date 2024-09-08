import { default as LeftPane } from "@/components/LeftPane";
import { Stack } from "@mui/material";
import { redirect } from "next/navigation";

export default function Home() {
  redirect("/orders");
}
