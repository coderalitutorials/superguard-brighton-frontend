// import { Routes, Route } from "react-router-dom";
// import Navbar from "./components/Navbar";
// import Footer from "./components/Footer";
// import Home from "./pages/Home";
// import About from "./pages/About";
// import Services from "./pages/Services";
// import Contact from "./pages/Contact";
// import ScrollToTop from "./components/ScrollToTop";


// function App() {
//   return (
//     <>
//     <ScrollToTop/>
//       <Navbar />
//       <Routes>
//         <Route path="/" element={<Home />} />
//         <Route path="/about-us/" element={<About />} />
//         <Route path="/services/" element={<Services />} />
//         <Route path="/contact-us/" element={<Contact />} />
//       </Routes>
  
//       <Footer />
//     </>
//   );
// }

// export default App;



















import React from "react";
import { Link, Route, Routes } from "react-router-dom";

import Navbar from "./components/Navbar.jsx";
import Footer from "./components/Footer.jsx";
import ScrollToTop from "./components/ScrollToTop";

import Home from "./pages/Home.jsx";
import About from "./pages/About.jsx";
import Services from "./pages/Services.jsx";
import Contact from "./pages/Contact.jsx";
import Residential from "./pages/Residential.jsx";
import Commercial from "./pages/Commercial.jsx";
import ServiceDetail from "./pages/ServiceDetail.jsx";

import { serviceSections } from "./data/services.js";
import FAQs from "./pages/FAQs.jsx";
import Blog, { BlogDetail } from "./pages/Blog.jsx";
import Portfolio from "./pages/Portfolio.jsx";
import OurLocations from "./pages/OurLocations.jsx";
import LocationDetail from "./pages/LocationDetail.jsx";

function PageNotFound() {
  return (
    <main className="bg-[#221530] px-6 py-24 text-center text-white">
      <h1 className="text-4xl font-bold">Page not found</h1>
      <p className="mx-auto mt-4 max-w-md text-white/80">
        Explore Superguard’s pest control services for homes and businesses
        across London.
      </p>
      <Link
        to="/services/"
        className="mt-7 inline-flex rounded-lg bg-[#6055A6] px-5 py-3 font-semibold hover:bg-[#371B4F]"
      >
        Browse pest control services
      </Link>
    </main>
  );
}

export default function App() {
  const residentialPath = serviceSections.residential.path;
  const commercialPath = serviceSections.commercial.path;

  return (
    <>
      <ScrollToTop />
      <Navbar />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about-us/" element={<About />} />
        <Route path="/services/" element={<Services />} />
        <Route path="/contact-us/" element={<Contact />} />

        <Route path={residentialPath} element={<Residential />} />
        <Route
          path={`${residentialPath}:slug/`}
          element={<ServiceDetail section="residential" />}
        />

        <Route path={commercialPath} element={<Commercial />} />
        <Route
          path={`${commercialPath}:slug/`}
          element={<ServiceDetail section="commercial" />}
        />
<Route path="/faqs/" element={<FAQs />} />
<Route path="/blog/" element={<Blog />} />
<Route path="/blog/:slug/" element={<BlogDetail />} />
<Route path="/portfolio/" element={<Portfolio />} />
<Route path="/our-locations/" element={<OurLocations />} />
<Route path="/our-locations/:slug/" element={<LocationDetail />} />
<Route
  path="/our-locations/neighbourhoods/:areaSlug/"
  element={<LocationDetail />}
/>
        <Route path="*" element={<PageNotFound />} />
      </Routes>

      <Footer />
    </>
  );
}