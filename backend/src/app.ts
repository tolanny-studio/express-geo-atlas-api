import express from "express";
import destinations from "./data/destinations.json" with { type: "json" };
import type Destination from "./interfaces/destination.interface.js";
import filterURLParams from "./utils/filterURLParams.js";

const app = express();

const data = destinations as Destination[];

// get all destinations
app.get("/api/destination", (req, res) => {
  if (!data || data.length === 0)
    return res.status(404).send({ message: "Destinations not found" });
  res.status(200).send(data);
});

// get destination based on continent
app.get("/api/destination/continent/:continentName", (req, res) => {
  const continent = req.params.continentName;

  const continents = filterURLParams(data, continent, "continent");

  if (continents.length === 0)
    return res.status(404).send({ message: ` continent not found` });
  res.status(200).send(continents);
});

// get destination based on country
app.get("/api/destination/country/:countryName", (req, res) => {
  const country = req.params.countryName;

  const countries = filterURLParams(data, country, "country");

  if (countries.length === 0)
    return res.status(404).send({ message: ` country not found` });
  res.status(200).send(countries);
});

const port = process.env.PORT || 3000;
app.listen(3000, () => {
  console.log(`App running on port ${port}`);
});
