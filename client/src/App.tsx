
import { useEffect, useState } from "react";
import type Destination from "./interfaces/destination.interface";
import "./App.css";

function App() {
  const [destination, setDestination] = useState<Destination[]>([]);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async (endpoint:string) => {
      try {
        const response = await fetch(`/api/${endpoint}`);

        if (!response.ok) {
          throw new Error("Destination data unavailable");
        }

        const data: Destination[] = await response.json();
        setDestination(data);
      } catch (error) {
        setError(
          error instanceof Error ? error.message : "Something went wrong"
        );
      } finally {
        setLoading(false);
      }
    };

    fetchData("destination/continent/africa");
  }, []);

  if (loading) return <p>Loading destinations...</p>;

  if (error) return <p>{error}</p>;

  return (
    <>
      <h1>Geo Atlas</h1>

      {destination.map((item) => (
        <div key={item.uuid}>
          <h3>{item.continent}</h3>
          <p>{item.country}</p>
          <hr />
        </div>
      ))}
    </>
  );
}

export default App;
