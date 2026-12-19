import Logo from "./components/Logo";
import Navigation from "./components/Navigation";

export const metadata = {
  title: "Bizrib Tours Website",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <header>
          <Logo />
          <Navigation />
        </header>
        <main>{children}</main>
        <footer> Copyright by Bizrib Tours</footer>
      </body>
    </html>
  );
}
