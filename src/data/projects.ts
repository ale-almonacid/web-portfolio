import type { TagName } from "@/data/tags"
import type {ToolName} from "@/data/tools"

// Desktop
import bg1 from "@/assets/bg/bg-1.png"
import bg2 from "@/assets/bg/bg-2.png"
import bg3 from "@/assets/bg/bg-3.png"

// Mobile
import bgMobile1 from "@/assets/bg/bg-mobile-1.png"
import bgMobile2 from "@/assets/bg/bg-mobile-2.png"
import bgMobile3 from "@/assets/bg/bg-mobile-3.png"

//ui mobile
import uiMobile1 from "@/assets/bg/ui-mobile-1.png"
import uiMobile2 from "@/assets/bg/ui-mobile-2.png"
import uiMobile3 from "@/assets/bg/ui-mobile-3.png"

// overview 
import overviewImg1 from "@/assets/overview-images/ov-img-1.png"
import overviewImg2 from "@/assets/overview-images/ov-img-2.png"
import overviewImg3 from "@/assets/overview-images/ov-img-3.png"



export type Project = {
  slug: string          // used in the URL: /projects/devsectool
  title: string
  subtitle: string
  summary: string
  timeline: string          // desktop
  timelineMobile: string  
  role: string              // desktop
  roleMobile: string
  toolsText: string[]
  toolsMobile: ToolName[]
  toolsDetails: ToolName[]
  bgImage?:string           // Desktop
  ovImage?:string  
  bgImageMobile?: string 
  uiImageMobile?: string       
  tags?: TagName[]         // tags
  darkBg?: boolean
  liveUrl?: string          // link to the live app
  livePassword?: string     // shown next to the live app button
}

export const projects: Project[] = [
  {
    slug: "devsectool",
    title: "DevSecTool",
    subtitle:"Banking Cybersecurity Web App. Built for a large German bank",
    summary: "As founding product designer, I owned the UX end to end, shaped the product concept and the design system. DevSecTool is a desktop Web App built to manage the bank’s security standards like ISO 27001 and internal policies like a checklist: compliance officers switch on the rules that apply, and implementation teams track each one to completion.",
    timeline: "2021 – 2025",
    timelineMobile: "2021–25",
    role: "Founding Product Designer",
    roleMobile: "Product Designer",
    toolsText: ["Figma", "Zeplin", "Jira", "Adobe"],
    toolsDetails: ["Figma", "Zeplin", "Jira", "Adobe CC"],
    toolsMobile: ["Figma", "Zeplin", "Jira", "Illustrator", "Photoshop", "InDesign"],
    bgImage: bg1,
    bgImageMobile: bgMobile1,
    uiImageMobile: uiMobile1,
    ovImage: overviewImg1,
    tags: ["B2B SaaS", "Design System", "0→1", "Fintech & Compliance"],
    darkBg: true,
  },
  {
    slug: "better-life",
    title: "BetterLife",
    subtitle:"Modular health habit tracker App",
    summary: "BetterLife is a modular health habit tracker, designed mobile-first and built in Flutter so one codebase ships to iOS, Android and web. As founding product designer, I shape the product direction, UX and brand with the developer-founder, and test quick AI-built prototypes with real users to iterate faster.",
    timeline: "2024 – present",
    timelineMobile: "2024–Now",
    role: "Founding Product Designer (part-time)",
    roleMobile: "Product Designer",
    toolsText: ["Figma", "Figma Make", "Claude", "Adobe"],
    toolsDetails: ["Figma", "Figma Make", "Claude", "Adobe CC"],
    toolsMobile: ["Figma", "Figma Make", "Claude","Illustrator", "Photoshop", "InDesign"],
    bgImage: bg2,
    bgImageMobile: bgMobile2,
    uiImageMobile: uiMobile2,
    ovImage: overviewImg2,
    tags: ["Mobile-first", "Cross-platform (iOS / Android / Web)", "0→1"],
    darkBg: true,
    liveUrl: "https://preview.betterlife.guide/",
    livePassword: "betterlife2026",
  },
  {
    slug: "itinote",
    title: "Itinote",
    subtitle:"Minimalist travel itinerary app (personal project)",
    summary: "Itinote is a personal experiment in design engineering, taking a product from Figma to React. I started it from a simple need: a minimalist itinerary app with no recommendations, promotions or noise, just the essentials. Along the way, I explored the connection between design and development, and how tokens, React theme context, reusable components and Storybook can bridge both perspectives.",
    timeline: "2026",
    timelineMobile: "2026",
    role: "Product Designer & Front-end Developer (solo) ",
    roleMobile: "Design Engineer",
    toolsText: ["Figma", "React (javaScript)", "Shadcn/ui", "Tailwind", "Storybook"],
    toolsDetails: ["Figma", "React", "JavaScript", "Shadcn", "Tailwind", "Storybook"],
    toolsMobile: ["Figma", "React", "JavaScript", "Tailwind", "Shadcn", "Storybook"],
    bgImage: bg3,
    bgImageMobile: bgMobile3,
    uiImageMobile: uiMobile3,
    ovImage: overviewImg3,
    tags: ["Design Engineering", "Design tokens", "React", "Storybook"],
    darkBg: false,
  },
]