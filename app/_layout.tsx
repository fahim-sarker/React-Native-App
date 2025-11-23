import "nativewind";
import { Stack } from "expo-router";
import "../global.css"
import Navbar from "@/Components/Navbar";

export default function RootLayout() {
  return (
    <>
      <Stack screenOptions={{ headerShown: false }}/>
      <Navbar />
    </>
  )
    ;
}
