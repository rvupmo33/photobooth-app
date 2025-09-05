import "./App.css";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import WelcomePage from "./pages/WelcomePage";
import FeaturesPage from "./pages/FeaturesPage";
import ContactPage from "./pages/ContactPage";
import LayoutPage from "./pages/LayoutPage";
import CameraPage from "./pages/CameraPage";
import EditPage from "./pages/EditPage";

function App() {
  return (
    <>
      <Router>
        <Routes>
          <Route path="/" element={<WelcomePage />} />
          <Route path="/layout" element={<LayoutPage />} />
          <Route path="/camera" element={<CameraPage />} />
          <Route path="/results" element={<EditPage />} />
          <Route path="/features" element={<FeaturesPage />} />
          <Route path="/contact" element={<ContactPage />} />

          {/* <Route path="/" element={<Camera />} /> */}
        </Routes>
      </Router>
    </>
  );
}

export default App;
