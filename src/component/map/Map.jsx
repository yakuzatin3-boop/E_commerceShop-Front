import React, { useEffect, useRef, useState } from "react";
import L from "leaflet";
import "leaflet/dist/leaflet.css";
import "leaflet-routing-machine";
import "leaflet-routing-machine/dist/leaflet-routing-machine.css";

// Fix icons
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl:
    "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png",
  iconUrl:
    "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png",
  shadowUrl:
    "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png",
});

export default function Map() {
  const mapRef = useRef(null);
  const mapContainerRef = useRef(null);
  const routingRef = useRef(null);
  const userMarkerRef = useRef(null);
  const destMarkerRef = useRef(null);

  const [currentLocation, setCurrentLocation] = useState(null);
  const [searchText, setSearchText] = useState("");

  const [distance, setDistance] = useState("");
  const [eta, setEta] = useState("");

  // INIT MAP
  useEffect(() => {
    if (!mapContainerRef.current || mapRef.current) return;

    const map = L.map(mapContainerRef.current).setView([11.5564, 104.9282], 13);
    mapRef.current = map;

    L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
      attribution: "&copy; OpenStreetMap",
    }).addTo(map);

    return () => {
      map.remove();
      mapRef.current = null;
    };
  }, []);

  // GPS tracking
  useEffect(() => {
    if (!navigator.geolocation) return;

    const watchId = navigator.geolocation.watchPosition((pos) => {
      setCurrentLocation([pos.coords.latitude, pos.coords.longitude]);
    });

    return () => navigator.geolocation.clearWatch(watchId);
  }, []);

  // update user marker
  useEffect(() => {
    if (!currentLocation || !mapRef.current) return;

    const map = mapRef.current;

    if (!userMarkerRef.current) {
      userMarkerRef.current = L.marker(currentLocation)
        .addTo(map)
        .bindPopup("You are here");
    } else {
      userMarkerRef.current.setLatLng(currentLocation);
    }

    map.flyTo(currentLocation, 15);
  }, [currentLocation]);

  // ROUTE FUNCTION
  const drawRoute = (destination) => {
    if (!mapRef.current || !currentLocation) return;

    const map = mapRef.current;

    // remove old route
    if (routingRef.current) {
      map.removeControl(routingRef.current);
    }

    // remove old destination marker
    if (destMarkerRef.current) {
      map.removeLayer(destMarkerRef.current);
    }

    // add destination marker
    destMarkerRef.current = L.marker(destination)
      .addTo(map)
      .bindPopup("Destination");

    routingRef.current = L.Routing.control({
      waypoints: [
        L.latLng(currentLocation),
        L.latLng(destination),
      ],
      addWaypoints: false,
      draggableWaypoints: false,
      routeWhileDragging: false,
      show: false,
      lineOptions: {
        styles: [{ color: "#2563eb", weight: 5 }],
      },
    })
      .on("routesfound", (e) => {
        const route = e.routes[0];

        const km = (route.summary.totalDistance / 1000).toFixed(2);
        const mins = Math.round(route.summary.totalTime / 60);

        setDistance(`${km} km`);
        setEta(`${mins} min`);
      })
      .addTo(map);

    map.fitBounds([
      currentLocation,
      destination,
    ]);
  };

  // SEARCH LOCATION
  const handleSearch = async () => {
    if (!searchText) return;

    const res = await fetch(
      `https://nominatim.openstreetmap.org/search?format=json&q=${searchText}`
    );
    const data = await res.json();

    if (!data.length) {
      alert("Location not found");
      return;
    }

    const dest = [
      parseFloat(data[0].lat),
      parseFloat(data[0].lon),
    ];

    drawRoute(dest);
  };

  // CLICK MAP → SET DESTINATION
  useEffect(() => {
    if (!mapRef.current) return;

    const map = mapRef.current;

    const onClick = (e) => {
      const dest = [e.latlng.lat, e.latlng.lng];
      drawRoute(dest);
    };

    map.on("click", onClick);

    return () => map.off("click", onClick);
  }, [currentLocation]);

  return (
    <div className="relative">
      {/* UI PANEL */}
      <div className="absolute top-4 left-4 z-[1000] bg-white p-4 rounded-xl shadow-lg w-80">
        <h2 className="font-bold text-lg mb-2">Find Direction</h2>

        <input
          value={searchText}
          onChange={(e) => setSearchText(e.target.value)}
          placeholder="Search location..."
          className="w-full border p-2 rounded mb-2"
        />

        <button
          onClick={handleSearch}
          className="w-full bg-blue-600 text-white p-2 rounded"
        >
          Search
        </button>

        <div className="mt-3 text-sm">
          <p>Distance: <b>{distance}</b></p>
          <p>ETA: <b>{eta}</b></p>
        </div>

        <p className="text-xs text-gray-500 mt-2">
          Click map OR search to set destination
        </p>
      </div>

      {/* MAP */}
      <div ref={mapContainerRef} style={{ height: "100vh", width: "100%" }} />
    </div>
  );
}