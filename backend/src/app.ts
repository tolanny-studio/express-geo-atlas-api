import express from "express";
import destinations from "./data/destinations.json" with { type: "json" };

const app = express();

const data = destinations;

app.get("/api/destination", (req, res) => {
  if (!data || data.length === 0)
    return res.status(404).send({ message: "Destinations not found" });
  res.status(200).send(data);
});

const port = process.env.PORT || 3000;
app.listen(3000, () => {
  console.log(`App running on port ${port}`);
});

console.log(destinations);
