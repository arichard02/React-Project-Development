
function Card({ name, population, flagUrl, region, capital }) {
  return (
    <div className="card">
      <img src={flagUrl} alt={`${name} flag`} />
      <h3>{name}</h3>
      <p>
        <strong>Population: </strong>
        {population}
      </p>
      <p>
        <strong>Region: </strong>
        {region}
      </p>
      <p>
        <strong>Capital: </strong>
        {capital}
      </p>
    </div>
  );
}

export default Card;