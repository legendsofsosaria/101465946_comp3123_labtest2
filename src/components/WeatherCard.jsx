"use client"
import React from "react";

export default function WeatherCard({ weather }) {
    const rawSunrise = weather.sys.sunrise
    const rawSunset = weather.sys.sunset
    const sunrise = new Date(rawSunrise * 1000).toLocaleString();
    const sunset = new Date(rawSunset * 1000).toLocaleString();

    return (
        <div className="relative mx-auto my-6 flex w-full max-w-96 flex-col rounded-lg border border-slate-200 dark:bg-blue-950 bg-blue-50 p-6">
            <h1 className="text-2xl font-bold">Weather Details for {weather.name}</h1> <br/>
            <h6 className="mb-2 text-xl font-semibold">
                Temperature: {weather.main.temp} °C<br/>
                Feels Like: {weather.main.feels_like} °C<br/>
                Humidity: {weather.main.humidity}%<br/>
                Wind Speed: {weather.wind.speed} m/s<br/>
                Sunrise: {sunrise}<br/>
                Sunset: {sunset}<br/>
                {weather?.weather?.[0] && (
                    <img
                        className="mx-auto w-28"
                        src={`https://openweathermap.org/img/wn/${weather.weather[0].icon}@2x.png`}
                        alt={weather.weather[0].description}
                    />
                )}
            </h6>
        </div>
    )
}