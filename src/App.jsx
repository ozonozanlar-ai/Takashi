import React, { useEffect } from "react";
import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet";
import "leaflet/dist/leaflet.css";
import L from "leaflet";

// Leaflet default marker fix
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl:
    "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png",
  iconUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png",
  shadowUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png",
});

function LoveMapSite() {
  useEffect(() => {
    const style = document.createElement("style");
    style.innerHTML = `
      @keyframes popupOpen {
        0% { transform: scale(0); opacity: 0; }
        100% { transform: scale(1); opacity: 1; }
      }
    `;
    document.head.appendChild(style);
  }, []);

  const places = [
    { 
      position: [37.0605, 35.3568], 
      title: "İlk Tanışma", 
      photo: "/fotolar/cukurova.jpg",
      description: "Çukurova Üniversitesi Spor Kafe, ilk tanıştığımız yer"
    },
    { 
      position: [37.001, 35.310], 
      title: "İlk Duygu Paylaşımı", 
      photo: "/fotolar/park.jpg",
      description: "Çot'un evinin arkasındaki park"
    },
    { 
      position: [38.6431, 34.8303], 
      title: "İlk Tatil", 
      photo: "/fotolar/maccan.jpg",
      description: "Maccan Cave Hotel, baş başa ilk tatilimiz"
    },
    { 
      position: [41.0329, 28.9784], 
      title: "Evlenme Teklifi", 
      photo: "/fotolar/ortakhukuk.jpg",
      description: "Ortak Hukuk, evlenme teklifi"
    },
    { 
      position: [34.6937, 135.5023], 
      title: "Balayı", 
      photo: "/fotolar/osaka.jpg",
      description: "Japonya, Osaka ili, balayımız"
    }
  ];

  return (
    <div style={{ height: "100vh", width: "100vw" }}>
      <MapContainer
        center={[37.0, 35.3]}
        zoom={5}
        style={{ height: "100%", width: "100%" }}
      >
        <TileLayer
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
        />
        {places.map((place, index) => (
          <Marker key={index} position={place.position}>
            <Popup>
              <div
                style={{
                  textAlign: "center",
                  maxWidth: "300px",
                  width: "90vw",
                  padding: "10px",
                  borderRadius: "10px",
                  boxShadow: "0 4px 10px rgba(0,0,0,0.25)",
                  transform: "scale(0)",
                  animation: "popupOpen 0.3s forwards",
                }}
              >
                <h3 style={{ margin: "5px 0" }}>{place.title}</h3>
                <img
                  src={place.photo}
                  alt={place.title}
                  style={{
                    width: "100%",
                    maxWidth: "200px",
                    height: "auto",
                    borderRadius: "8px",
                    display: "block",
                    margin: "5px auto"
                  }}
                />
                <p style={{ margin: "5px 0" }}>{place.description}</p>
              </div>
            </Popup>
          </Marker>
        ))}
      </MapContainer>
    </div>
  );
}

export default LoveMapSite;
