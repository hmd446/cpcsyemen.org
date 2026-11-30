// CPCS Digital Monitoring Platform — frontend helpers

(() => {
  "use strict";

  // Auto-dismiss flash messages after 6 seconds
  setTimeout(() => {
    document.querySelectorAll(".flash-auto").forEach((el) => {
      el.style.transition = "opacity 0.5s ease";
      el.style.opacity = "0";
      setTimeout(() => el.remove(), 500);
    });
  }, 6000);

  // Confirm destructive actions
  document.querySelectorAll("[data-confirm]").forEach((el) => {
    el.addEventListener("click", (e) => {
      if (!confirm(el.getAttribute("data-confirm"))) {
        e.preventDefault();
      }
    });
  });

  // ---------- Interactive Map (Leaflet) ----------
  const mapEl = document.getElementById("map");
  if (mapEl) {
    // Default center: Taiz, Yemen
    const center = [13.5779, 44.0209];
    const map = L.map("map", { zoomControl: true, scrollWheelZoom: false }).setView(center, 7);

    L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
      attribution: "© OpenStreetMap contributors",
      maxZoom: 18,
    }).addTo(map);

    const markers = {};
    const statusColors = {
      pending: "#d97706",
      reviewed: "#2563eb",
      verified: "#16a34a",
      resolved: "#6b7280",
      archived: "#9ca3af",
    };

    const severityRadius = { low: 6, medium: 9, high: 13, critical: 18 };

    fetch("/api/incidents/geojson")
      .then((r) => r.json())
      .then((geojson) => {
        geojson.features.forEach((f) => {
          const props = f.properties;
          const [lng, lat] = f.geometry.coordinates;
          const color = statusColors[props.status] || "#6b7280";
          const radius = severityRadius[props.severity] || 9;

          const circle = L.circleMarker([lat, lng], {
            radius,
            fillColor: color,
            color: "#fff",
            weight: 2,
            opacity: 1,
            fillOpacity: 0.85,
          }).addTo(map);

          const anonNote = props.anonymized ? " (بيانات المبلغ مخفية)" : "";
          const reporter = props.reporter_name ? `— المبلغ: ${props.reporter_name}` : "";

          const popupContent = `
            <div style="min-width:220px; direction:rtl; text-align:right;">
              <div class="font-bold text-cpcs-700">${escapeHtml(props.case_number)}</div>
              <div class="text-sm text-gray-700 mb-1">${escapeHtml(props.title)}</div>
              <div class="text-xs text-gray-500 mb-2">
                ${escapeHtml(props.violence_type || "-")} ·
                ${escapeHtml(props.source_platform || "-")} ·
                ${escapeHtml(props.governorate || "-")}
              </div>
              <div class="text-xs mb-1">الحالة: <span class="font-semibold">${statusLabel(props.status)}</span></div>
              <div class="text-xs mb-1">الشدة: <span class="font-semibold">${escapeHtml(props.severity || "-")}</span></div>
              <div class="text-xs mb-2">التاريخ: ${formatDate(props.incident_date)} ${anonNote}</div>
              ${reporter ? `<div class="text-xs text-gray-500">${reporter}</div>` : ""}
              <a href="/incidents/${props.id}" class="text-xs text-cpcs-600 underline underline-offset-2">عرض التفاصيل</a>
            </div>
          `;
          circle.bindPopup(popupContent);
          markers[props.id] = circle;
        });
      })
      .catch((err) => {
        console.error("Failed to load map data", err);
      });
  }

  // ---------- helpers ----------
  function escapeHtml(text) {
    if (!text) return "";
    const d = document.createElement("div");
    d.textContent = text;
    return d.innerHTML;
  }

  function statusLabel(status) {
    const labels = {
      pending: "قيد الانتظار",
      reviewed: "تحت المراجعة",
      verified: "موثق",
      resolved: "مغلق",
      archived: "مؤرشف",
    };
    return labels[status] || status;
  }

  function formatDate(iso) {
    if (!iso) return "-";
    try {
      return new Date(iso).toLocaleDateString("ar-SA");
    } catch (e) {
      return iso;
    }
  }

  // ---------- autocomplete governorate / city shortcuts ----------
  const govSelect = document.getElementById("location_governorate");
  const cityInput = document.getElementById("location_city");
  if (govSelect && cityInput) {
    const cities = {
      taiz: ["القاهرة", "المعافر", "شرعب", "صبر", "مقبنة", "أخرى"],
      aden: ["المنصورة", "كريتر", "التواهي", "البريقة"],
      sanaa: ["ضovan", "العاصمة"],
      other: ["أخرى"],
    };
    govSelect.addEventListener("change", () => {
      const val = govSelect.value;
      const list = cities[val] || [];
      cityInput.value = list[0] || "";
      cityInput.placeholder = list.length ? "اختر/أدخل المدينة (" + list.join("، ") + ")" : "أدخل المدينة";
    });
  }
})();
