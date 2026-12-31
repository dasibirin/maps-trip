// נתוני דמה — כל הטקסטים הם טקסטי דוגמה בלבד
// קואורדינטות הן [קו רוחב, קו אורך] (lat, lng) ומשמשות להצגה על מפה אמיתית.
// אורך המסלול מחושב לפי מרחק גיאוגרפי (Haversine) בין הנקודות.

const TRIPS = [
  {
    id: 1,
    name: "פריט 1",
    kind: "פארק",
    area: "אזור 1",
    level: "קל",
    duration: "יום",
    time: "2 שעות",
    description: "טקסט לדוגמה",
    points: [
      { label: "נקודה 1", lat: 32.7940, lng: 34.9896 },
      { label: "נקודה 2", lat: 32.8000, lng: 34.9950 },
      { label: "נקודה 3", lat: 32.8060, lng: 35.0010 },
    ],
    ideas: ["רעיון 1", "רעיון 2", "רעיון 3"],
  },
  {
    id: 2,
    name: "פריט 2",
    kind: "אטרקציה",
    area: "אזור 2",
    level: "בינוני",
    duration: "חצי יום",
    time: "3 שעות",
    description: "טקסט לדוגמה",
    points: [
      { label: "נקודה 1", lat: 32.0853, lng: 34.7818 },
      { label: "נקודה 2", lat: 32.0900, lng: 34.7900 },
      { label: "נקודה 3", lat: 32.0960, lng: 34.7980 },
    ],
    ideas: ["רעיון 1", "רעיון 2"],
  },
  {
    id: 3,
    name: "פריט 3",
    kind: "מסלול",
    area: "אזור 1",
    level: "מאתגר",
    duration: "יומיים",
    time: "6 שעות",
    description: "טקסט לדוגמה",
    points: [
      { label: "נקודה 1", lat: 31.7683, lng: 35.2137 },
      { label: "נקודה 2", lat: 31.7760, lng: 35.2240 },
      { label: "נקודה 3", lat: 31.7840, lng: 35.2350 },
      { label: "נקודה 4", lat: 31.7920, lng: 35.2460 },
    ],
    ideas: ["רעיון 1", "רעיון 2", "רעיון 3", "רעיון 4"],
  },
  {
    id: 4,
    name: "פריט 4",
    kind: "מסלול",
    area: "אזור 3",
    level: "קל",
    duration: "חצי יום",
    time: "2.5 שעות",
    description: "טקסט לדוגמה",
    points: [
      { label: "נקודה 1", lat: 29.5577, lng: 34.9519 },
      { label: "נקודה 2", lat: 29.5630, lng: 34.9580 },
      { label: "נקודה 3", lat: 29.5690, lng: 34.9640 },
    ],
    ideas: ["רעיון 1", "רעיון 2"],
  },
  {
    id: 5,
    name: "פריט 5",
    kind: "פארק",
    area: "אזור 2",
    level: "קל",
    duration: "יום",
    time: "4 שעות",
    description: "טקסט לדוגמה",
    points: [
      { label: "נקודה 1", lat: 32.9646, lng: 35.4960 },
      { label: "נקודה 2", lat: 32.9700, lng: 35.5030 },
      { label: "נקודה 3", lat: 32.9760, lng: 35.5100 },
    ],
    ideas: ["רעיון 1", "רעיון 2", "רעיון 3"],
  },
];

const KINDS = ["פארק", "אטרקציה", "מסלול"];
const ISRAEL_CENTER = [31.5, 34.95];
const ISRAEL_ZOOM = 8;

const state = {
  search: "",
  kind: "",
  area: "",
  level: "",
  duration: "",
  selectedId: null,
};

const $ = (sel) => document.querySelector(sel);

const tripList = $("#trip-list");
const emptyState = $("#empty-state");
const details = $("#trip-details");

// ---------- מפה (Leaflet) ----------
let map;
let layers = {
  routes: null,
  markers: null,
};

function initMap() {
  if (typeof L === "undefined") {
    // אם Leaflet לא נטען (למשל ללא אינטרנט וה־vendor חסר) — מציגים הודעה
    const el = $("#map");
    el.innerHTML = '<p class="empty-state">טקסט לדוגמה</p>';
    return;
  }

  map = L.map("map", {
    center: ISRAEL_CENTER,
    zoom: ISRAEL_ZOOM,
    scrollWheelZoom: true,
  });

  L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", {
    maxZoom: 19,
    attribution: "&copy; OpenStreetMap contributors",
  }).addTo(map);

  layers.routes = L.layerGroup().addTo(map);
  layers.markers = L.layerGroup().addTo(map);
}

function clearMapLayers() {
  if (!map) return;
  layers.routes.clearLayers();
  layers.markers.clearLayers();
}

function renderMap(trips) {
  if (!map) return;
  clearMapLayers();

  trips.forEach((trip) => {
    const isSelected = trip.id === state.selectedId;
    const latlngs = trip.points.map((p) => [p.lat, p.lng]);

    const line = L.polyline(latlngs, {
      color: "#2f6f4e",
      weight: isSelected ? 5 : 2,
      opacity: isSelected ? 1 : 0.35,
      dashArray: isSelected ? null : "6 6",
    });
    line.on("click", () => selectTrip(trip.id));
    layers.routes.addLayer(line);

    trip.points.forEach((point, index) => {
      const marker = L.circleMarker([point.lat, point.lng], {
        radius: isSelected ? 10 : 7,
        color: "#ffffff",
        weight: 2,
        fillColor: isSelected ? "#2f6f4e" : "#8fb3a0",
        fillOpacity: 1,
      });
      marker.bindTooltip(`${trip.name} — ${point.label}`);
      marker.on("click", () => selectTrip(trip.id));
      layers.markers.addLayer(marker);

      if (isSelected) {
        const num = L.marker([point.lat, point.lng], {
          icon: L.divIcon({
            className: "point-number",
            html: `<span>${index + 1}</span>`,
            iconSize: [18, 18],
            iconAnchor: [9, 9],
          }),
          interactive: false,
        });
        layers.markers.addLayer(num);
      }
    });

    if (isSelected && latlngs.length) {
      const first = latlngs[0];
      const label = L.marker(first, {
        icon: L.divIcon({
          className: "map-label-wrap",
          html: `<span class="map-label">${trip.name}</span>`,
          iconSize: [120, 24],
          iconAnchor: [60, 34],
        }),
        interactive: false,
      });
      layers.markers.addLayer(label);
    }
  });
}

function fitToTrip(trip) {
  if (!map || !trip) return;
  const latlngs = trip.points.map((p) => [p.lat, p.lng]);
  map.fitBounds(L.latLngBounds(latlngs), { padding: [40, 40], maxZoom: 15 });
}

function fitToTrips(trips) {
  if (!map) return;
  if (!trips.length) {
    map.setView(ISRAEL_CENTER, ISRAEL_ZOOM);
    return;
  }
  const all = trips.flatMap((t) => t.points.map((p) => [p.lat, p.lng]));
  map.fitBounds(L.latLngBounds(all), { padding: [40, 40], maxZoom: 12 });
}

// ---------- חישוב אורך ----------
function haversineKm(a, b) {
  const R = 6371;
  const toRad = (deg) => (deg * Math.PI) / 180;
  const dLat = toRad(b.lat - a.lat);
  const dLng = toRad(b.lng - a.lng);
  const lat1 = toRad(a.lat);
  const lat2 = toRad(b.lat);
  const h =
    Math.sin(dLat / 2) ** 2 +
    Math.cos(lat1) * Math.cos(lat2) * Math.sin(dLng / 2) ** 2;
  return 2 * R * Math.asin(Math.sqrt(h));
}

function computeDistanceKm(points) {
  let total = 0;
  for (let i = 1; i < points.length; i++) {
    total += haversineKm(points[i - 1], points[i]);
  }
  return total;
}

TRIPS.forEach((trip) => {
  trip.distanceKm = computeDistanceKm(trip.points);
});

// ---------- סינון ורשימה ----------
function uniqueValues(key) {
  return [...new Set(TRIPS.map((t) => t[key]))];
}

function fillSelect(select, values) {
  values.forEach((value) => {
    const opt = document.createElement("option");
    opt.value = value;
    opt.textContent = value;
    select.appendChild(opt);
  });
}

function renderKindChips() {
  const container = $("#filter-kind");
  container.innerHTML = "";
  const all = [{ value: "", label: "הכל" }, ...KINDS.map((k) => ({ value: k, label: k }))];
  all.forEach(({ value, label }) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "chip" + (state.kind === value ? " active" : "");
    btn.textContent = label;
    btn.addEventListener("click", () => {
      state.kind = value;
      renderKindChips();
      render();
    });
    container.appendChild(btn);
  });
}

function initFilters() {
  renderKindChips();
  fillSelect($("#filter-area"), uniqueValues("area"));
  fillSelect($("#filter-level"), uniqueValues("level"));
  fillSelect($("#filter-duration"), uniqueValues("duration"));
}

function getFilteredTrips() {
  const q = state.search.trim().toLowerCase();
  return TRIPS.filter((trip) => {
    const matchesSearch =
      !q ||
      trip.name.toLowerCase().includes(q) ||
      trip.description.toLowerCase().includes(q);
    const matchesKind = !state.kind || trip.kind === state.kind;
    const matchesArea = !state.area || trip.area === state.area;
    const matchesLevel = !state.level || trip.level === state.level;
    const matchesDuration = !state.duration || trip.duration === state.duration;
    return matchesSearch && matchesKind && matchesArea && matchesLevel && matchesDuration;
  });
}

function renderList(trips) {
  tripList.innerHTML = "";
  emptyState.hidden = trips.length > 0;
  $("#count").textContent = `(${trips.length})`;

  trips.forEach((trip) => {
    const li = document.createElement("li");
    li.dataset.id = trip.id;
    if (trip.id === state.selectedId) li.classList.add("active");

    const name = document.createElement("span");
    name.className = "trip-name";
    name.textContent = trip.name;

    const tag = document.createElement("span");
    tag.className = "trip-tag";
    tag.textContent = `${trip.kind} · ${trip.area} · ${trip.level} · ${trip.distanceKm.toFixed(1)} ק"מ`;

    li.append(name, tag);
    li.addEventListener("click", () => selectTrip(trip.id));
    tripList.appendChild(li);
  });
}

function renderDetails(trip) {
  if (!trip) {
    details.hidden = true;
    return;
  }
  details.hidden = false;
  $("#detail-title").textContent = trip.name;
  $("#detail-kind-badge").textContent = trip.kind;
  $("#detail-description").textContent = trip.description;
  $("#detail-area").textContent = trip.area;
  $("#detail-level").textContent = trip.level;
  $("#detail-duration").textContent = trip.duration;
  $("#detail-distance").textContent = `${trip.distanceKm.toFixed(1)} ק"מ`;
  $("#detail-time").textContent = trip.time;
  $("#detail-points-count").textContent = String(trip.points.length);

  const pointsEl = $("#detail-points");
  pointsEl.innerHTML = "";
  trip.points.forEach((p) => {
    const li = document.createElement("li");
    li.textContent = p.label;
    pointsEl.appendChild(li);
  });

  const ideasEl = $("#detail-ideas");
  ideasEl.innerHTML = "";
  trip.ideas.forEach((idea) => {
    const li = document.createElement("li");
    li.textContent = idea;
    ideasEl.appendChild(li);
  });
}

function selectTrip(id) {
  state.selectedId = state.selectedId === id ? null : id;
  render();
  const trip = TRIPS.find((t) => t.id === state.selectedId);
  if (trip) fitToTrip(trip);
}

function render() {
  const trips = getFilteredTrips();
  renderList(trips);
  renderMap(trips);
  const selected = trips.find((t) => t.id === state.selectedId) || null;
  state.selectedId = selected ? selected.id : null;
  renderDetails(selected);
}

function bindEvents() {
  $("#search").addEventListener("input", (e) => {
    state.search = e.target.value;
    render();
  });
  $("#filter-area").addEventListener("change", (e) => {
    state.area = e.target.value;
    render();
    fitToTrips(getFilteredTrips());
  });
  $("#filter-level").addEventListener("change", (e) => {
    state.level = e.target.value;
    render();
    fitToTrips(getFilteredTrips());
  });
  $("#filter-duration").addEventListener("change", (e) => {
    state.duration = e.target.value;
    render();
    fitToTrips(getFilteredTrips());
  });
  $("#reset").addEventListener("click", () => {
    state.search = "";
    state.kind = "";
    state.area = "";
    state.level = "";
    state.duration = "";
    state.selectedId = null;
    $("#search").value = "";
    $("#filter-area").value = "";
    $("#filter-level").value = "";
    $("#filter-duration").value = "";
    renderKindChips();
    render();
    fitToTrips(getFilteredTrips());
  });
  $("#close-details").addEventListener("click", () => {
    state.selectedId = null;
    render();
    fitToTrips(getFilteredTrips());
  });
}

initMap();
initFilters();
bindEvents();
render();
fitToTrips(getFilteredTrips());
