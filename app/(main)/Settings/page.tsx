
import { Metadata } from "next";
import SettingsPage from "./SettingsPage";

export const metadata: Metadata = {
  title: 'Settings',
  description: 'Your account settings and preferences.',
}


export default function Page() {
  return <SettingsPage />;
}