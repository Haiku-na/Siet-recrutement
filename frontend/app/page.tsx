import React from "react";
import Actualites from "./components/actualites";

export default function Home() {
  return (
    <div className="relative min-h-screen bg-[url('/backgroundmed.gif')] bg-cover bg-no-repeat bg-fixed">
      <Actualites />
    </div>
  );
}

