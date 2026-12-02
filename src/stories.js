// The keys are the legacy desk and story objects; their content now comes from Rahul's Figma portfolio (rb-portfolio).
export const stories = {
  vr: {
    name: 'Linq50', object: 'The brand board', category: 'Logo design', title: 'Unlock the possibilities.',
    description: 'The Linq50 logo features a UK map-inspired design, symbolizing connectivity and collaboration.', color: 'blue', role: 'Logo designer', organization: 'Linq50',
    summary: 'A UK map-inspired logo symbolizing connectivity and collaboration.',
    metrics: [['5', 'Colours in the palette'], ['Kinn', 'Brand typeface']],
    sections: [
      ['The idea', 'A UK map-inspired design, symbolizing connectivity and collaboration.'],
      ['The approach', 'It combines simplicity with modern aesthetics.'],
      ['The result', 'A mark reflecting innovation, unity, and the brand\'s focus on fostering meaningful global partnerships.'],
    ],
  },
  store: {
    name: 'BlockBolt Dashboard', object: 'The project folder', category: 'Dashboard design', title: 'End-to-end UI/UX for a secure blockchain-powered platform.',
    description: 'The BlockBolt Merchant Dashboard is a user-friendly platform designed for merchants to manage transactions, track analytics, and streamline operations.',
    summary: 'A merchant dashboard for a decentralized payment protocol, designed end to end.',
    color: 'blue', role: 'Solo UI/UX designer', organization: 'BlockBolt',
    metrics: [['9', 'Merchant modules designed'], ['March 2024', 'Project start, ongoing']],
    sections: [
      ['The problem', 'Many businesses face challenges integrating cryptocurrency payments due to complex processes and lack of easy-to-use tools, and both businesses and consumers are wary of the security risks involved in handling digital currencies.'],
      ['What I did', 'I led the entire design process: stakeholder interviews and user research, a user persona and empathy map, user flows and information architecture, then typography, colours and layouts.'],
      ['The result', 'A clean, intuitive interface that enhances trust and ensures a seamless experience, with easy onboarding, real-time tracking, and strong security.'],
    ],
  },
  copilot: {
    name: 'BlockBolt App', object: 'The pinned print', category: 'App design', title: 'Payment simplified, decentralized.',
    description: 'The BlockBolt App is a secure and user-friendly platform for managing digital transactions.', color: 'green', role: 'UI/UX designer', organization: 'BlockBolt',
    summary: 'A streamlined app for smooth navigation, quick payments and real-time updates.',
    metrics: [['3', 'Screens in the payment process'], ['2', 'Ways in: create or import a wallet']],
    sections: [
      ['The problem', 'Consumers struggle to find secure, reliable, and user-friendly platforms for making crypto payments in daily transactions.'],
      ['What I did', 'I focused on designing a streamlined interface that ensures smooth navigation, quick payment processing, and real-time updates.'],
      ['The result', 'An efficient and modern experience, from the splash screen to a successful transaction.'],
    ],
  },
  hello: {
    name: 'Blockbolt & PocketPay', object: 'The campaign wall', category: 'Social media design', title: 'Bold visuals for a tech-savvy audience.',
    description: 'I designed bold, engaging social media visuals for Blockbolt & PocketPay, highlighting their secure and seamless payment solutions.', color: 'red', role: 'Social media designer', organization: 'Blockbolt & PocketPay',
    summary: 'Social media designs built on clear messaging and strong visuals.',
    metrics: [['2', 'Brands'], ['5', 'Campaign posts in this selection']],
    sections: [
      ['The brief', 'Highlight secure and seamless payment solutions.'],
      ['What I did', 'I designed campaign posts for Blockbolt NFTs and for PocketPay.'],
      ['The result', 'Designs focused on clear messaging and strong visuals to resonate with a tech-savvy audience.'],
    ],
  },
  notebook: {
    name: 'Working notebook', object: 'The open notebook', category: 'Design practice', title: 'A thought, made tangible.',
    description: 'How I move from understanding a problem, to shaping the design, to shipping it.',
    color: 'blue', pages: [
      { title: 'Understand', text: 'I start with the problem, not the screen. I get clear on the business goal with stakeholders, audit what already exists, study how competitors handle it, and turn it into a few hypotheses and success measures the whole team can hold me to.', items: ['Stakeholder alignment', 'UX audits', 'Competitor analysis', 'Personas & journey mapping', 'Usability testing'] },
      { title: 'Shape', text: 'Structure comes before style. I work out the information architecture and flows, find the pattern that repeats across the product, and design the system around it. High-fidelity UI comes last, built from components that make the next feature cheaper than the last.', items: ['Information architecture & user flows', 'Design systems', 'Interaction & visual design', 'Responsive & mobile-first layouts', 'Accessible design'] },
      { title: 'Prototype & ship', text: 'Design isn’t done until it ships. I vibe-code working prototypes with Claude, so we test real interactions before committing engineering time. Then I hand off specs with every state covered and review builds until what launches matches what we designed.', items: ['Vibe coding with Claude', 'Working prototypes', 'Developer handoff & design QA', 'Cross-functional collaboration'] },
    ],
  },
  about: {
    name: 'Behind the work', object: 'The blue frame', category: 'About Rahul', title: 'Hi, I’m Rahul.',
    description: 'I’m a product designer who likes the messy products: the ones with years of features, many user types, and rules most people never see. I find the structure underneath and design from there.', color: 'blue',
    sections: [
      ['Where I started', 'I grew up in Balaghat, Madhya Pradesh, and studied Computer Science & Engineering in Bhopal. I came to design through engineering, which is why I still think about how a screen gets built while I’m designing it.'],
      ['What I do', 'I’ve spent 5+ years designing SaaS platforms, dashboards, admin tools, mobile apps and websites. My best work is on products with a lot going on: a 14-year-old web-to-print editor that sold four kinds of products in four different ways, or a payments dashboard for merchants who’d never touched crypto. In both, the job was the same: find what repeats, design it once, and make it obvious.'],
      ['How I work', 'I own the work end to end: audit and research, flows and wireframes, UI and design systems, then reviewing builds with developers until launch. I know how front ends get built and prototype in code with Claude, so what I hand over is something engineers can build without guessing.'],
      ['Where AI fits', 'Claude is part of my daily workflow. I use it to explore more directions than I could sketch by hand, and to vibe-code a concept into a working prototype in hours instead of days. I’m not a front-end developer: Claude writes most of the code while I direct the design. It doesn’t replace the design judgment. It shortens the distance between an idea and something real enough to test. On the DesignO admin I used it from the first UI audit to the working prototype, and I built this site the same way, with Claude as my pair-programmer.'],
      ['What I’m looking for', 'A product team where design has a seat in decisions, the problems are real, and I can take ownership from the first question to launch. I’m open to Senior UI/UX and Product Designer roles. I’m based in Ahmedabad, can join immediately and will work from anywhere, remote or on-site.'],
      ['Design’N’Buy', 'UI/UX & Product Designer, March 2025 to now. I led the end-to-end redesign of DesignO, the company’s 14-year-old flagship editor: from audit to launch in March 2026, including the shared editor shell, the design system and the mobile experience. Then I redesigned the admin behind it, from UI audit to working prototype, in 1.5 months. I also shape product direction and UX across Design’N’Buy’s web-to-print products.'],
      ['MCS Ventures', 'UI/UX Designer, December 2022 to March 2025. I designed mobile apps, dashboards and websites from flows to final UI, including BlockBolt’s nine-module merchant dashboard as its only designer. I also worked with developers on responsive front ends in HTML and CSS, which taught me to design for the build.'],
      ['iCONEX India', 'Web Designer, November 2021 to November 2022. I designed websites, campaign assets and brand visuals, and helped with front-end development. It was my first time seeing a design survive (or not) contact with code.'],
      ['Education', 'B.Tech (Computer Science & Engineering), RGPV University, Bhopal, 2017 to 2021.'],
    ],
  },
  explore: {
    name: 'Beyond the brief', object: 'The telescope', category: 'Personal interests', title: 'There is always more to see.',
    description: 'A few things that keep me curious outside the work.', color: 'green',
    sections: [
      ['Photography', 'Chasing light with a camera trains me to notice framing, contrast and the small moments people miss, the same eye I bring to a layout.'],
      ['Guitar', 'Hours of practice for one clean riff. Guitar taught me that rhythm, repetition and patience are what make anything feel effortless.'],
      ['Travel', 'New places mean new signage, new apps and new habits. Watching how strangers find their way is free usability research.'],
    ],
  },
}

export function storyMarkup(id, { headingId = 'story-title', title } = {}) {
  const story = stories[id]
  if (!story) return ''
  const metrics = story.metrics?.map(([value, label]) => `<div><strong>${value}</strong><span>${label}</span></div>`).join('') || ''
  const sections = story.sections?.map(([heading, paragraph]) => `<section class="story-section"><h3>${heading}</h3><p>${paragraph}</p></section>`).join('') || ''
  const notebook = story.pages ? `<div class="notebook-reader"><div class="notebook-tabs" role="tablist" aria-label="Notebook pages">${story.pages.map((page, index) => `<button type="button" role="tab" id="notebook-tab-${index}" aria-controls="notebook-panel-${index}" aria-selected="${index === 0}" tabindex="${index === 0 ? 0 : -1}" data-notebook-page="${index}">${page.title}</button>`).join('')}</div>${story.pages.map((page, index) => `<section class="notebook-page" id="notebook-panel-${index}" role="tabpanel" aria-labelledby="notebook-tab-${index}" tabindex="0" ${index ? 'hidden' : ''}><h3>${page.title}</h3><p>${page.text}</p><ul>${page.items.map((item) => `<li>${item}</li>`).join('')}</ul></section>`).join('')}</div>` : ''
  return `<div class="story-heading"><p class="story-category">${story.category}</p><h2 id="${headingId}" tabindex="-1">${title || story.title}</h2><p class="story-description">${story.description}</p></div>${story.role ? `<dl class="story-meta"><div><dt>My role</dt><dd>${story.role}</dd></div><div><dt>Company</dt><dd>${story.organization}</dd></div></dl>` : ''}${metrics ? `<div class="story-metrics">${metrics}</div>` : ''}${notebook}${sections}<div class="story-contact"><a href="mailto:work.rahulbajpai@gmail.com">Email Rahul <i data-lucide="arrow-up-right" aria-hidden="true"></i></a></div>`
}