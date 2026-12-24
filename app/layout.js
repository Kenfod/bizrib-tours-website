// import Logo from "@/app/_components/Logo";
// import Navigation from "@/app/_components/Navigation";

import { Josefin_Sans } from "next/font/google";

const josefin = Josefin_Sans({
  subsets: ["latin"],
  display: "swap",
});

import "@/app/_styles/globals.css";
import Header from "./_components/Header";
import { ReservationProvider } from "./_components/ReservationContext";

export const metadata = {
  title: {
    template: "%s : Bizrib Tours",
    default: "Welcome : Bizrib Tours",
  },
  description:
    "Experience the pinnacle of elegance and comfort with Bizrib Tours, where we put your rest and well-being first by providing the finest tour services. In a pleasant, welcoming environment, our dedicated team ensures you have a memorable experience of Kenya's finest wildlife.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body
        className={`${josefin.className} antialiased bg-primary-800 text-primary-100 min-h-screen flex flex-col relative`}
      >
        <Header />

        <div className="flex-1 px-8 py-12 grid">
          <main className="max-w-7xl mx-auto w-full">
            <ReservationProvider>{children}</ReservationProvider>
          </main>
        </div>
        <footer> Copyright by Bizrib Tours</footer>
      </body>
    </html>
  );
}
