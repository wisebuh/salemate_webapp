
import { Metadata } from "next";
import ContactPage from "./ContactPage";

export const metadata: Metadata = {
  title: 'Contacts',
  description: 'Your contacts',

}


export default function Page() {
  return <ContactPage />;
}