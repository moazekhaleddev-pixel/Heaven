import { getToday } from "../utils/helpers";
import supabase from "./supabase";

export async function getRecentBookings(date) {
  const { data, error } = await supabase
    .from("bookings")
    .select("created_at,total_price,extras_price")
    .gte("created_at", date)
    .lte("created_at", getToday({ end: true }));

  if (error) {
    throw new Error("Faild to get recent bookings");
  }

  return data;
}

export async function getRecentStays(date) {
  const { data, error } = await supabase
    .from("bookings")
    .select("*,guests(full_name,email,country_flag),cabins(name)")
    .gte("start_date", date)
    .lte("start_date", getToday());

  if (error) {
    throw new Error("Faild to get recent bookings");
  }

  return data;
}
