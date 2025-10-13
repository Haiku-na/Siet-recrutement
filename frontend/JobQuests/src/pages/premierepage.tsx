import React from "react";
import "./Bonjour.css"
import { Link } from 'react-router-dom';
import Searchbar from "./searchbar";
import Navbar from "./navbar";
function Page1() {
  return (
    <div>
      <Navbar />
      <Searchbar />
    </div>
  );
}

export default Page1;
