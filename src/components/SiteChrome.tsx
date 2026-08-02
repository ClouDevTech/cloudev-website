import { Footer } from "./Footer";
import { Header } from "./Header";

export function SiteChrome({ children }: { children: React.ReactNode }) {
  return (
    <div className="site-frame">
      <Header />
      <div className="shell site-main">{children}</div>
      <Footer />
    </div>
  );
}
