"use client";

import { useEffect, useRef, useState } from "react";
import Head from "next/head";

declare global {
  var L: any;
}

export interface MapLocationPickerProps {
  onLocationChange: (lat: number, lng: number) => void;
  initialLat?: number;
  initialLng?: number;
  height?: string;
  className?: string;
}

export function MapLocationPicker({
  onLocationChange,
  initialLat = 13.5779,
  initialLng = 44.0209,
  height = "400px",
  className = "",
}: MapLocationPickerProps) {
  const mapRef = useRef<HTMLDivElement | null>(null);
  const mapInstanceRef = useRef<any>(null);
  const markerRef = useRef<any>(null);
  const [isReady, setIsReady] = useState(false);

  useEffect(() => {
    if (typeof window === "undefined" || typeof L === "undefined") return;

    const map = L.map(mapRef.current as HTMLElement, {
      scrollWheelZoom: false,
      zoomControl: true,
    }).setView([initialLat, initialLng], 8);

    L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
      attribution: "© OpenStreetMap contributors",
      maxZoom: 18,
    }).addTo(map);

    const marker = L.marker([initialLat, initialLng], {
      draggable: true,
      title: "الموقع المختار / Selected location",
    }).addTo(map);

    mapInstanceRef.current = map;
    markerRef.current = marker;

    const updateLocation = (lat: number, lng: number) => {
      onLocationChange(lat, lng);
      marker.setLatLng([lat, lng]);
      map.panTo([lat, lng]);
    };

    map.on("click", (e: any) => {
      updateLocation(e.latlng.lat, e.latlng.lng);
    });

    marker.on("dragend", (e: any) => {
      const pos = e.target.getLatLng();
      updateLocation(pos.lat, pos.lng);
    });

    setIsReady(true);

    return () => {
      map.remove();
      mapInstanceRef.current = undefined;
      markerRef.current = undefined;
    };
  }, [initialLat, initialLng, onLocationChange]);

  // If initial coords change programmatically, update marker position
  useEffect(() => {
    if (mapInstanceRef.current && markerRef.current && isReady) {
      markerRef.current.setLatLng([initialLat, initialLng]);
      mapInstanceRef.current.panTo([initialLat, initialLng]);
    }
  }, [initialLat, initialLng, isReady]);

  return (
    <>
      <Head>
        <link
          rel="stylesheet"
          href="https://unpkg.com/leaflet@1.9.4/dist/leaflet.css"
        />
      </Head>
      <div
        ref={mapRef}
        className={`w-full rounded-xl border border-gray-200 dark:border-gray-700 overflow-hidden shadow-sm ${className}`}
        style={{ height }}
      />
    </>
  );
}
