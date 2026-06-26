import { HashRouter, Routes, Route } from "react-router-dom";
import LandingPage from "./component/LandingPage";

// هنا قمنا بتعديل الاستدعاءات لتطابق أسماء الملفات الصغيرة الموجودة في جهازك
import About from "./component/about"; 
import Services from "./component/servies"; // إذا قمت بتعديل اسمه لـ services، قم بتغيير الكلمة هنا أيضاً
import Contact from "./component/contact";

import "./index.css";

function App() {
  return (
    // نستخدم HashRouter لكي يعمل الموقع بدون مشاكل عند رفعه على GitHub Pages
    <HashRouter>
      <main className="min-h-screen">
        <Routes>
          <Route path="/" element={<LandingPage />} />
          <Route path="/about" element={<About />} />
          <Route path="/services" element={<Services />} />
          <Route path="/contact" element={<Contact />} />
        </Routes>
      </main>
    </HashRouter>
  );
}

export default App;