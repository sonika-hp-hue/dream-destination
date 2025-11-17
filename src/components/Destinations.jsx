import React from "react";

export default function Destinations() {
  const places = [
    {
      name: "Paris, France",
      region: "Europe",
      attraction: "Eiffel Tower",
      why: "I want to see the iconic Eiffel Tower and experience the romantic city atmosphere."
    },
    {
      name: "Kyoto, Japan",
      region: "Asia",
      attraction: "Fushimi Inari Shrine",
      why: "I love Japanese temples, culture, and traditional food."
    },
    {
      name: "Iceland",
      region: "Europe",
      attraction: "Northern Lights",
      why: "I want to witness the magical auroras and explore nature."
    },
    {
      name: "Machu Picchu, Peru",
      region: "South America",
      attraction: "Inca Ruins",
      why: "I want to explore the ancient ruins and enjoy the mountain scenery."
    }
  ];

  return (
    <section>
      <h2>Dream Destinations</h2>
      {places.map((place, index) => (
        <article key={index}>
          <h3>{place.name} — {place.region}</h3>
          <p><strong>Main Attraction:</strong> {place.attraction}</p>
          <p>{place.why}</p>
        </article>
      ))}
    </section>
  );
}
