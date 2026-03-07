// SearchForm.jsx
import { useState } from "react";

function SearchForm({ countries, setFilteredCountries, region }) {
  const [searchTerm, setSearchTerm] = useState("");

  const applyFilter = () => {
    const filtered = countries.filter((country) => {
      const matchesSearch = country.name.common
        .toLowerCase()
        .startsWith(searchTerm.toLowerCase());

      const matchesRegion = region
        ? country.region.toLowerCase() === region.toLowerCase()
        : true;

      return matchesSearch && matchesRegion;
    });
    setFilteredCountries(filtered);
  };

  const clearFilter = () => {
    setSearchTerm("");
    setFilteredCountries(
      region
        ? countries.filter(
            (country) =>
              country.region.toLowerCase() === region.toLowerCase()
          )
        : countries
    );
  };

  return (
    <div>
      <input
        type="text"
        placeholder="Search.."
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
      />
      <button onClick={applyFilter}>Search</button>
      <button onClick={clearFilter}>Clear</button>
    </div>
  );
}

export default SearchForm;