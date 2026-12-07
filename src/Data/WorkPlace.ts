export interface WorkExperience {
    id: number;
    company: string;
    site: string;
    position: string;
    mainImage: string;
    startDate: string;
    endDate?: string;
    responsibilities: string[];
    techs?: string[];
    location?: string;
}
import mainAlaanMed from "../assets/alaanMed/mainAlaanMed.png"
import mainalanbin from "../assets/alanbin/alanbin.png"
import mainOstadNegar from "../assets/ostadnegar/ostadnegar.png"



export const workExperience: WorkExperience[] = [
    {
        id: 1,
        company: "AlaanMed",
        site: "https://alaanmed.com/",
        position: "Intern Front-end Developer",
        mainImage: mainAlaanMed,
        startDate: "(2025-8)",
        endDate: "(2025-10)",
        responsibilities: [
            "Implemented full form validation across all admin panel forms using React Hook Form and Zod (previously had no validation).",
            "Developed a new management page for the video call feature.",
            "Refactored over 12 pages of the admin panel to improve code structure and maintainability.",
        ],
        techs: ["React", "TypeScript", "TailwindCSS", "Vite", "GraphQl", "React Hook Form", "Zod",],
        location: "Remote - Duba,U.A.E",
    },
    {
        id: 2,
        company: "AlanBin",
        site: "https://alanbin.com/",
        position: "Full-stack Developer",
        mainImage: mainalanbin,
        startDate: "(2025-12)",
        endDate: "(Present)",
        responsibilities: [
            "Built a streaming platform for Iranian movies, series and live TV with Next.js (App Router) and a Node.js/Express + MongoDB backend.",
            "Developed the admin panel for managing movies, series, episodes, users and content requests, including importing episodes from storage with automatic MKV-to-MP4 conversion (FFmpeg).",
            "Implemented live TV playback with HLS (hls.js) behind an authenticated Nginx proxy with caching and backup stream sources.",
            "Made the site installable as a PWA and improved responsive layouts across mobile, tablet and desktop.",
            "Deployed and maintain the production stack on a Linux VPS (Nginx, PM2, SSL, mounted cloud storage).",
        ],
        techs: ["Next.js", "React", "TypeScript", "TailwindCSS", "Node.js", "Express", "MongoDB", "Mongoose", "HLS", "Nginx", "PM2",],
        location: "Remote - Germany",
    },
    {
        id: 3,
        company: "OstadNegar",
        site: "https://ostadnegar.ir/",
        position: "Full-stack Developer",
        mainImage: mainOstadNegar,
        startDate: "(2026-05)",
        endDate: "(Present)",
        responsibilities: [
            "Designed and built a bilingual (Persian RTL / English) SaaS for language teachers to manage classes, students, weekly schedules, lesson reports and homework, using Next.js (App Router) and next-intl.",
            "Developed the Node.js/Express + SQLite backend with session-based auth, SMS OTP sign-up and password reset, input validation with Zod and an automated API test suite.",
            "Implemented paid subscriptions with an online payment gateway and an admin panel for managing users, plans and payments.",
            "Built a mobile-first dashboard with a bottom navigation bar, global search, quick lesson reports, dark mode and Motion animations.",
            "Made the app installable as a PWA (offline fallback, Android install prompt and iOS install guide) and deployed it on a Linux VPS with Nginx and PM2.",
        ],
        techs: ["Next.js", "React", "TypeScript", "TailwindCSS", "next-intl", "Motion", "Node.js", "Express", "SQLite", "Zod", "PWA", "Nginx", "PM2",],
        location: "Remote - Iran",
    },

];