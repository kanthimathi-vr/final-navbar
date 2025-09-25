import React, { useState } from "react";
import Navbar from "./components/Navbar";
import PageContent from "./components/PageContent";
import Footer from "./components/Footer";

export default function App() {
  const [activeLink, setActiveLink] = useState("home");

  return (
    <div className="flex flex-col min-h-screen">
      <Navbar activeLink={activeLink} setActiveLink={setActiveLink} />
      <main className="flex-grow">
        <PageContent activeLink={activeLink} />
      </main>
      <Footer />
    </div>
  );
}
