import "./globals.css";
import Header from "./components/Header";

export const metadata = {
  title: "লেবার মার্কেট প্লেস",
};

export default function RootLayout({ children }) {
  return (
    <html lang="bn">
      <body>
        <Header />
        <main>{children}</main>
        <footer>
          <p>লেবার মার্কেট প্লেস &mdash; ন্যায্য কাজের ন্যায্য মজুরি।</p>
        </footer>
      </body>
    </html>
  );
}
