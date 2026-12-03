import WeatherComponent from "@/components/WeatherComponent";


export default function Home() {
  return (
      <main>
          <header className="App-Header">
              <h1 className="text-2xl font-bold text-center">Weather Forecast App</h1>
          </header>
            <WeatherComponent />
        </main>
  );
}
