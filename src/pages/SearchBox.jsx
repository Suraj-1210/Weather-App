import React, { useState } from "react";
import TextField from "@mui/material/TextField";
import Button from "@mui/material/Button";
import "./SearchBox.css";

export const SearchBox = ({ updateInfo }) => {
  const [city, setCity] = useState("");
  const [error, setError] = useState(false);

  const API_URL = "https://api.openweathermap.org/data/2.5/weather";
  const API_KEY = "6e2d66af46d76e9f12b314d807034b7a";

  const getWeatherInfo = async () => {
    try {
      let response = await fetch(
        `${API_URL}?q=${city}&appid=${API_KEY}&units=metric`
      );
      let responseJson = await response.json();
      console.log(responseJson);
      const result = {
        countryName: responseJson.name,
        temprature: responseJson.main.temp,
        tempratureMin: responseJson.main.temp_min,
        tempratureMax: responseJson.main.temp_max,
        humidity: responseJson.main.humidity,
        feelsLike: responseJson.main.feels_like,
        weather: responseJson.weather[0].description,
        latitude: responseJson.coord.lat,
        longitude: responseJson.coord.lon,
      };
      console.log(result);
      return result;
    } catch (error) {
      throw error;
    }
  };

  const handleChange = (event) => {
    setCity(event.target.value);
  };

  const handleSubmit = async (event) => {
    try {
      event.preventDefault();
      console.log(city);
      setCity("");
      let newInfo = await getWeatherInfo();
      updateInfo(newInfo);
    } catch (error) {
      setError(true);
    }
  };

  return (
    <div className="searchBox" onSubmit={handleSubmit}>
      <h3>Search for the weather report:</h3>
      <form action="">
        <TextField
          id="city"
          label="city name"
          value={city}
          required
          onChange={handleChange}
          variant="outlined"
        />{" "}
        <br /> <br />
        <Button variant="contained" type="submit">
          Send
        </Button>
        {error && (
          <p style={{ color: "red" }}>no such place exist for this city!</p>
        )}
      </form>
    </div>
  );
};
