import "./globals.css";
import Header from "./components/Header";
import { LangProvider } from "./components/LangProvider";
import { getLang } from "./lib/lang-server";
import { makeT } from "./lib/lang";

export async function generateMetadata() {
  const lang = await getLang();

  return {
    title: makeT(lang)("লেবার মার্কেট প্লেস"),
  };
}

export default async function RootLayout({ children }) {
  const lang = await getLang();
  const t = makeT(lang);

  return (
    <html lang={lang}>
      <body>
        <LangProvider lang={lang}>
          <Header />
          <main>{children}</main>
          <footer>
            <p>{t("লেবার মার্কেট প্লেস — ন্যায্য কাজের ন্যায্য মজুরি।")}</p>
          </footer>
        </LangProvider>
      </body>
    </html>
  );
}
