import "./App.css";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import HomePage from "./pages/HomePage";
import PhonesPage from "./pages/PhonesPage";
import LaptopsPage from "./pages/LaptopsPage";
import LaptopCleaningPage from "./pages/LaptopCleaningPage";
import ConsoleCleaningPage from "./pages/ConsoleCleaningPage";
import AdminPage from "./pages/AdminPage";
import ContactsPage from "./pages/ContactsPage";
import LaptopScreenRepairPage from "./pages/services/LaptopScreenRepairPage";
import PhoneScreenRepairPage from "./pages/services/PhoneScreenRepairPage";
import PhoneBatteryRepairPage from "./pages/services/PhoneBatteryRepairPage";
import LaptopHDDRepairPage from "./pages/services/LaptopHDDRepairPage";
import ScrollToTop from "./components/ScrollToTop";
import AnalyticsTracker from "./components/AnalyticsTracker";
import { Toaster } from "./components/ui/sonner";
import { ThemeProvider } from "./context/ThemeContext";

function App() {
  return (
    <ThemeProvider>
      <div className="App">
        <BrowserRouter>
          <ScrollToTop />
          <AnalyticsTracker />
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/phones" element={<PhonesPage />} />
            <Route path="/phones/screen-repair" element={<PhoneScreenRepairPage />} />
            <Route path="/phones/battery-repair" element={<PhoneBatteryRepairPage />} />
            <Route path="/laptops" element={<LaptopsPage />} />
            <Route path="/laptops/screen-repair" element={<LaptopScreenRepairPage />} />
            <Route path="/laptops/hdd-repair" element={<LaptopHDDRepairPage />} />
            <Route path="/laptop-cleaning" element={<LaptopCleaningPage />} />
            <Route path="/console-cleaning" element={<ConsoleCleaningPage />} />
            <Route path="/contacts" element={<ContactsPage />} />
            <Route path="/admin" element={<AdminPage />} />
          </Routes>
        </BrowserRouter>
        <Toaster position="top-right" richColors />
      </div>
    </ThemeProvider>
  );
}

export default App;