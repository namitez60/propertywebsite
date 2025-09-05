import React, { useState } from "react";
import Header from "./components/Header";
import Footer from "./components/Footer";
import HomePage from "./pages/HomePage";
import LoginPage from "./pages/LoginPage";
import BrowseAuctionsPage from "./pages/BrowseAuctionsPage";
import ContactPage from "./pages/ContactPage";
import AboutUsPage from "./pages/AboutUsPage";
import DashboardPage from "./pages/DashboardPage";

export default function App() {
  const [page, setPage] = useState("home");

  const navigate = (newPage) => {
    setPage(newPage);
    window.scrollTo(0, 0);
  };

  const renderPage = () => {
    switch (page) {
      case "home":
        return <HomePage navigate={navigate} />;
      case "login":
        return <LoginPage navigate={navigate} />;
      case "browse-auctions":
        return <BrowseAuctionsPage />;
      case "about-us":
        return <AboutUsPage />;
      case "contact":
        return <ContactPage />;
      case "dashboard":
        return <DashboardPage />;
      default:
        return <HomePage />;
    }
  };

  return (
    <div className="bg-gray-50 font-sans text-gray-800">
      <Header navigate={navigate} />
      <main>{renderPage()}</main>
      {/* Pass navigate to Footer so links work */}
      <Footer navigate={navigate} />
    </div>
  );
}
