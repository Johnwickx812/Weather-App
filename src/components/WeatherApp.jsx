import React, { useState } from 'react';
import '../css/index.css'; // Ensure this path is correct
import cloudImg from '../img/cloud.jpg';
import clearImg from '../img/clrsky.jpg';
import rainImg from '../img/rain.avif';
import defaultImg from '../img/imgsky.jpg';

const WeatherApp = () => {
  const [city, setCity] = useState('');
  const [data, setData] = useState(null);
  const [bgImage, setBgImage] = useState(defaultImg);

  const getWeather = async () => {
    try {
      const res = await fetch(
        `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=488ef7037bc90adcd024a01c66406a88&units=metric`
      );

      if (res.status === 404 || res.status === 400) {
        console.log('City not found');
        setData(null);
      } else {
        const weatherData = await res.json();
        setData(weatherData);

        const weatherCondition = weatherData.weather[0].main.toLowerCase();

        switch (weatherCondition) {
          case 'clouds':
            setBgImage(cloudImg);
            break;
          case 'clear':
            setBgImage(clearImg);
            break;
          case 'rain':
            setBgImage(rainImg);
            break;
          default:
            setBgImage(defaultImg);
            break;
        }
      }
    } catch (error) {
      console.log('Error occurred:', error);
    }
  };

  return (
    <div
      id="body"
      style={{
        backgroundImage: `url(${bgImage})`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        height: '100vh',
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        color: 'white',
        flexDirection: 'column',
      }}
    >
      <div id="main">
        <nav>
          <h1>weather</h1>
        </nav>
        <div id="main2">
          <div>
            <input
              id="text"
              type="text"
              placeholder="Enter your City Name"
              value={city}
              onChange={(e) => setCity(e.target.value)}
            />
          </div>
          <div>
            <button onClick={getWeather}>Check</button>
          </div>
        </div>
      </div>

      <div id="maindiv">
        {data && (
          <>
            <div id="subdiv1">
              <div className="name">{data.name}</div>
              <div className="main_temp">{data.main.temp} °C</div>
              <div className="descptn">{data.weather[0].description}</div>
              <div className="mainw" id="m1">
                <img
                  src={`http://openweathermap.org/img/w/${data.weather[0].icon}.png`}
                  alt="icon"
                />
              </div>
            </div>

            <hr />
            <div id="details">
              <div className="heading">WEATHER DETAILS</div>
              <br />
              <div id="columns">
                <div id="left_col">
                  <div>Feels like: {data.main.feels_like} °C</div>
                  <div>Wind: {data.wind.speed} m/s</div>
                  <div>Visibility: {data.visibility} meters</div>
                </div>
                <div id="right_col">
                  <div>Humidity: {data.main.humidity}%</div>
                  <div>Air Pressure: {data.main.pressure} hPa</div>
                </div>
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default WeatherApp;
