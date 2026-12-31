// נתוני דמה — שמות ותיאורים לדוגמה.
// המפה היא מפה סכמטית מקומית (SVG) — ללא תלות באינטרנט או בשרתי אריחים.
// קואורדינטות אמיתיות [lat, lng] מומרות למיקום על המפה באמצעות הקרנה ליניארית.
// ניתן להגדיל/להקטין את המפה (גלגלת עכשיו, כפתורי +/-, לחיצה כפולה) ולגרור אותה.
// ככל שמגדילים — מופיעים פרטים נוספים: ערים, מתקנים, חנויות, כלי שיט וכו'.

const TRIPS = [
  {
    id: 1,
    name: "טיילת הכרמל",
    kind: "פארק",
    area: "חיפה",
    level: "קל",
    duration: "יום",
    time: "2 שעות",
    description: "מסלול הליכה נוח בלב העיר, עם תצפיות אל הים והעמק.",
    points: [
      { label: "נקודת פתיחה", lat: 32.7940, lng: 34.9896 },
      { label: "תצפית", lat: 32.8000, lng: 34.9950 },
      { label: "נקודת סיום", lat: 32.8060, lng: 35.0010 },
    ],
    ideas: ["להביא מים", "לצאת מוקדם", "מצלמה"],
  },
  {
    id: 2,
    name: "מוזיאון העיר",
    kind: "אטרקציה",
    area: "תל אביב",
    level: "בינוני",
    duration: "חצי יום",
    time: "3 שעות",
    description: "ביקור מודרך בתערוכות, עם פעילות לילדים.",
    points: [
      { label: "כניסה", lat: 32.0853, lng: 34.7818 },
      { label: "אולם ראשי", lat: 32.0900, lng: 34.7900 },
      { label: "חנות המוזיאון", lat: 32.0960, lng: 34.7980 },
    ],
    ideas: ["לבדוק שעות פתיחה", "כרטיסים מראש"],
  },
  {
    id: 3,
    name: "מסלול העיר העתיקה",
    kind: "מסלול",
    area: "ירושלים",
    level: "מאתגר",
    duration: "יומיים",
    time: "6 שעות",
    description: "מסלול ארוך בין סמטאות ואתרים היסטוריים.",
    points: [
      { label: "שער הכניסה", lat: 31.7683, lng: 35.2137 },
      { label: "השוק", lat: 31.7760, lng: 35.2240 },
      { label: "המצודה", lat: 31.7840, lng: 35.2350 },
      { label: "נקודת סיום", lat: 31.7920, lng: 35.2460 },
    ],
    ideas: ["נעליים נוחות", "כובע", "מים"],
  },
  {
    id: 4,
    name: "טיילת הים",
    kind: "מסלול",
    area: "אילת",
    level: "קל",
    duration: "חצי יום",
    time: "2.5 שעות",
    description: "הליכה לאורך החוף עם עצירות תצפית.",
    points: [
      { label: "נקודת פתיחה", lat: 29.5577, lng: 34.9519 },
      { label: "מזח", lat: 29.5630, lng: 34.9580 },
      { label: "נקודת סיום", lat: 29.5690, lng: 34.9640 },
    ],
    ideas: ["משקפי שמש", "כובע"],
  },
  {
    id: 5,
    name: "טיילת הכנרת",
    kind: "פארק",
    area: "טבריה",
    level: "קל",
    duration: "יום",
    time: "4 שעות",
    description: "טיול רגוע סביב האגם, עם פינות ישיבה ושולחנות פיקניק.",
    points: [
      { label: "נקודת פתיחה", lat: 32.9646, lng: 35.4960 },
      { label: "חוף", lat: 32.9700, lng: 35.5030 },
      { label: "נקודת סיום", lat: 32.9760, lng: 35.5100 },
    ],
    ideas: ["פיקניק", "מגבות", "משחקי קופסה"],
  },
];

const KINDS = ["פארק", "אטרקציה", "מסלול"];

// גבולות המפה הסכמטית (מסגרת גיאוגרפית של אזור ישראל)
const MAP_BOUNDS = { north: 33.4, south: 29.4, west: 34.2, east: 35.9 };
const MAP_W = 800;
const MAP_H = 500;
const MIN_ZOOM = 1;
const MAX_ZOOM = 12;

// ---------- שכבת פרטי המפה (מופיעה לפי רמת זום) ----------
// minZoom = הזום המינימלי שבו הפריט מוצג.
// type: city | park | facility | shop | boat | landmark | port
const DETAILS = [
  // ערים
  { name: "חיפה", type: "city", lat: 32.7940, lng: 34.9896, minZoom: 1 },
  { name: "תל אביב", type: "city", lat: 32.0853, lng: 34.7818, minZoom: 1 },
  { name: "ירושלים", type: "city", lat: 31.7683, lng: 35.2137, minZoom: 1 },
  { name: "אילת", type: "city", lat: 29.5577, lng: 34.9519, minZoom: 1 },
  { name: "טבריה", type: "city", lat: 32.9646, lng: 35.4960, minZoom: 1 },
  { name: "באר שבע", type: "city", lat: 32.5000, lng: 34.9000, minZoom: 2 },
  { name: "ערד", type: "city", lat: 31.2500, lng: 34.8000, minZoom: 2 },
  { name: "מצפה רמון", type: "city", lat: 31.1000, lng: 35.0500, minZoom: 2 },

  // פארקים וגינות — מפוזרים על פני כל המפה
  { name: "פארק הפרפרים", type: "park", lat: 32.9300, lng: 35.1500, minZoom: 2 },
  { name: "גן הציפורים", type: "park", lat: 31.9500, lng: 34.9000, minZoom: 2 },
  { name: "פארק השלום", type: "park", lat: 31.6000, lng: 35.0000, minZoom: 2 },
  { name: "גן הוורדים", type: "park", lat: 32.6500, lng: 35.2500, minZoom: 3 },
  { name: "פארק האגם", type: "park", lat: 30.8500, lng: 34.9500, minZoom: 3 },
  { name: "פארק 6", type: "park", lat: 32.4500, lng: 35.0500, minZoom: 3 },
  { name: "פארק 7", type: "park", lat: 31.3500, lng: 35.1500, minZoom: 3 },
  { name: "פארק 8", type: "park", lat: 30.4000, lng: 34.9000, minZoom: 3 },
  { name: "פארק 9", type: "park", lat: 32.7500, lng: 35.4000, minZoom: 4 },
  { name: "פארק 10", type: "park", lat: 31.1500, lng: 34.7000, minZoom: 4 },

  // מתקנים בגינה — ליד הפארקים, מפוזרים
  { name: "מגלשת הילדים", type: "facility", lat: 32.9380, lng: 35.1580, minZoom: 4 },
  { name: "נדנדות", type: "facility", lat: 31.9580, lng: 34.9080, minZoom: 4 },
  { name: "מתקן טיפוס", type: "facility", lat: 31.6080, lng: 35.0080, minZoom: 4 },
  { name: "מזרקת המים", type: "facility", lat: 32.6580, lng: 35.2580, minZoom: 4 },
  { name: "שולחנות פיקניק", type: "facility", lat: 30.8580, lng: 34.9580, minZoom: 4 },
  { name: "ספסלי ישיבה", type: "facility", lat: 32.9450, lng: 35.1650, minZoom: 5 },
  { name: "מתקן כושר", type: "facility", lat: 31.9650, lng: 34.9150, minZoom: 5 },

  // חנויות — מפוזרות על פני המפה
  { name: "חנות המאפים", type: "shop", lat: 32.5500, lng: 35.3000, minZoom: 4 },
  { name: "מכולת השכונה", type: "shop", lat: 31.4000, lng: 34.9000, minZoom: 4 },
  { name: "חנות הספרים", type: "shop", lat: 32.2000, lng: 34.9500, minZoom: 4 },
  { name: "חנות הפירות", type: "shop", lat: 30.6000, lng: 34.8500, minZoom: 4 },
  { name: "בית הקפה", type: "shop", lat: 32.8500, lng: 35.3500, minZoom: 4 },
  { name: "חנות הצעצועים", type: "shop", lat: 31.7000, lng: 35.4000, minZoom: 5 },
  { name: "חנות הספורט", type: "shop", lat: 30.2000, lng: 35.0000, minZoom: 5 },

  // כלי שיט — כולם בים (מערבית לקו החוף)
  { name: "סירת משוטים", type: "boat", lat: 32.8200, lng: 34.9300, minZoom: 3 },
  { name: "יאכטה", type: "boat", lat: 32.1500, lng: 34.6500, minZoom: 3 },
  { name: "סירת מנוע", type: "boat", lat: 31.8000, lng: 34.5500, minZoom: 3 },
  { name: "סירת דיג", type: "boat", lat: 29.6000, lng: 34.7500, minZoom: 3 },
  { name: "מפרשית", type: "boat", lat: 32.4000, lng: 34.7000, minZoom: 4 },
  { name: "רפסודה", type: "boat", lat: 31.4000, lng: 34.5000, minZoom: 4 },

  // נמלים — על קו החוף
  { name: "נמל הדייגים", type: "port", lat: 32.8300, lng: 34.9500, minZoom: 3 },
  { name: "נמל התיירות", type: "port", lat: 31.8000, lng: 34.6000, minZoom: 3 },

  // ציוני דרך — מפוזרים
  { name: "מגדל התצפית", type: "landmark", lat: 31.7760, lng: 35.2240, minZoom: 3 },
  { name: "הטיילת", type: "landmark", lat: 32.9760, lng: 35.5100, minZoom: 3 },
  { name: "גשר האבן", type: "landmark", lat: 32.7000, lng: 35.3000, minZoom: 4 },
  { name: "מצפה הכוכבים", type: "landmark", lat: 31.3000, lng: 34.9000, minZoom: 4 },
];

const DETAIL_STYLE = {
  city: { color: "#1f2a24", size: 7, label: true, labelSize: 13, fontWeight: 700 },
  park: { color: "#4c9a5e", size: 6, label: true, labelSize: 11, fontWeight: 600 },
  facility: { color: "#c98a2b", size: 4, label: true, labelSize: 10, fontWeight: 500 },
  shop: { color: "#b04a6e", size: 4, label: true, labelSize: 10, fontWeight: 500 },
  boat: { color: "#2b6fa8", size: 5, label: true, labelSize: 10, fontWeight: 500 },
  port: { color: "#1b4f7a", size: 6, label: true, labelSize: 11, fontWeight: 600 },
  landmark: { color: "#7a5a2b", size: 5, label: true, labelSize: 10, fontWeight: 500 },
};

const SVG_NS = "http://www.w3.org/2000/svg";

const state = {
  search: "",
  kind: "",
  area: "",
  level: "",
  duration: "",
  selectedId: null,
  zoom: 1,
  panX: 0,
  panY: 0,
};

const $ = (sel) => document.querySelector(sel);

const svg = $("#map");
const viewport = $("#viewport");
const markersLayer = $("#markers-layer");
const routesLayer = $("#routes-layer");
const labelsLayer = $("#labels-layer");
const detailLayer = $("#detail-layer");
const tripList = $("#trip-list");
const emptyState = $("#empty-state");
const details = $("#trip-details");

// ---------- הקרנה: lat/lng -> קואורדינטות SVG ----------
function project(lat, lng) {
  const x = ((lng - MAP_BOUNDS.west) / (MAP_BOUNDS.east - MAP_BOUNDS.west)) * MAP_W;
  const y = ((MAP_BOUNDS.north - lat) / (MAP_BOUNDS.north - MAP_BOUNDS.south)) * MAP_H;
  return { x, y };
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

// ---------- מפה (SVG) ----------
function createSvg(tag, attrs) {
  const el = document.createElementNS(SVG_NS, tag);
  Object.entries(attrs || {}).forEach(([k, v]) => el.setAttribute(k, v));
  return el;
}

// ---------- שכבת פרטי המפה ----------
function renderDetailsLayer() {
  detailLayer.innerHTML = "";
  const zoom = state.zoom;

  DETAILS.forEach((item) => {
    if (zoom < item.minZoom) return;
    const style = DETAIL_STYLE[item.type] || DETAIL_STYLE.landmark;
    const p = project(item.lat, item.lng);
    const scale = 1 / zoom;

    const g = createSvg("g", {
      transform: `translate(${p.x} ${p.y}) scale(${scale})`,
      class: `detail detail-${item.type}`,
    });

    const dot = createSvg("circle", {
      r: style.size,
      fill: style.color,
      stroke: "#fff",
      "stroke-width": 1.5,
    });
    g.appendChild(dot);

    if (style.label) {
      const text = createSvg("text", {
        x: style.size + 4,
        y: 4,
        "font-size": style.labelSize,
        "font-weight": style.fontWeight,
        fill: style.color,
        class: "detail-label",
      });
      text.textContent = item.name;
      g.appendChild(text);
    }

    const title = createSvg("title");
    title.textContent = item.name;
    g.appendChild(title);

    detailLayer.appendChild(g);
  });
}

// ---------- זום ופאן ----------
function applyTransform() {
  viewport.setAttribute(
    "transform",
    `translate(${state.panX} ${state.panY}) scale(${state.zoom})`
  );
  // תוויות גדלות/קטנות עם הזום, אך נשארות קריאות
  const labelScale = 1 / state.zoom;
  labelsLayer.querySelectorAll("text").forEach((t) => {
    t.setAttribute("transform", `scale(${labelScale})`);
  });
  renderDetailsLayer();
}

function clampPan() {
  // מגבילים את ההזזה כך שהמפה תמיד מכסה את שטח התצוגה (0..MAP_W, 0..MAP_H)
  const minX = MAP_W - MAP_W * state.zoom;
  const minY = MAP_H - MAP_H * state.zoom;
  state.panX = Math.min(0, Math.max(minX, state.panX));
  state.panY = Math.min(0, Math.max(minY, state.panY));
}

function zoomAt(factor, cx, cy) {
  const oldZoom = state.zoom;
  const newZoom = Math.min(MAX_ZOOM, Math.max(MIN_ZOOM, oldZoom * factor));
  if (newZoom === oldZoom) return;
  // שומרים על הנקודה שתחת הסמן במקומה
  const k = newZoom / oldZoom;
  state.panX = cx - (cx - state.panX) * k;
  state.panY = cy - (cy - state.panY) * k;
  state.zoom = newZoom;
  clampPan();
  applyTransform();
}

function resetView() {
  state.zoom = 1;
  state.panX = 0;
  state.panY = 0;
  applyTransform();
}

function svgPoint(evt) {
  const rect = svg.getBoundingClientRect();
  return {
    x: ((evt.clientX - rect.left) / rect.width) * MAP_W,
    y: ((evt.clientY - rect.top) / rect.height) * MAP_H,
  };
}

function bindMapControls() {
  svg.addEventListener("wheel", (e) => {
    e.preventDefault();
    const p = svgPoint(e);
    const factor = e.deltaY < 0 ? 1.15 : 1 / 1.15;
    zoomAt(factor, p.x, p.y);
  }, { passive: false });

  svg.addEventListener("dblclick", (e) => {
    const p = svgPoint(e);
    zoomAt(1.6, p.x, p.y);
  });

  // גרירה (פאן)
  let dragging = false;
  let last = null;
  svg.addEventListener("pointerdown", (e) => {
    if (e.target.closest(".no-drag")) return;
    dragging = true;
    last = svgPoint(e);
    svg.setPointerCapture(e.pointerId);
    svg.classList.add("dragging");
  });
  svg.addEventListener("pointermove", (e) => {
    if (!dragging) return;
    const p = svgPoint(e);
    state.panX += p.x - last.x;
    state.panY += p.y - last.y;
    last = p;
    clampPan();
    applyTransform();
  });
  const endDrag = (e) => {
    if (!dragging) return;
    dragging = false;
    svg.classList.remove("dragging");
    if (e && e.pointerId !== undefined) svg.releasePointerCapture(e.pointerId);
  };
  svg.addEventListener("pointerup", endDrag);
  svg.addEventListener("pointercancel", endDrag);

  $("#zoom-in").addEventListener("click", () => zoomAt(1.4, MAP_W / 2, MAP_H / 2));
  $("#zoom-out").addEventListener("click", () => zoomAt(1 / 1.4, MAP_W / 2, MAP_H / 2));
  $("#zoom-reset").addEventListener("click", resetView);
}

function renderMap(trips) {
  markersLayer.innerHTML = "";
  routesLayer.innerHTML = "";
  labelsLayer.innerHTML = "";

  trips.forEach((trip) => {
    const pts = trip.points.map((p) => project(p.lat, p.lng));
    const isSelected = trip.id === state.selectedId;

    const line = createSvg("polyline", {
      points: pts.map((p) => `${p.x},${p.y}`).join(" "),
      class: "route-line",
      "stroke-width": isSelected ? 4 : 2,
      opacity: isSelected ? 1 : 0.35,
    });
    line.addEventListener("click", () => selectTrip(trip.id));
    routesLayer.appendChild(line);

    pts.forEach((pt, index) => {
      const marker = createSvg("circle", {
        cx: pt.x,
        cy: pt.y,
        r: isSelected ? 11 : 8,
        fill: isSelected ? "#2f6f4e" : "#8fb3a0",
        stroke: "#fff",
        "stroke-width": 2,
        class: "marker no-drag",
      });
      const title = createSvg("title");
      title.textContent = `${trip.name} — ${trip.points[index].label}`;
      marker.appendChild(title);
      marker.addEventListener("click", (e) => {
        e.stopPropagation();
        selectTrip(trip.id);
      });
      markersLayer.appendChild(marker);

      if (isSelected) {
        const num = createSvg("text", {
          x: pt.x,
          y: pt.y + 4,
          "text-anchor": "middle",
          "font-size": 11,
          fill: "#fff",
          "font-weight": "bold",
          class: "point-number",
        });
        num.textContent = String(index + 1);
        markersLayer.appendChild(num);
      }
    });

    if (isSelected && pts.length) {
      const label = createSvg("text", {
        x: pts[0].x,
        y: pts[0].y - 18,
        "text-anchor": "middle",
        class: "map-label",
      });
      label.textContent = trip.name;
      labelsLayer.appendChild(label);
    }
  });

  applyTransform();
}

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
  });
  $("#filter-level").addEventListener("change", (e) => {
    state.level = e.target.value;
    render();
  });
  $("#filter-duration").addEventListener("change", (e) => {
    state.duration = e.target.value;
    render();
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
  });
  $("#close-details").addEventListener("click", () => {
    state.selectedId = null;
    render();
  });
}

initFilters();
bindEvents();
bindMapControls();
render();
