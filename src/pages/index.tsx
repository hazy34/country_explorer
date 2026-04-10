import { useState } from "react";
import Navbar from "../components/Navbar";
import SearchBar from "../components/SearchBar";
import CountryCard from "../components/CountryCard";
import Footer from "../components/Footer";

export default function Home() {
  const [country, setCountry] = useState("");

  return (
    <div className="page">
      <Navbar />

      <main className="main">
        <h1>Explore Countries Around the World</h1>
        <SearchBar setCountry={setCountry} />
        {country && <CountryCard country={country} />}
      </main>

      <Footer />
    </div>
  );
}