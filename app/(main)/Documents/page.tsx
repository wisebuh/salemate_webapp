import { Metadata } from "next";
import DocumentsPage from "./DocumentsPage";

export const metadata: Metadata = {
  title: 'Dashboard',
  description: 'Your dashboard',
}


export default function Page() {
  return <DocumentsPage />;
}