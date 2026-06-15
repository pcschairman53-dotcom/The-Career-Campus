import { useState } from "react";
import { PageId } from "./types";
import Header from "./components/Header";
import Footer from "./components/Footer";
import WhatsAppWidget from "./components/WhatsAppWidget";

// Views
import HomeView from "./components/HomeView";
import AboutView from "./components/AboutView";
import CoursesView from "./components/CoursesView";
import ResultsView from "./components/ResultsView";
import AdmissionView from "./components/AdmissionView";
import ContactView from "./components/ContactView";
import AdminView from "./components/AdminView";

export default function App() {
  const [currentPage, setCurrentPage] = useState<PageId>("home");
  const [selectedCourseName, setSelectedCourseName] = useState<string>("");

  // Simple scroll-to-top helper on route change
  const handlePageChange = (page: PageId) => {
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const renderCurrentView = () => {
    switch (currentPage) {
      case "home":
        return <HomeView setCurrentPage={handlePageChange} />;
      case "about":
        return <AboutView />;
      case "courses":
        return (
          <CoursesView 
            setCurrentPage={handlePageChange} 
            setSelectedCourseName={setSelectedCourseName} 
          />
        );
      case "results":
        return <ResultsView />;
      case "admission":
        return (
          <AdmissionView 
            selectedCourseName={selectedCourseName} 
            setSelectedCourseName={setSelectedCourseName} 
          />
        );
      case "contact":
        return <ContactView />;
      case "admin":
        return <AdminView />;
      default:
        return <HomeView setCurrentPage={handlePageChange} />;
    }
  };

  return (
    <div id="full-app-root" className="min-h-screen flex flex-col bg-brand-blue-dark text-white font-sans antialiased">
      {/* Dynamic admissions banner, status, brand logo and navigation */}
      <Header currentPage={currentPage} setCurrentPage={handlePageChange} />

      {/* Main viewport segment */}
      <main className="flex-grow">
        {renderCurrentView()}
      </main>

      {/* Footer system with headquarters info, directories, times */}
      <Footer setCurrentPage={handlePageChange} />

      {/* WhatsApp click-to-chat active helper */}
      <WhatsAppWidget />
    </div>
  );
}
