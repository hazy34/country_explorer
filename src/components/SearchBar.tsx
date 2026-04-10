import { useState } from "react";

type Props = {
  setCountry: (value: string) => void;
};

export default function SearchBar({ setCountry }: Props) {
  const [input, setInput] = useState("");

  const handleSearch = () => {
    if (!input.trim()) return;
    setCountry(input);
  };

  return (
    <div className="search-container">
      <input
        type="text"
        placeholder="Search for a country..."
        value={input}
        onChange={(e) => setInput(e.target.value)}
      />
      <button onClick={handleSearch}>Search</button>
    </div>
  );
}