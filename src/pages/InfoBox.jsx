import React from "react";
import "./SearchBox.css";
import Card from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";
import CardMedia from "@mui/material/CardMedia";
import Typography from "@mui/material/Typography";
import AcUnitIcon from "@mui/icons-material/AcUnit";
import SunnyIcon from "@mui/icons-material/Sunny";
import ThunderstormIcon from "@mui/icons-material/Thunderstorm";

export const InfoBox = ({ info }) => {
  const HOT_IMG_URL =
    "https://images.unsplash.com/photo-1504370805625-d32c54b16100?q=80&w=1332&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D";
  const COLD_IMG_URL =
    "https://plus.unsplash.com/premium_photo-1670604649107-a0171e5f1bd0?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D";
  const RAINY_IMG_URL =
    "https://images.unsplash.com/photo-1433863448220-78aaa064ff47?q=80&w=1331&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D";

  return (
    <div className="InfoBox">
      <h3>Weather Info</h3>
      <div className="cardContainer">
        <Card sx={{ maxWidth: 345 }}>
          <CardMedia
            sx={{ height: 140 }}
            image={
              info.humidity > 80
                ? RAINY_IMG_URL
                : info.temprature > 18
                ? HOT_IMG_URL
                : COLD_IMG_URL
            }
            title="green iguana"
          />
          <CardContent>
            <Typography gutterBottom variant="h5" component="div">
              {info.countryName}{" "}
              {info.humidity > 80 ? (
                <ThunderstormIcon />
              ) : info.temprature > 18 ? (
                <SunnyIcon />
              ) : (
                <AcUnitIcon />
              )}
            </Typography>
            <Typography
              variant="body2"
              sx={{ color: "text.secondary" }}
              component={"span"}
            >
              <div>Temperature - {info.temprature}&deg;C</div>
              <div>humidity - {info.humidity}</div>
              <div>latitude - {info.latitude}&deg;N</div>
              <div>longitude - {info.longitude}&deg;E</div>
              <div>tempratureMax - {info.tempratureMax}&deg;C</div>
              <div>tempratureMin - {info.tempratureMin}&deg;C</div>
              <div>
                the weather can be described as{" "}
                <i>
                  <b>{info.weatherType}</b>
                </i>{" "}
                and feels like {info.feelsLike}
              </div>
            </Typography>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};
