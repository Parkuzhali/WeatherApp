import { useEffect, useState } from "react";
import PropTypes from "prop-types";
import "./App.css";
/* Images*/
import searchIcon from "./assets/searchimage.png";
import clearIcon from "./assets/weatherclearimage.png";
import cloudIcon from "./assets/cloudimage.png";
import drizzleIcon from "./assets/drizzleimage.png";
import rainIcon from "./assets/rainimage.png";
import windIcon from "./assets/windimage.png";
import snowIcon from "./assets/snowimage.png";
import humidityIcon from "./assets/humidityimage.png";

const WeatherDetails = ({
  icon,
  temp,
  city,
  country,
  lat,
  long,
  humidity,
  wind,
}) => {
  return (
    <>
      <div className="image">
        <img src={icon} alt="image" />
      </div>
      <div className="temp">{temp}°C</div>
      <div className="location">{city}</div>
      <div className="country">{country}</div>
      <div className="cord">
        <div>
          <span className="lat">lattitude</span>
          <span> {lat}</span>
        </div>
        <div className="long">
          <span className="long">longitude</span>
          <span> {long}</span>
        </div>
      </div>
      <div className="datacontainer">
        <div className="element">
          <img src={humidityIcon} alt="humidity" />
          <div className="data">
            <div className="humidity-percent">{humidity} %</div>
            <div className="text">Humidity</div>
          </div>
        </div>
        <div className="element">
          <img src={windIcon} alt="wind" />
          <div className="data">
            <div className="wind-percent">{wind} km/hr</div>
            <div className="text">wind</div>
          </div>
        </div>
      </div>
    </>
  );
};
WeatherDetails.propTypes = {
  icon: PropTypes.string.isRequired,
  temp: PropTypes.number.isRequired,
  city: PropTypes.string.isRequired,
  country: PropTypes.string.isRequired,
  lat: PropTypes.number.isRequired,
  long: PropTypes.number.isRequired,
  humidity: PropTypes.number.isRequired,
  wind: PropTypes.number.isRequired,
};

function App() {
  let api_key = "6c24f0c3a7411302063b6fe983d49f06";
  const [text, setText] = useState("salem");
  const [icon, setIcon] = useState(clearIcon);
  const [temp, setTemp] = useState(0);
  const [city, setCity] = useState("chennai");
  const [country, setCountry] = useState("India");
  const [lattitude, setLat] = useState(0);
  const [longitude, setLong] = useState(0);
  const [humidity, setHumidity] = useState(75);
  const [wind, setWind] = useState(10);
  const [cityNotFound, setCityNotFound] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const weatherIconMap = {
    "01d": clearIcon,
    "01n": clearIcon,
    "02d": cloudIcon,
    "02n": cloudIcon,
    "03d": drizzleIcon,
    "03n": drizzleIcon,
    "084d": drizzleIcon,
    "084n": drizzleIcon,
    "89d": rainIcon,
    "89n": rainIcon,
    "10d": rainIcon,
    "10n": rainIcon,
    "13d": snowIcon,
    "13n":snowIcon,
  };

  const search = async () => {
    setLoading(true);
    let url = `https://api.openweathermap.org/data/2.5/weather?q=${text}&appid=${api_key}&units=Metric`;

    try {
      let res = await fetch(url);
      let data = await res.json();
      console.log(data);
      if (data.cod === "404") {
        console.log("City Not Found");
        setCityNotFound(true);
        setLoading(false);
        return;
      }
      setHumidity(data.main.humidity);
      setWind(data.wind.speed);
      setTemp(Math.floor(data.main.temp));
      setCity(data.name);
      setCountry(data.sys.country);
      setLat(data.coord.lat);
      setLong(data.coord.lon);
      const weatherIconCode = data.weather[0].icon;
      setIcon(weatherIconMap[weatherIconCode] || clearIcon);
      setCityNotFound(false);
    } catch (error) {
      console.log("Error:", error.message);
      setError("An error occured while fetching the data");
    } finally {
      setLoading(false);
     
    }
  };
  const handlecity = (e) => {
    setText(e.target.value);
  };
  const handleKeyDown = (e) => {
    if (e.key === "Enter") {
      search();
    }
  };
  useEffect(function () {
    search();
  }, []);
  return (
    <>
      <div className="container">
        <div className="input-container">
          <input
            type="text"
            className="city-input"
            placeholder="search-city"
            onChange={handlecity}
            value={text}
            onKeyDown={handleKeyDown}
          />
          <div
            className="search-icon"
            onClick={() => {
              search();
            }}
          >
            <img src={searchIcon} alt="search" />
          </div>
        </div>
        {loading && <div className="loading-message">Loading....</div>}
        {error && <div className="error-message">{error}</div>}
        {cityNotFound && <div className="city-not-found">city Not Found</div>}
        {!loading && !cityNotFound &&
          <WeatherDetails
            icon={icon}
            temp={temp}
            city={city}
            country={country}
            lat={lattitude}
            long={longitude}
            humidity={humidity}
            wind={wind}
          />
        }
      </div>
    </>
  );
}

export default App;
