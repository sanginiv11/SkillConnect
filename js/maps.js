// A browser key is public. Restrict it by website and API in Google Cloud.
const mapsKey = "";
if (mapsKey) {
  const script = document.createElement("script");
  script.src = `https://maps.googleapis.com/maps/api/js?key=${encodeURIComponent(mapsKey)}&callback=initMap`;
  document.head.appendChild(script);
} else {
  document.getElementById("google-map").textContent = "Map preview unavailable in this demo.";
}
