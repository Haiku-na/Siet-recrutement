import React from "react";
import { Routes, Route } from 'react-router-dom';
import ConnexionPage from "./pages/connexionpage";
import Page1 from "./pages/premierepage";
import "./App.css"
import "./pages/Bonjour.css"

function App() {
  return (
    <div className="h-screen">
      <main className="p-6">
        <Routes>
          <Route path="/" element={<Page1 />} />
          <Route path="/connexion" element={<ConnexionPage />} />
        </Routes>
      </main>
    </div>
  );
}

export default App;

