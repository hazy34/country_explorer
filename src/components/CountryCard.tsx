import { useEffect, useState } from "react";

type Props = {
  country: string;
};

export default function CountryCard({ country }: Props) {
  const [data, setData] = useState<any>(null);
  const [error, setError] = useState("");

  useEffect(() => {
    fetch(`https://restcountries.com/v3.1/name/${country}`)
      .then((res) => res.json())
      .then((data) => {
        if (data.status === 404) {
          setError("Country not found");
          setData(null);
        } else {
          setData(data[0]);
          setError("");
        }
      })
      .catch(() => setError("Error fetching data"));
  }, [country]);

  if (error) return <p className="error">{error}</p>;
  if (!data) return null;

  return (
    <div className="country-card">
      

      <h1>{data.name.common}</h1>
      <h3>{data.name.official}</h3>

      <div className="grid">
        <p><strong>Capital:</strong> {data.capital?.[0]}</p>
        <p><strong>Region:</strong> {data.region}</p>
        <p><strong>Subregion:</strong> {data.subregion}</p>
        <p><strong>Population:</strong> {data.population.toLocaleString()}</p>

        <p>
          <strong>Languages:</strong>{" "}
          {Object.values(data.languages || {}).join(", ")}
        </p>

        <p>
          <strong>Currency:</strong>{" "}
          {Object.values(data.currencies || {})
            .map((c: any) => c.name)
            .join(", ")}
        </p>
      </div>

      <a href={data.maps.googleMaps} target="_blank">
        🌍 View on Google Maps
      </a>
    </div>
  );
}