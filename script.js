const btn = document.getElementById("btnLocalizar");
const resultado = document.getElementById("resultado");
const mapElement = document.getElementById("map");
const map2Element = document.getElementById("map2");

let map;   // mapa de fundo
let map2;  // mapa funcional (map2)

// === cria o mapa de fundo assim que a página carrega ===
document.addEventListener("DOMContentLoaded", () => {
  map = L.map("map").setView([0, 0], 2); // começa mostrando o mundo
  L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
    attribution: '&copy; OpenStreetMap contributors'
  }).addTo(map);
});

// === botão localizar ===
btn.addEventListener("click", getLocation);

function getLocation() {
  if (navigator.geolocation) {
    resultado.innerHTML = "🔍 Buscando sua localização...";
    navigator.geolocation.getCurrentPosition(showPosition, showError);
  } else {
    resultado.innerHTML = "❌ Geolocalização não é suportada neste navegador.";
  }
}

// === ao encontrar posição ===
function showPosition(position) {
  const latitude = position.coords.latitude;
  const longitude = position.coords.longitude;
  const coords = [latitude, longitude];

  resultado.innerHTML = `
    📍 <strong>Localização encontrada!</strong><br>
    Latitude: ${latitude.toFixed(6)}<br>
    Longitude: ${longitude.toFixed(6)}
  `;

  // --- mapa de fundo ---
  if (map) {
    map.setView(coords, 13);
    L.marker(coords).addTo(map)
      .bindPopup("Sua posição (fundo)").openPopup();
  }

  // --- mapa funcional ---
  map2Element.style.display = "block"; // garante que aparece

  if (!map2) {
    map2 = L.map("map2").setView(coords, 15);
    L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
      attribution: '&copy; OpenStreetMap contributors'
    }).addTo(map2);
  } else {
    map2.setView(coords, 15);
  }

  L.marker(coords).addTo(map2)
    .bindPopup("Você está aqui!").openPopup();
}

// === erros de geolocalização ===
function showError(error) {
  switch (error.code) {
    case error.PERMISSION_DENIED:
      resultado.innerHTML = "🚫 Permissão negada pelo usuário.";
      break;
    case error.POSITION_UNAVAILABLE:
      resultado.innerHTML = "⚠️ Localização indisponível.";
      break;
    case error.TIMEOUT:
      resultado.innerHTML = "⏱️ Tempo esgotado.";
      break;
    default:
      resultado.innerHTML = "❓ Erro desconhecido.";
      break;
  }
}
