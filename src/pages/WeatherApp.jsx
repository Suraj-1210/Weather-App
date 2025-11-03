import React, { useState } from "react";
import { SearchBox } from "./SearchBox";
import { InfoBox } from "./InfoBox";

export const WeatherApp = () => {
  const [weatherInfo, setWeatherInfo] = useState({
    countryName: "Kolkata",
    feelsLike: 29.89,
    humidity: 86,
    latitude: 22.5697,
    longitude: 88.3697,
    temprature: 26.83,
    tempratureMax: 26.83,
    tempratureMin: 26.83,
    weatherType: "broken clouds",
  });

  let updateWeatherInfo = (newInfo) => {
    setWeatherInfo(newInfo);
  };

  return (
    <div style={{ textAlign: "center" }}>
      <h2>WeatherApp by delta</h2>
      <SearchBox updateInfo={updateWeatherInfo} />
      <InfoBox info={weatherInfo} />
    </div>
  );
};
