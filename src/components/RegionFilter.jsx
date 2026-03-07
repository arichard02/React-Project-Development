// RegionFilter.jsx
function RegionFilter({ countries, setFilteredCountries, searchTerm }) {
  const handleChange = (e) => {
    const region = e.target.value;

    const filtered = countries.filter((country) => {
      const matchesRegion = region
        ? country.region.toLowerCase() === region.toLowerCase()
        : true;
      const matchesSearch = searchTerm
        ? country.name.common.toLowerCase().startsWith(searchTerm.toLowerCase())
        : true;
      return matchesRegion && matchesSearch;
    });

    setFilteredCountries(filtered);
  };

  return (
    <select onChange={handleChange}>
      <option value="">Filter By Region</option>
      <option value="africa">Africa</option>
      <option value="americas">Americas</option>
      <option value="antarctic">Antarctic</option>
      <option value="asia">Asia</option>
      <option value="europe">Europe</option>
      <option value="oceania">Oceania</option>
    </select>
  );
}

export default RegionFilter;