import { useEffect } from "react";
import { Outlet, useLocation } from "react-router-dom";
import { LeadPopupProvider } from "./LeadPopup";
import Header from "./Header";
import Footer from "./Footer";
import BackToTop from "./BackToTop";

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

export default function Layout() {
  return (
    <LeadPopupProvider>
      <ScrollToTop />
      <Header />
      <main className="pt-[5.5rem]">
        <Outlet />
      </main>
      <Footer />
      <BackToTop />
    </LeadPopupProvider>
  );
}
