import { Complaint, UserProfile } from "./types";

// Centered around Delhi (matches the user's location) for a believable demo map
export const DELHI_CENTER: [number, number] = [28.6139, 77.209];

export const DEPARTMENTS = [
  "Public Works Department",
  "Municipal Sanitation Dept.",
  "Electricity Board",
  "Water Supply Board",
  "Parks & Horticulture Dept.",
  "Urban Infrastructure Cell",
];

export const CATEGORY_DEPARTMENT_MAP: Record<string, string> = {
  Pothole: "Public Works Department",
  "Water Leakage": "Water Supply Board",
  "Garbage Dumping": "Municipal Sanitation Dept.",
  "Broken Streetlight": "Electricity Board",
  "Sewage Overflow": "Water Supply Board",
  "Damaged Road": "Public Works Department",
  "Fallen Tree": "Parks & Horticulture Dept.",
  "Public Infrastructure": "Urban Infrastructure Cell",
};

function daysAgo(n: number) {
  const d = new Date();
  d.setDate(d.getDate() - n);
  return d.toISOString();
}

export const MOCK_COMPLAINTS: Complaint[] = [
  {
    id: "CH-1001",
    title: "Large pothole causing traffic slowdown near market road",
    description:
      "A deep pothole approximately 2 feet wide has formed on the main market road, causing vehicles to swerve dangerously and creating a traffic bottleneck during peak hours.",
    category: "Pothole",
    severity: "high",
    status: "in_progress",
    department: "Public Works Department",
    priority: "Critical",
    imageUrl:
      "https://images.unsplash.com/photo-1515162305285-678ecbeeb3ae?w=800&q=70",
    lat: 28.6139,
    lng: 77.209,
    address: "Connaught Place Market Road, Delhi",
    reportedBy: "user-2",
    reportedByName: "Aditi Sharma",
    createdAt: daysAgo(6),
    upvotes: 23,
    verifiedBy: ["user-3", "user-4", "user-5"],
    statusHistory: [
      { status: "reported", timestamp: daysAgo(6) },
      { status: "verified", timestamp: daysAgo(5) },
      { status: "assigned", timestamp: daysAgo(4) },
      { status: "in_progress", timestamp: daysAgo(1) },
    ],
    isHotspot: true,
  },
  {
    id: "CH-1002",
    title: "Streetlight pole knocked down, area unsafe at night",
    description:
      "The streetlight pole on the residential lane has fallen and is lying across part of the footpath, leaving the stretch completely dark after sunset.",
    category: "Broken Streetlight",
    severity: "medium",
    status: "assigned",
    department: "Electricity Board",
    priority: "High",
    imageUrl:
      "https://images.unsplash.com/photo-1542401886-65d6c61db217?w=800&q=70",
    lat: 28.6219,
    lng: 77.2185,
    address: "Karol Bagh Lane 4, Delhi",
    reportedBy: "user-3",
    reportedByName: "Rohan Mehta",
    createdAt: daysAgo(4),
    upvotes: 11,
    verifiedBy: ["user-2", "user-6"],
    statusHistory: [
      { status: "reported", timestamp: daysAgo(4) },
      { status: "verified", timestamp: daysAgo(3) },
      { status: "assigned", timestamp: daysAgo(2) },
    ],
  },
  {
    id: "CH-1003",
    title: "Garbage pile up near community park entrance",
    description:
      "Uncollected garbage has been accumulating near the park entrance for over a week, attracting stray animals and causing a foul smell in the area.",
    category: "Garbage Dumping",
    severity: "medium",
    status: "verified",
    department: "Municipal Sanitation Dept.",
    priority: "Medium",
    imageUrl:
      "https://images.unsplash.com/photo-1605600659873-d808a13e4d2a?w=800&q=70",
    lat: 28.6304,
    lng: 77.2177,
    address: "Rajinder Nagar Park, Delhi",
    reportedBy: "user-4",
    reportedByName: "Priya Nair",
    createdAt: daysAgo(3),
    upvotes: 8,
    verifiedBy: ["user-2"],
    statusHistory: [
      { status: "reported", timestamp: daysAgo(3) },
      { status: "verified", timestamp: daysAgo(1) },
    ],
  },
  {
    id: "CH-1004",
    title: "Sewage overflow flooding residential street",
    description:
      "A blocked sewage line has caused wastewater to overflow onto the street, creating unsanitary conditions and a health hazard for nearby residents.",
    category: "Sewage Overflow",
    severity: "high",
    status: "reported",
    department: "Water Supply Board",
    priority: "Critical",
    imageUrl:
      "https://images.unsplash.com/photo-1604335399105-a0c585fd81a1?w=800&q=70",
    lat: 28.6065,
    lng: 77.2285,
    address: "Daryaganj Residential Block, Delhi",
    reportedBy: "user-5",
    reportedByName: "Vikram Singh",
    createdAt: daysAgo(1),
    upvotes: 4,
    verifiedBy: [],
    statusHistory: [{ status: "reported", timestamp: daysAgo(1) }],
  },
  {
    id: "CH-1005",
    title: "Fallen tree blocking pedestrian pathway after storm",
    description:
      "A large tree fell during last night's storm and is currently blocking the pedestrian pathway, forcing people to walk on the busy road instead.",
    category: "Fallen Tree",
    severity: "medium",
    status: "resolved",
    department: "Parks & Horticulture Dept.",
    priority: "Medium",
    imageUrl:
      "https://images.unsplash.com/photo-1601758125946-6ac3ee3eb6cf?w=800&q=70",
    lat: 28.5995,
    lng: 77.2152,
    address: "Lodhi Road Footpath, Delhi",
    reportedBy: "user-2",
    reportedByName: "Aditi Sharma",
    createdAt: daysAgo(10),
    upvotes: 15,
    verifiedBy: ["user-3", "user-4"],
    statusHistory: [
      { status: "reported", timestamp: daysAgo(10) },
      { status: "verified", timestamp: daysAgo(9) },
      { status: "assigned", timestamp: daysAgo(8) },
      { status: "in_progress", timestamp: daysAgo(7) },
      { status: "resolved", timestamp: daysAgo(5) },
    ],
  },
  {
    id: "CH-1006",
    title: "Second pothole forming on same market road stretch",
    description:
      "Following the recent rains, another pothole has started forming roughly 50 meters from the existing one, suggesting the road base in this stretch is weakening.",
    category: "Pothole",
    severity: "medium",
    status: "verified",
    department: "Public Works Department",
    priority: "High",
    imageUrl:
      "https://images.unsplash.com/photo-1635424710928-891608497b3a?w=800&q=70",
    lat: 28.6145,
    lng: 77.2098,
    address: "Connaught Place Market Road, Delhi",
    reportedBy: "user-6",
    reportedByName: "Sneha Kapoor",
    createdAt: daysAgo(2),
    upvotes: 9,
    verifiedBy: ["user-2", "user-5"],
    statusHistory: [
      { status: "reported", timestamp: daysAgo(2) },
      { status: "verified", timestamp: daysAgo(1) },
    ],
    isHotspot: true,
  },
  {
    id: "CH-1007",
    title: "Water pipeline leak wasting large volume of water daily",
    description:
      "A cracked underground pipeline has caused a continuous water leak at the street corner, leading to significant water wastage and a slippery surface for pedestrians.",
    category: "Water Leakage",
    severity: "high",
    status: "in_progress",
    department: "Water Supply Board",
    priority: "Critical",
    imageUrl:
      "https://images.unsplash.com/photo-1581094271901-8022df4466f9?w=800&q=70",
    lat: 28.625,
    lng: 77.225,
    address: "Shahdara Crossing, Delhi",
    reportedBy: "user-3",
    reportedByName: "Rohan Mehta",
    createdAt: daysAgo(5),
    upvotes: 17,
    verifiedBy: ["user-2", "user-4", "user-6"],
    statusHistory: [
      { status: "reported", timestamp: daysAgo(5) },
      { status: "verified", timestamp: daysAgo(4) },
      { status: "assigned", timestamp: daysAgo(3) },
      { status: "in_progress", timestamp: daysAgo(2) },
    ],
  },
  {
    id: "CH-1008",
    title: "Cracked footpath tiles creating tripping hazard",
    description:
      "Several footpath tiles outside the metro station exit have cracked and lifted, creating a tripping hazard for commuters, particularly elderly pedestrians.",
    category: "Public Infrastructure",
    severity: "low",
    status: "resolved",
    department: "Urban Infrastructure Cell",
    priority: "Low",
    imageUrl:
      "https://images.unsplash.com/photo-1517085374019-79e7eda05f86?w=800&q=70",
    lat: 28.6085,
    lng: 77.2025,
    address: "Patel Nagar Metro Exit, Delhi",
    reportedBy: "user-4",
    reportedByName: "Priya Nair",
    createdAt: daysAgo(12),
    upvotes: 6,
    verifiedBy: ["user-3"],
    statusHistory: [
      { status: "reported", timestamp: daysAgo(12) },
      { status: "verified", timestamp: daysAgo(11) },
      { status: "assigned", timestamp: daysAgo(9) },
      { status: "in_progress", timestamp: daysAgo(7) },
      { status: "resolved", timestamp: daysAgo(4) },
    ],
  },
];

export const MOCK_USERS: Record<string, UserProfile> = {
  "user-1": {
    id: "user-1",
    name: "You",
    role: "citizen",
    points: 0,
    reportsCount: 0,
    resolvedCount: 0,
    verifiedCount: 0,
    badges: [],
    avatarColor: "var(--color-teal-500)",
  },
};

export const LEADERBOARD: { name: string; points: number; reports: number }[] =
  [
    { name: "Aditi Sharma", points: 410, reports: 18 },
    { name: "Rohan Mehta", points: 365, reports: 15 },
    { name: "Sneha Kapoor", points: 290, reports: 11 },
    { name: "Priya Nair", points: 255, reports: 9 },
    { name: "Vikram Singh", points: 180, reports: 6 },
  ];
