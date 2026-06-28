export type Severity = "low" | "medium" | "high";

export type ComplaintStatus =
  | "reported"
  | "verified"
  | "assigned"
  | "in_progress"
  | "resolved";

export type Category =
  | "Pothole"
  | "Water Leakage"
  | "Garbage Dumping"
  | "Broken Streetlight"
  | "Sewage Overflow"
  | "Damaged Road"
  | "Fallen Tree"
  | "Public Infrastructure";

export type Role = "citizen" | "authority";

export interface UserProfile {
  id: string;
  name: string;
  role: Role;
  points: number;
  reportsCount: number;
  resolvedCount: number;
  verifiedCount: number;
  badges: string[];
  avatarColor: string;
}

export interface StatusHistoryEntry {
  status: ComplaintStatus;
  timestamp: string;
  note?: string;
}

export interface Complaint {
  id: string;
  title: string;
  description: string;
  category: Category;
  severity: Severity;
  status: ComplaintStatus;
  department: string;
  priority: "Low" | "Medium" | "High" | "Critical";
  imageUrl: string;
  lat: number;
  lng: number;
  address: string;
  reportedBy: string;
  reportedByName: string;
  createdAt: string;
  upvotes: number;
  verifiedBy: string[];
  statusHistory: StatusHistoryEntry[];
  isHotspot?: boolean;
}

export interface AIAnalysisResult {
  category: Category;
  title: string;
  description: string;
  severity: Severity;
  department: string;
  priority: "Low" | "Medium" | "High" | "Critical";
}
