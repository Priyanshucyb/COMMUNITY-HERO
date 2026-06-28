"use client";

import { MapContainer, TileLayer, CircleMarker, Popup } from "react-leaflet";
import { Complaint } from "@/lib/types";
import { SEVERITY_COLOR, STATUS_LABEL } from "@/lib/utils";
import Link from "next/link";
import "leaflet/dist/leaflet.css";

export default function LeafletMap({
  complaints,
  center,
}: {
  complaints: Complaint[];
  center: [number, number];
}) {
  return (
    <MapContainer
      center={center}
      zoom={12}
      className="h-full w-full"
      style={{ background: "#e8edf2" }}
    >
      <TileLayer
        attribution='&copy; OpenStreetMap contributors'
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
      />
      {complaints.map((c) => (
        <CircleMarker
          key={c.id}
          center={[c.lat, c.lng]}
          radius={c.severity === "high" ? 11 : c.severity === "medium" ? 9 : 7}
          pathOptions={{
            color: SEVERITY_COLOR[c.severity],
            fillColor: SEVERITY_COLOR[c.severity],
            fillOpacity: 0.55,
            weight: 2,
          }}
        >
          <Popup>
            <div className="w-48">
              <p className="text-xs font-semibold text-slate-500 mb-1">
                {c.category} · {STATUS_LABEL[c.status]}
              </p>
              <p className="text-sm font-semibold leading-snug mb-1.5">{c.title}</p>
              <p className="text-xs text-slate-500 mb-2">{c.address}</p>
              <Link
                href={`/complaint/${c.id}`}
                className="text-xs font-semibold text-teal-700 hover:underline"
              >
                View details →
              </Link>
            </div>
          </Popup>
        </CircleMarker>
      ))}
    </MapContainer>
  );
}
