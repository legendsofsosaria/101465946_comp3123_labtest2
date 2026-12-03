"use client"
import React, {useState, useEffect} from 'react';
import {fetchForecast} from "@/services/api.js"
import WeatherCard from "./WeatherCard"

const WeatherForecastApp = () =>
{
    const [location, setLocation] = useState("");
    const [data, setData] = useState();
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() =>
    {
        const getWeather = async () =>
        {
            try
            {
                setLoading(true);
                setError("");

                const data = await fetchForecast();

                setData(data);
            }
            catch (error)
            {
                setError("Unable to fetch weather. Please try again.");
            }
            finally
            {
                setLoading(false);
            }
        };

        getWeather();
    }, []);

    const searchByLocation = async (e) =>
    {
        e.preventDefault();

        // Trim whitespace
        const locationName = location.trim();
        if (!locationName) return;

        try
        {
            setLoading(true);
            setError("");

            const weather = await fetchForecast(locationName);
            setData(weather);
        }
        catch (error)
        {
            console.error(`Unable to find weather for ${locationName}. Please try again.`, error);
        }
        finally
        {
            setLoading(false);
        }
    };

    return (
        <main className="mx-auto flex w-full max-w-md flex-col gap-4 px-4 py-6">
            <form className="location-search" onSubmit={searchByLocation}>
                <div className="w-full max-w-sm min-w-[200px]">
                    <label htmlFor="location">Location</label>
                    <input
                        className="w-full bg-indigo-50 placeholder:text-slate-400 dark:text-slate-700 light:text-black text-sm border border-slate-200 rounded-md pl-3 pr-28 py-2 transition duration-300 ease focus:outline-none focus:border-slate-400 hover:border-slate-300 shadow-sm focus:shadow"
                        type="text"
                        name="location"
                        id="location"
                        placeholder="Enter city, country"
                        value={location}
                        onChange={(e) => setLocation(e.target.value)}
                    />
                    <button
                        className="rounded-md bg-slate-800 py-2 px-4 border border-slate-200 text-center text-sm text-white transition-all shadow-md hover:shadow-lg focus:bg-slate-700 focus:shadow-none active:bg-slate-700 hover:bg-slate-700 active:shadow-none disabled:pointer-events-none disabled:opacity-50 disabled:shadow-none"
                        id="search" type="submit" disabled={loading}>
                        Search
                    </button>
                </div>
            </form>
            {!loading && !error && data && <WeatherCard weather={data} />}
        </main>
    );
};

export default WeatherForecastApp;