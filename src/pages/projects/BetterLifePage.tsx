import Navbar from "@/components/Navbar"
import Footer from "@/components/Footer"

import ProjectHero from "@/components/ProjectHero"
import { projects } from "@/data/projects"
import CardCTA from "@/components/CardCTA"
import NextProjectCard from "@/components/NextProjectCard"
import { Separator } from "@/components/ui/separator"
import AuditAnnotations, { type AuditIssue } from "@/components/AuditAnnotations"

//icons
import { Swords } from 'lucide-react'

//images
import Workflow from "@/assets/betterlife-assets/workflow.svg"
import V1Screen from "@/assets/betterlife-assets/V1-screen.png"
import Image0401 from "@/assets/betterlife-assets/04-01.png"
import Image0402 from "@/assets/betterlife-assets/04-02.png"
import HierarchyV1 from "@/assets/betterlife-assets/Hierarchy-V1.png"
import HierarchyV2 from "@/assets/betterlife-assets/Hierarchy-V2.png"
import ChaptersV1 from "@/assets/betterlife-assets/chapters-V1.png"
import ChaptersV2 from "@/assets/betterlife-assets/chapters-V2.png"
import LanguageV1 from "@/assets/betterlife-assets/Language-V1.png"
import LanguageV2 from "@/assets/betterlife-assets/Language-V2.png"
import ReadMoreV1 from "@/assets/betterlife-assets/Read-more-V1.png"
import ReadMoreV2 from "@/assets/betterlife-assets/Read-more-V2.png"
import ScientificViewV1 from "@/assets/betterlife-assets/Scientific-view-V1.png"
import ScientificViewV2 from "@/assets/betterlife-assets/Scientific-view-V2.png"
import DesktopV1 from "@/assets/betterlife-assets/Desktop-browser-V1.png"
import DesktopV2 from "@/assets/betterlife-assets/Desktop-browser-V2.png"

import Responsiveness01 from "@/assets/betterlife-assets/Responsiveness-01.png"
import Responsiveness02 from "@/assets/betterlife-assets/Responsiveness-02.png"
import FinalVisuals from "@/assets/betterlife-assets/Final-visuals.png"


import BeforeAfterSlider from "@/components/BeforeAfterSlider"


// Image with a small "V1 (AI made)" / "V2 (redesign)" label in a top corner.
// `badgeSide` picks the corner: "left" (default) or "right".
type VersionImageProps = { src: string; label: string; badgeSide?: "left" | "right" }

function VersionImage({ src, label, badgeSide = "left" }: VersionImageProps) {
  return (
    <div className="relative">
      <img src={src} alt="" className="w-full rounded-lg" />
      <span className={`pointer-events-none absolute top-3 ${badgeSide === "left" ? "left-3 lg:left-4" : "right-3 lg:right-4"} rounded-md border border-white/20 bg-black/60 px-2 py-1 text-xs text-white backdrop-blur-sm lg:top-4`}>
        {label}
      </span>
    </div>
  )
}

const auditIssues: AuditIssue[] = [
  {
    title: "Chapter selection gets lost",
    description: "Low contrast and its position make it easy to miss, and the horizontal scroll hides the chapter number.",
    dot: { x: 10.7, y: 14.3 },
    labelTop: 175,
    labelWidth: 238,
    bend: { x: 423, y: 124.5 },
    mobile: { placement: "bottom", align: "start" },
  },
  {
    title: "Incorrect image ratio",
    description: "The incorrect image ratio made the pictures hard to understand. Making it bigger in this layout would have pushed more content below the fold.",
    dot: { x: 83.4, y: 48.2 },
    labelTop: 280,
    labelWidth: 300,
    mobile: { placement: "top", align: "end" },
  },
  {
    title: "Audio button hidden on scroll",
    description: "The \"Read aloud\" button scrolls out of view, so users have to scroll back up to stop the audio. There's also no pause: pressing it again restarts the audio.",
    dot: { x: 31.3, y: 68.2 },
    labelTop: 385,
    labelWidth: 287,
    mobile: { placement: "top", align: "center", y: 63.5 },
  },
  {
    title: "Unclear buttons (icons without labels)",
    description: "These icons set the language level (easy, standard or scientific), but icons alone don't make that clear.",
    dot: { x: 36.4, y: 86 },
    labelTop: 490,
    labelWidth: 283,
    mobile: { placement: "bottom", align: "center", y: 87 },
  },
]

const outcomeStats = [
  { value: "10/12", label: "10 of 12 testers completed the first chapter" },
  { value: "11/12", label: "11 of 12 testers preferred the V2 design" },
  { value: "7/12", label: "7 of 12 testers interacted with the side navigation" },
  { value: "5", label: "5 issues from the UX audit were fixed" },
]

function BetterLifePage() {

  const project = projects.find((p) => p.slug === "better-life")
   if (!project) return null

  return (
    <div id="Page container">
      <Navbar/>

        {/* Hero */}
       <ProjectHero project={project}>
        BetterLife is a cross-platform modular health habit tracker built with Flutter. As the founding product designer, I work closely with the developer-founder to <span className="font-semibold">shape the product direction</span>, define features, and lead UX/UI and brand development. Working within an AI-assisted workflow, <span className="font-semibold">I audit AI-generated prototypes</span>, identify usability issues and inconsistencies, eliminate generic or unnecessary design elements, and refine the experience through considered design decisions and <span className="font-semibold">feedback from early testers</span>.
      </ProjectHero>

      {/* section 01 */}
      <section id="01" className="mx-auto flex w-full flex-col max-w-[1920px]   justify-between px-[5vw] xl:px-36">

        <Separator></Separator>

        <div id="content-wrapper" className=" flex flex-col gap-12 pt-16 pb-22 items-center">

        <div className="flex flex-col gap-1">

          <p className="text-5xl text-secondary pb-2">01.</p>
          <h2 className="text-xl">Context</h2>
          <h3 className="text-sm font-medium lg:text-base">AI-assisted workflow</h3>
          <p className="text-sm/6 text-muted-foreground lg:text-[16px]/6.5">At Arlt Labs we build with an AI-assisted workflow: brainstorming, specs, AI prototype, design audit, iteration and user testing, in fast cycles. Instead of starting from a blank page, I audit each prototype, then use Figma MCP to turn it into editable layers and explore better solutions. AI speeds up the early flows, and I focus on refinement and usability.</p>
        </div>

        {/* Fixed light background (not a theme token) so the diagram's dark
            text stays readable in dark mode too. */}
        <div className="flex w-full justify-center rounded-lg bg-bluegray-50 px-4 py-8 lg:py-12">
          <img src={Workflow} alt="" className="w-full max-w-[795px]" />
        </div>

        </div>

      </section>

      {/* section 02 */}
      <section id="02" className="mx-auto flex w-full flex-col max-w-[1920px]   justify-between px-[5vw] xl:px-36">

        <Separator></Separator>

        <div id="content-wrapper" className=" flex flex-col gap-12 pt-16 pb-22 items-center">

        <div className="flex flex-col gap-1">

          <p className="text-5xl text-secondary pb-2">02.</p>
          <h2 className="text-xl">Problem: Low engagement in the learning module</h2>
          <p className="text-sm/6 text-muted-foreground lg:text-[16px]/6.5">BetterLife started as a fasting app and later expanded into other habits. Because fasting comes with many misconceptions, we added a <span className="font-semibold">learning module</span> in V1 to debunk common myths with science-backed content and encourage users to try fasting safely. But <span className="font-semibold">engagement was low</span>: many users dropped off in the first chapter. Experienced fasters skipped it, and newcomers lost interest because of how much they had to read.</p>
        </div>

        <div id="CTA-challenge" className="dark p-4 bg-bluegray-900 rounded-md flex flex-col gap-2 w-full">
          <Swords className="text-sky-accent"></Swords>

          <div className="flex flex-col gap-1">

          <div className="flex flex-col gap-1">
          <h2 className="text-xl text-foreground">My challenge</h2>
          <h3 className="text-sm font-medium text-foreground lg:text-base">A lot of content: how do we keep users reading?</h3>
          </div>
          <p className="text-sm/6 text-muted-foreground lg:text-[16px]/6.5">Holding attention for long-form educational content is hard, especially on a topic users weren't interested in yet. I had to find ways to grab their attention, build trust in the content, and encourage users to share it, while working with a large amount of dense material.</p>
          </div>

        </div>

        </div>

      </section>

      {/* section 03 */}
      <section id="03" className="mx-auto flex w-full flex-col max-w-[1920px]   justify-between px-[5vw] xl:px-36">

        <Separator></Separator>

        <div id="content-wrapper" className=" flex flex-col gap-12 pt-16 pb-22 items-center">

        <div className="flex flex-col gap-1">

          <p className="text-5xl text-secondary pb-2">03.</p>
          <h2 className="text-xl">Audit</h2>
          <p className="text-sm/6 text-muted-foreground lg:text-[16px]/6.5">The V1 UI was fully AI-generated from our specs. It delivered the planned features, such as read-aloud audio and a choice of language level (easy, standard or scientific). But it had a noticeably AI-generated look, which can hurt trust, and several usability issues. Both showed in how first users used it and help explain the low engagement.</p>
        </div>

        <AuditAnnotations
          image={V1Screen}
          imageAlt="BetterLife V1 learning screen, generated with AI"
          badge="V1 (AI made)"
          summaryTitle={<>Overall look & feel is <span className="text-[#e6524c]">cramped</span> and generic</>}
          summaryText="Inconsistent colours, buttons and icons, weak hierarchy and no optical alignment made it look unprofessional. On top of that, I found these UX issues:"
          issues={auditIssues}
        />

        </div>

      </section>

      {/* section 04 */}
      <section id="04" className="mx-auto flex w-full flex-col max-w-[1920px]   justify-between px-[5vw] xl:px-36">

        <Separator></Separator>

        <div id="content-wrapper" className=" flex flex-col gap-12 pt-16 pb-22 items-center">

        <div className="flex flex-col gap-1">

          <p className="text-5xl text-secondary pb-2">04.</p>
          <h2 className="text-xl">Solution: redesign (V2)</h2>
          <p className="text-sm/6 text-muted-foreground lg:text-[16px]/6.5">I <span className="font-semibold">fully redesigned V2</span> to give it a cleaner look, <span className="font-semibold">fix the UX issues from the audit</span>, and make the experience more engaging. I took inspiration from <span className="font-semibold">familiar social media patterns</span> and turned the audio and written content into <span className="font-semibold">short, video-like chapters with captions</span> to follow along. I also added a <span className="font-semibold">progress bar</span>, <span className="font-semibold">autoplay to the next chapter</span> after 10 seconds, and a <span className="font-semibold">side menu</span> to open the full text, chapters, sources and sharing. It all feels <span className="font-semibold">native to mobile</span> and to how people already consume content.</p>
        </div>

        {/* V1 vs V2 */}
        <div className="grid w-full gap-6 md:grid-cols-2">
          <VersionImage src={Image0401} label="V1 (AI made)" />
          <VersionImage src={Image0402} label="V2 (redesign)" />
        </div>

        <Separator></Separator>

        {/* row 1: image left, text right (text first on mobile) */}
        <div id="columns1" className="flex w-full flex-col-reverse items-center gap-8 lg:flex-row lg:gap-16">
          <div className="w-full lg:w-1/2">
            <div className="flex flex-col gap-3">
              <VersionImage src={HierarchyV1} label="V1 (AI made)" badgeSide="right" />
              <VersionImage src={HierarchyV2} label="V2 (redesign)" badgeSide="right" />
            </div>
          </div>
          <div className="flex flex-col gap-1 lg:w-1/2">
            <h3 className="text-sm font-medium lg:text-base">Hierarchy and functionality</h3>
            <p className="text-sm/6 text-muted-foreground lg:text-[16px]/6.5">In V2, the <span className="font-semibold">full-bleed image</span> becomes the protagonist, creating a more immersive visual experience. All chapter information has been moved below it, with a <span className="font-semibold">clear typographic hierarchy</span> and a dark overlay ensuring readability across interchangeable images. Additionally, a draggable progress bar has been introduced, while the “Read More” and “Next” <span className="font-semibold">buttons remain fixed and always visible</span>, improving navigation, usability and the overall user experience.</p>
          </div>
        </div>

        {/* row 2: text left, image right (text first on mobile) */}
        <div id="columns2" className="flex w-full flex-col items-center gap-8 lg:flex-row lg:gap-16">
          <div className="flex flex-col gap-1 lg:w-1/2">
            <h3 className="text-sm font-medium lg:text-base">Dedicated screen for picking the chapters</h3>
            <p className="text-sm/6 text-muted-foreground lg:text-[16px]/6.5">In V1, chapter navigation was a row of low-contrast dots squeezed into the top bar, with no chapter names and an unclear current position. In V2 it moved to a <span className="font-semibold">dedicated Chapters screen</span>, opened from the side menu. Chapters are <span className="font-semibold">listed by name and grouped into sections</span>, so users can see the full structure of the content and jump straight to any chapter. The current chapter is highlighted, which makes it easy to keep track of progress.</p>
          </div>
          <div className="w-full lg:w-1/2">
            <div className="flex flex-col gap-3">
              <VersionImage src={ChaptersV1} label="V1 (AI made)" badgeSide="right" />
              <VersionImage src={ChaptersV2} label="V2 (redesign)" badgeSide="right" />
            </div>
          </div>
        </div>

        {/* row 3: image left, text right (text first on mobile) */}
        <div id="columns3" className="flex w-full flex-col-reverse items-center gap-8 lg:flex-row lg:gap-16">
          <div className="w-full lg:w-1/2">
            <div className="flex flex-col gap-3">
              <VersionImage src={LanguageV1} label="V1 (AI made)" badgeSide="right" />
              <VersionImage src={LanguageV2} label="V2 (redesign)" badgeSide="right" />
            </div>
          </div>
          <div className="flex flex-col gap-1 lg:w-1/2">
            <h3 className="text-sm font-medium lg:text-base">Language settings, clearly labelled</h3>
            <p className="text-sm/6 text-muted-foreground lg:text-[16px]/6.5">In V1, the reading level was set with ambiguous icons (a face, a book and a flask) placed among the navigation buttons at the bottom, while language selection sat separately at the top. In V2 I <span className="font-semibold">grouped all language settings in a single top bar</span>. The icons became a <span className="font-semibold">labelled segmented control (Simple, Standard, Scientific)</span>, so users understand each option at a glance, and a <span className="font-semibold">translate button</span> sits right beside it. Related controls now live together, which reduces cognitive load and makes the settings easier to discover.</p>
          </div>
        </div>

        <Separator></Separator>

        {/* two views side by side */}
        <div className="grid w-full gap-12 md:grid-cols-2 md:gap-6">
          <div className="flex flex-col gap-4">
            <div className="flex flex-col gap-1">
              <h3 className="text-sm font-medium lg:text-base">Read more view</h3>
              <p className="text-sm/6 text-muted-foreground lg:text-[16px]/6.5">The title and reading-level settings are more compact and stay fixed on scroll, so users can switch level or pause the audio without scrolling back up.</p>
            </div>
            <BeforeAfterSlider
  before={ReadMoreV1}
  after={ReadMoreV2}
  beforeAlt="Read more view in V1"
  afterAlt="Read more view in V2"
  beforeLabel="V1 (AI made)"
  afterLabel="V2 (redesign)"
  className="aspect-[4/5] md:aspect-auto"
  autoPlay
/>
          </div>
          <div className="flex flex-col gap-4">
            <div className="flex flex-col gap-1">
              <h3 className="text-sm font-medium lg:text-base">Scientific evidence view</h3>
              <p className="text-sm/6 text-muted-foreground lg:text-[16px]/6.5">In V1 the sources were buried at the bottom of a long scroll. In V2 they have a dedicated Evidence page, one tap away from the side menu.</p>
            </div>
            <BeforeAfterSlider
  before={ScientificViewV1}
  after={ScientificViewV2}
  beforeAlt="Read more view in V1"
  afterAlt="Read more view in V2"
  beforeLabel="V1 (AI made)"
  afterLabel="V2 (redesign)"
  className="aspect-[4/5] md:aspect-auto"
  autoPlay
  autoPlayDelay={2600}
/>
          </div>
        </div>

        </div>

      </section>

      {/* section 05 */}
      <section id="05" className="mx-auto flex w-full flex-col max-w-[1920px]   justify-between px-[5vw] xl:px-36">

        <Separator></Separator>

        <div id="content-wrapper" className=" flex flex-col gap-12 pt-16 pb-22 items-center">

        <div className="flex flex-col gap-1">

          <p className="text-5xl text-secondary pb-2">05.</p>
          <h2 className="text-xl">Responsiveness: From mobile to desktop</h2>
          <p className="text-sm/6 text-muted-foreground lg:text-[16px]/6.5">As the web app is primarily designed for mobile use, the initial design approach focused on a <span className="font-semibold">mobile-first experience</span>. Once the mobile layouts were established, I designed an <span className="font-semibold">adapted desktop version</span>. While the overall structure remained consistent, I adjusted certain elements and their positioning to make better use of the wider screen space and ensure a balanced experience across devices.</p>
        </div>

        <div className="flex w-full flex-col gap-4">
          <img src={Responsiveness01} alt="" className="aspect-[4/3] w-full rounded-lg object-cover md:aspect-auto" />
          <img src={Responsiveness02} alt="" className="aspect-[4/3] w-full rounded-lg object-cover md:aspect-auto" />
        </div>

        <div className="flex w-full flex-col gap-1">
          <h3 className="text-sm font-medium lg:text-base">Improvements from V1</h3>
          <p className="text-sm/6 text-muted-foreground lg:text-[16px]/6.5">In V1 the desktop version defaulted into an enlarged version of the mobile view, with narrow, centred content that left much of the screen space unused. Therefore, I designed V2 to take better advantage of the wider viewport. Larger visuals and improved positioning create a more balanced, immersive and purpose-built desktop experience.</p>
        </div>

        <BeforeAfterSlider
  before={DesktopV1}
  after={DesktopV2}
  beforeAlt="Desktop version of V1"
  afterAlt="Desktop version of V2"
  beforeLabel="V1 (AI made)"
  afterLabel="V2 (redesign)"
  // transparent images on a green background: square on mobile,
  // the original wide ratio from md up
  className="aspect-square bg-[#274E43] md:aspect-[2062/1050]"
  imageClassName="object-contain p-4 md:p-8 lg:p-12"
  autoPlay
/>

        </div>

      </section>

      {/* section 06 */}
      <section id="06" className="mx-auto flex w-full flex-col max-w-[1920px]   justify-between px-[5vw] xl:px-36">

        <Separator></Separator>

        <div id="content-wrapper" className=" flex flex-col gap-12 pt-16 pb-22 items-center">

        <div className="flex flex-col gap-1">

          <p className="text-5xl text-secondary pb-2">06.</p>
          <h2 className="text-xl">Outcome</h2>
          <p className="text-sm/6 text-muted-foreground lg:text-[16px]/6.5">We tested both versions with 12 users. With V1, only 2 of 12 finished the first chapter, even though most said they found the topic interesting. With V2, 10 of 12 completed it, and 11 of 12 preferred the new design. One tester said he listened to it like an audiobook while driving, without touching the screen, which confirmed autoplay as a key decision.</p>
        </div>

        <ul className="grid w-full grid-cols-2 gap-4 lg:grid-cols-4 lg:gap-6">
          {outcomeStats.map((stat) => (
            <li key={stat.label} className="flex flex-col gap-2 rounded-lg bg-card p-5">
              <p className="text-3xl tracking-[-.03em]">{stat.value}</p>
              <p className="text-xs/5 text-muted-foreground lg:text-sm">{stat.label}</p>
            </li>
          ))}
        </ul>

        <img src={FinalVisuals} alt="" className="aspect-square w-full rounded-lg object-cover md:aspect-auto" />

        <div className="w-full flex flex-col gap-4">
        <h3 className="text-xl">Thanks for reading!</h3>
        </div>

        </div>

      </section>

        {/* cta-section */}
      <section id="cta-section" className="mx-auto pb-24 xl:pb-28 px-[5vw] xl:px-36 max-w-[1920px]">

        <div className="grid gap-10 md:grid-cols-2 px-[5vw] xl:px-24">
        <CardCTA
    eyebrow="View About Me"
    title="Read my story"
    description="I’m a Colombian Product Designer based in Berlin, trained in Milan. 5+ years designing B2B SaaS products at startups, from first sketch to design system. Now also building them in React."
    tags="Product design · Design systems · Front-end (React)"
    to="/about-me"
  />
    <NextProjectCard currentSlug={project.slug} />
</div>

      </section>

      {/* Footer */}
      <Footer></Footer>


    </div>
  )
}

export default BetterLifePage
