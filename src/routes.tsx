import { createBrowserRouter } from "react-router-dom";
import Layout from "./components/Layout";
import Home from "./pages/Home";
import AboutUs from "./pages/about/AboutUs";
import Values from "./pages/about/Values";
import Process from "./pages/about/Process";
import Founder from "./pages/about/Founder";
import Vision from "./pages/about/Vision";
import Products from "./pages/products/Products";
import WovenBags from "./pages/products/WovenBags";
import FlexiblePackaging from "./pages/products/FlexiblePackaging";
import AddOns from "./pages/products/AddOns";
import SecurityFeatures from "./pages/products/SecurityFeatures";
import ProductTemplate from "./components/ProductTemplate";
import Industries from "./pages/industries/Industries";
import IndustryTemplate from "./components/IndustryTemplate";
import Sustainability from "./pages/Sustainability";
import IAmRecyclable from "./pages/IAmRecyclable";
import Certifications from "./pages/Certifications";
import Careers from "./pages/Careers";
import Contact from "./pages/Contact";
import Faqs from "./pages/Faqs";
import LegalPage from "./pages/LegalPage";
import NotFound from "./pages/NotFound";
import { PATHS } from "./i18n/navigation";

export const router = createBrowserRouter([
  {
    element: <Layout />,
    children: [
      { path: PATHS.home, element: <Home /> },
      { path: PATHS.about, element: <AboutUs /> },
      { path: PATHS.aboutValues, element: <Values /> },
      { path: PATHS.aboutProcess, element: <Process /> },
      { path: PATHS.aboutFounder, element: <Founder /> },
      { path: PATHS.aboutVision, element: <Vision /> },
      { path: PATHS.products, element: <Products /> },
      { path: PATHS.woven, element: <WovenBags /> },
      { path: PATHS.flexible, element: <FlexiblePackaging /> },
      { path: PATHS.addOns, element: <AddOns /> },
      { path: PATHS.security, element: <SecurityFeatures /> },
      { path: "/products/:slug", element: <ProductTemplate /> },
      { path: PATHS.industries, element: <Industries /> },
      { path: "/industry-solutions/:slug", element: <IndustryTemplate /> },
      { path: PATHS.sustainability, element: <Sustainability /> },
      { path: PATHS.recyclable, element: <IAmRecyclable /> },
      { path: PATHS.certifications, element: <Certifications /> },
      { path: PATHS.careers, element: <Careers /> },
      { path: PATHS.contact, element: <Contact /> },
      { path: PATHS.faqs, element: <Faqs /> },
      { path: PATHS.privacy, element: <LegalPage kind="privacy" path={PATHS.privacy} /> },
      { path: PATHS.terms, element: <LegalPage kind="terms" path={PATHS.terms} /> },
      { path: "*", element: <NotFound /> },
    ],
  },
]);
