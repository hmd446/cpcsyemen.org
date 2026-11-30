import Head from "next/head";
import { getIncidents } from "@/lib/cms";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import Link from "next/link";

const STATUS_COLORS: Record<string, string> = {
  pending: "#d97706",
  reviewed: "#2563eb",
  verified: "#16a34a",
  resolved: "#6b7280",
  archived: "#9ca3af",
};

export default async function MapPage() {
  const incidents = await getIncidents();
  const mapIncidents = incidents.filter(
    (i) => i.latitude && i.longitude
  );

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <Head>
        <link
          rel="stylesheet"
          href="https://unpkg.com/leaflet@1.9.4/dist/leaflet.css"
        />
      </Head>
      <Navbar />
      <main className="relative min-h-[70vh]">
        <div
          id="map"
          className="w-full h-[70vh] rounded-xl border border-gray-200 dark:border-gray-700 overflow-hidden"
        />
      </main>
      <Footer />

      <script
        id="map-init"
        dangerouslySetInnerHTML={{
          __html: `
            (function(){
              var map = L.map('map', { scrollWheelZoom: false }).setView([13.5779, 44.0209], 7);
              L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
                attribution: '© OpenStreetMap contributors',
                maxZoom: 18
              }).addTo(map);

              var markers = {};
              var statusColors = ${JSON.stringify(STATUS_COLORS)};
              var severityRadius = { low: 6, medium: 9, high: 13, critical: 18 };

              var data = ${JSON.stringify(mapIncidents)};

              data.forEach(function(inc){
                var lat = inc.latitude;
                var lng = inc.longitude;
                var color = statusColors[inc.status] || '#6b7280';
                var radius = severityRadius[inc.severity] || 9;

                var circle = L.circleMarker([lat, lng], {
                  radius: radius,
                  fillColor: color,
                  color: '#fff',
                  weight: 2,
                  opacity: 1,
                  fillOpacity: 0.85
                }).addTo(map);

                var anon = inc.anonymized ? ' (بيانات المبلغ مخفية)' : '';
                var reporter = inc.reporter_name ? '— المبلغ: ' + inc.reporter_name : '';

                var popup = '<div style="min-width:210px; direction:rtl; text-align:right;">' +
                  '<div class="font-bold text-green-800 dark:text-green-300">' + (inc.case_number||'') + '</div>' +
                  '<div class="text-sm text-gray-700 dark:text-gray-300 mb-1">' + (inc.title_ar||'') + '</div>' +
                  '<div class="text-xs text-gray-500 dark:text-gray-400 mb-2">' + (inc.violence_type||'-') + ' · ' + (inc.source_platform||'-') + ' · ' + (inc.governorate||'-') + '</div>' +
                  '<div class="text-xs mb-1">الحالة: <span class="font-semibold">' + (inc.status||'-') + '</span></div>' +
                  '<div class="text-xs mb-1">الشدة: <span class="font-semibold">' + (inc.severity||'-') + '</span></div>' +
                  '<div class="text-xs mb-2">التاريخ: ' + (inc.incident_date ? new Date(inc.incident_date).toLocaleDateString('ar-SA') : '-') + anon + '</div>' +
                  (reporter ? '<div class="text-xs text-gray-500">' + reporter + '</div>' : '') +
                  '<a href="/monitoring/' + inc.id + '" class="text-xs text-green-600 dark:text-green-400 underline underline-offset-2">عرض التفاصيل</a>' +
                  '</div>';

                circle.bindPopup(popup);
                markers[inc.id] = circle;
              });

              console.log('CPCS Map loaded with', data.length, 'markers');
            })();
          `,
        }}
      />
    </div>
  );
}
