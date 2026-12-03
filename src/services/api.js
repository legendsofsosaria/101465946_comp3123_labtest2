import axios from "axios";

// I couldn't get it to work w/ the API key in .env, I kept getting 401 so I put it in here
// TODO: Figure out how to fix that
const API_KEY = 'a28ba5a3f41ee4f5c57becc4e9c2e66a';
const WEATHER_URL = `http://api.openweathermap.org/data/2.5/weather`;

// Display Toronto by default, otherwise display what the user searched
export const fetchForecast = async (city = "Toronto") =>
{
    const response = await axios.get(WEATHER_URL, {
        params: {
            q: city,
            appid: API_KEY,
            units: "metric"
        }
    });

    return response.data;
};