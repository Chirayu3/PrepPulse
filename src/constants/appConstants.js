/* Centralized route paths so we never hardcode URL strings across files */
export const ROUTES = {
    HOME: "/",
    PROBLEMS: "/problems",
    PRACTICE: "/practice",
    PRACTICE_DETAIL: "/practice/:slug",
    FUNDAMENTALS: "/fundamentals",
    REVISION: "/revision",
    AUTH: "/auth"
};

/* Shared Tailwind styles for Easy / Medium / Hard badges */
export const DIFFICULTY_STYLES = {
    Easy: "bg-emerald-500/10 text-emerald-400 border-emerald-500/30",
    Medium: "bg-amber-500/10 text-amber-400 border-amber-500/30",
    Hard: "bg-rose-500/10 text-rose-400 border-rose-500/30"
};

export const DIFFICULTY_OPTIONS = [
    "Easy",
    "Medium",
    "Hard"
];

export const PLATFORMS = [
    "LeetCode",
    "GFG",
    "HackerRank",
    "Codeforces",
    "Other"
];

/* Open/Closed Principle: add a new platform here without touching UI components */
export const PLATFORM_DOMAINS = {
    "leetcode.com": "LeetCode",
    "geeksforgeeks.org": "GFG",
    "practice.geeksforgeeks.org": "GFG",
    "hackerrank.com": "HackerRank",
    "codeforces.com": "Codeforces"
};