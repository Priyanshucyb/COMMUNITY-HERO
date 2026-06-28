import { Complaint } from "./types";

export interface Hotspot {
  category: string;
  address: string;
  count: number;
  complaintIds: string[];
  lat: number;
  lng: number;
  riskNote: string;
}

const DISTANCE_THRESHOLD_KM = 0.6;

function haversineDistance(
  lat1: number,
  lng1: number,
  lat2: number,
  lng2: number
): number {
  const R = 6371;
  const dLat = ((lat2 - lat1) * Math.PI) / 180;
  const dLng = ((lng2 - lng1) * Math.PI) / 180;
  const a =
    Math.sin(dLat / 2) ** 2 +
    Math.cos((lat1 * Math.PI) / 180) *
      Math.cos((lat2 * Math.PI) / 180) *
      Math.sin(dLng / 2) ** 2;
  return R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
}

/**
 * Predictive insight: groups complaints of the same category that are
 * geographically close together. A cluster of 2+ suggests a recurring
 * infrastructure problem (e.g. a road base failing) rather than an
 * isolated incident, so it's flagged for proactive attention.
 */
export function detectHotspots(complaints: Complaint[]): Hotspot[] {
  const hotspots: Hotspot[] = [];
  const visited = new Set<string>();

  for (const complaint of complaints) {
    if (visited.has(complaint.id)) continue;

    const cluster = complaints.filter(
      (c) =>
        !visited.has(c.id) &&
        c.category === complaint.category &&
        haversineDistance(
          complaint.lat,
          complaint.lng,
          c.lat,
          c.lng
        ) <= DISTANCE_THRESHOLD_KM
    );

    if (cluster.length >= 2) {
      cluster.forEach((c) => visited.add(c.id));
      hotspots.push({
        category: complaint.category,
        address: complaint.address,
        count: cluster.length,
        complaintIds: cluster.map((c) => c.id),
        lat: complaint.lat,
        lng: complaint.lng,
        riskNote: `${cluster.length} ${complaint.category.toLowerCase()} reports within 600m in the last 30 days — likely a recurring infrastructure issue rather than isolated incidents.`,
      });
    } else {
      visited.add(complaint.id);
    }
  }

  return hotspots;
}
