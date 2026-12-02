// The CV's words, shared by the PDF (resume.html) and Word (.docx) builds in build-resume.mjs.
// Kept to one column, standard section names and plain text so applicant tracking systems read it cleanly.
export const resume = {
  name: 'Rahul Bajpai',
  title: 'Product Designer (UI/UX)',
  details: ['Ahmedabad, India', 'Immediate joiner', 'Open to remote and relocation'],
  contact: [
    { text: '+91 9589424837', href: 'tel:+919589424837' },
    { text: 'work.rahulbajpai@gmail.com', href: 'mailto:work.rahulbajpai@gmail.com' },
    { text: 'rahulbajpai.vercel.app', href: 'https://rahulbajpai.vercel.app/' },
    { text: 'linkedin.com/in/rahulbajpai-uxdesigner', href: 'https://in.linkedin.com/in/rahulbajpai-uxdesigner' },
  ],
  summary: 'Product designer with 5+ years designing SaaS platforms, dashboards, admin panels, mobile apps and websites. Led the end-to-end redesign of DesignO, Design’N’Buy’s 14-year-old web-to-print editor, from audit to launch in 10 months, after which support tickets fell 30%. Uses AI daily, working with Claude and Claude Code on UI audits, design exploration, Figma builds and vibe-coded working prototypes; this took the DesignO admin from brainstorm to build in 1.5 months. Strong in information architecture, design systems and complex workflows, with working knowledge of HTML and CSS.',
  skills: [
    ['Product & UX', 'Product design, UI/UX design, Information architecture, User flows, Interaction design, Design systems, Dashboards & admin panels, Complex workflows, UX audits, Competitor analysis, Usability testing, Accessible design, Responsive & mobile design'],
    ['AI-assisted design', 'Claude, Claude Code, AI prototyping (vibe coding), AI-assisted UI audits, AI design exploration, Working prototypes in code'],
    ['Tools', 'Figma, Adobe Illustrator, Adobe Photoshop, Jira'],
    ['Development', 'HTML, CSS, Responsive web, WordPress theming'],
    ['Visual', 'Branding, Marketing design'],
  ],
  experience: [
    {
      role: 'UI/UX & Product Designer',
      company: 'Design’N’Buy',
      dates: 'Mar 2025 - Present',
      bullets: [
        'Led the end-to-end UX and UI redesign of DesignO, the company’s 14-year-old flagship web-to-print editor, from audit to launch in 10 months (May 2025 – Mar 2026); support tickets fell 30% in the first three months after launch.',
        'Replaced product-by-product workflows with one editor shell for merchandise, printing, packaging and photo books, so each new product type became configuration work instead of a new interface.',
        'Designed live pricing beside the design, on-canvas print guides (safe, cut, bleed) and a shared 2D/3D preview; built the design system and responsive layouts, including a mobile-first editor with keyboard support, screen-reader labels and touch-sized controls.',
        'Redesigned the DesignO admin (6 modules, 115+ screens and states) with Claude across the UI audit, layout options, Figma build and a working prototype; brainstorm to build in 1.5 months with one developer and one QA engineer, launching soon.',
        'Shaped product direction with the director and stakeholders, and reviewed builds with developers through launch.',
      ],
    },
    {
      role: 'UI/UX Designer',
      company: 'MCS Ventures',
      dates: 'Dec 2022 - Mar 2025',
      bullets: [
        'Sole designer of BlockBolt’s merchant dashboard (Mar 2024 – Mar 2025): research, proto-persona, information architecture and nine modules covering payments, invoicing, POS, paylinks and multi-chain orders on ICP, Solana and Sui.',
        'Designed the BlockBolt Wallet onboarding and payment flow for iOS and Android on Sui, shipped in 2024.',
        'Designed mobile apps, websites and dashboards from user flows and wireframes to high-fidelity UI, and worked with developers on responsive HTML and CSS front ends.',
        'Produced social and marketing design for BlockBolt and PocketPay within brand guidelines, and styled WordPress sites with developers.',
      ],
    },
    {
      role: 'Web Designer',
      company: 'iCONEX India',
      dates: 'Nov 2021 - Nov 2022',
      bullets: [
        'Designed website layouts, campaign assets and brand visuals for digital marketing, and supported front-end development and UI improvements.',
      ],
    },
  ],
  education: { degree: 'B.Tech, Computer Science & Engineering', school: 'RGPV University, Bhopal', dates: '2017 - 2021' },
}
