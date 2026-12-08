export interface Rival {
  name: string;
  city: string;
  xp: number;
  streak: number;
  accuracy: number;
  batch: string;
  badge: string;
}

/** A deterministic cohort so the ladder never looks like a ghost town. */
export const RIVALS: Rival[] = [
  { name: "Aarav Menon", city: "Kota", xp: 48210, streak: 211, accuracy: 91, batch: "JEE Advanced", badge: "Laureate" },
  { name: "Ishita Rao", city: "Hyderabad", xp: 45120, streak: 187, accuracy: 93, batch: "Olympiad", badge: "Physicist" },
  { name: "Vihaan Gupta", city: "Delhi", xp: 41890, streak: 164, accuracy: 88, batch: "JEE Advanced", badge: "Physicist" },
  { name: "Saanvi Iyer", city: "Chennai", xp: 38440, streak: 152, accuracy: 89, batch: "INPhO", badge: "Olympian" },
  { name: "Kabir Singh", city: "Jaipur", xp: 35930, streak: 143, accuracy: 86, batch: "JEE Advanced", badge: "Olympian" },
  { name: "Ananya Joshi", city: "Pune", xp: 33210, streak: 128, accuracy: 90, batch: "APhO", badge: "Olympian" },
  { name: "Reyansh Nair", city: "Kochi", xp: 30980, streak: 119, accuracy: 84, batch: "JEE Main", badge: "Problem Solver" },
  { name: "Myra Desai", city: "Ahmedabad", xp: 28760, streak: 112, accuracy: 87, batch: "JEE Advanced", badge: "Problem Solver" },
  { name: "Arjun Bhatt", city: "Lucknow", xp: 26140, streak: 98, accuracy: 83, batch: "NSEP", badge: "Problem Solver" },
  { name: "Diya Kulkarni", city: "Aurangabad", xp: 24380, streak: 96, accuracy: 85, batch: "JEE Main", badge: "Problem Solver" },
  { name: "Advait Sharma", city: "Bhopal", xp: 22150, streak: 88, accuracy: 81, batch: "JEE Main", badge: "Theorist" },
  { name: "Kiara Reddy", city: "Bengaluru", xp: 20490, streak: 79, accuracy: 82, batch: "JEE Advanced", badge: "Theorist" },
  { name: "Neel Patel", city: "Surat", xp: 18720, streak: 71, accuracy: 78, batch: "Class 10", badge: "Theorist" },
  { name: "Aadhya Bose", city: "Kolkata", xp: 16980, streak: 68, accuracy: 80, batch: "NSEP", badge: "Theorist" },
  { name: "Rudra Yadav", city: "Patna", xp: 15210, streak: 61, accuracy: 77, batch: "JEE Main", badge: "Analyst" },
  { name: "Zara Khan", city: "Mumbai", xp: 13840, streak: 55, accuracy: 76, batch: "Class 10", badge: "Analyst" },
  { name: "Dev Malhotra", city: "Chandigarh", xp: 12190, streak: 48, accuracy: 74, batch: "JEE Main", badge: "Analyst" },
  { name: "Pari Verma", city: "Indore", xp: 10760, streak: 42, accuracy: 72, batch: "Class 10", badge: "Analyst" },
  { name: "Ayaan Sheikh", city: "Nagpur", xp: 9210, streak: 37, accuracy: 70, batch: "JEE Main", badge: "Observer" },
  { name: "Meera Pillai", city: "Thiruvananthapuram", xp: 7840, streak: 31, accuracy: 71, batch: "NSEP", badge: "Observer" },
  { name: "Vivaan Chauhan", city: "Varanasi", xp: 6420, streak: 26, accuracy: 68, batch: "Class 10", badge: "Observer" },
  { name: "Tara Ghosh", city: "Guwahati", xp: 5110, streak: 21, accuracy: 66, batch: "JEE Main", badge: "Observer" },
  { name: "Aryan Dubey", city: "Raipur", xp: 3980, streak: 17, accuracy: 64, batch: "Class 10", badge: "Apprentice" },
  { name: "Nitya Menon", city: "Dehradun", xp: 2870, streak: 12, accuracy: 61, batch: "Class 10", badge: "Apprentice" },
  { name: "Shaurya Jain", city: "Jodhpur", xp: 1840, streak: 8, accuracy: 58, batch: "Class 10", badge: "Apprentice" },
];

/** A deterministic weekly XP total for each rival, so the league board resets on Mondays
    while staying identical for every render inside the same week. */
export function weeklyXpFor(rival: Rival, weekKey: string) {
  let h = 2166136261;
  const k = rival.name + weekKey;
  for (let i = 0; i < k.length; i++) {
    h ^= k.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  const spread = (h >>> 0) % 1000;
  // Rivals at the top of the all-time board stay strong, but nobody is unreachable in a week.
  const skill = 320 + (rival.accuracy - 55) * 14;
  return Math.round(skill + spread * 0.9);
}

/** Weekly league: eight competitors including the learner, promoted/relegated each week. */
export function leagueFor(xp: number) {
  const tier =
    xp > 30000 ? "Diamond" : xp > 15000 ? "Platinum" : xp > 6000 ? "Gold" : xp > 1500 ? "Silver" : "Bronze";
  return tier as "Diamond" | "Platinum" | "Gold" | "Silver" | "Bronze";
}

export const TIER_STYLE: Record<string, { text: string; ring: string; blurb: string }> = {
  Diamond: { text: "text-plasma-200", ring: "border-plasma-400/40", blurb: "Top 1% — promoted to the master board" },
  Platinum: { text: "text-ink-100", ring: "border-white/25", blurb: "Top 5% of active learners" },
  Gold: { text: "text-photon-300", ring: "border-photon-400/40", blurb: "Top 15% — one strong week from Platinum" },
  Silver: { text: "text-ink-300", ring: "border-white/15", blurb: "Consistent work; above the median" },
  Bronze: { text: "text-photon-500", ring: "border-photon-600/40", blurb: "Starting league — everyone begins here" },
};
