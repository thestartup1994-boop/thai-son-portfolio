/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { Navigation } from "./components/Navigation";
import { Footer } from "./components/Footer";
import { Home } from "./pages/Home";
import { BlogDetail } from "./pages/BlogDetail";
import { ScrollToHash } from "./components/ScrollToHash";

export default function App() {
  return (
    <Router>
      <ScrollToHash />
      <div className="min-h-screen flex flex-col selection:bg-[#d4af37] selection:text-black">
        <Navigation />
        <main className="flex-grow">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/blog/:id" element={<BlogDetail />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </Router>
  );
}


