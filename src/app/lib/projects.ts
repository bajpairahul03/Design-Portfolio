import type { ProjectId } from './routes.js'
import dashboardScreen from '../../assets/work/blockbolt-dashboard.webp'
import posScreen from '../../assets/work/blockbolt-pos.webp'
import paylinksScreen from '../../assets/work/blockbolt-paylinks.webp'
import universalScreen from '../../assets/work/blockbolt-universal.webp'
import ordersScreen from '../../assets/work/blockbolt-orders.webp'
import invoicesScreen from '../../assets/work/blockbolt-invoices.webp'
import questScreen from '../../assets/work/blockbolt-quest.webp'
import usecasesScreen from '../../assets/work/blockbolt-usecases.webp'
import settingsScreen from '../../assets/work/blockbolt-settings.webp'
import appSplash from '../../assets/work/blockbolt-app-splash.webp'
import appPayment from '../../assets/work/blockbolt-app-payment.webp'
import karrierPost from '../../assets/work/blockbolt-karrier-post.webp'
import pocketpayPost from '../../assets/work/pocketpay-post.webp'
import linq50Brand from '../../assets/work/linq50-brand.webp'
import designoBusinessCard from '../../assets/work/designo-business-card.webp'
import designoBoothBackdrop from '../../assets/work/designo-booth-backdrop.webp'
import designoPhotobookPages from '../../assets/work/designo-photobook-pages.webp'
import designoSportsTee from '../../assets/work/designo-sports-tee.webp'
import designoTeeParts from '../../assets/work/designo-tee-parts.webp'
import designoTshirt from '../../assets/work/designo-tshirt.webp'
import designoMailerBox from '../../assets/work/designo-mailer-box.webp'
import designoTuckBox from '../../assets/work/designo-tuck-box.webp'
import designoThreeWallBooth from '../../assets/work/designo-three-wall-booth.webp'
import designoTextPanel from '../../assets/work/designo-text-panel.webp'
import designoQrCodes from '../../assets/work/designo-qr-codes.webp'
import designoLayers from '../../assets/work/designo-layers.webp'
import designoMobileTshirt from '../../assets/work/designo-mobile-tshirt.webp'
import designoMobileBoxPreview from '../../assets/work/designo-mobile-box-preview.webp'
import designoMobileBooth from '../../assets/work/designo-mobile-booth.webp'
import designoOldStudio from '../../assets/work/designo-old-studio-tshirt.webp'
import adminDashboardLight from '../../assets/work/designo-admin-dashboard-light.webp'
import adminDashboardDark from '../../assets/work/designo-admin-dashboard-dark.webp'
import adminProductsBefore from '../../assets/work/designo-admin-products-before.webp'
import adminProductsAfter from '../../assets/work/designo-admin-products-after.webp'
import adminTemplatesBefore from '../../assets/work/designo-admin-templates-before.webp'
import adminTemplatesAfter from '../../assets/work/designo-admin-templates-after.webp'
import adminCalendarBefore from '../../assets/work/designo-admin-job-calendar-before.webp'
import adminCalendarAfter from '../../assets/work/designo-admin-job-calendar-after.webp'
import adminAddProduct from '../../assets/work/designo-admin-add-product.webp'
import adminEditOrder from '../../assets/work/designo-admin-edit-order.webp'
import adminProductsFiltered from '../../assets/work/designo-admin-products-filtered.webp'
import adminProductsEmpty from '../../assets/work/designo-admin-products-empty.webp'

export type Metric = { value: string; label: string }
export type Shot = { src: string; alt: string; width: number; height: number; caption?: string }
export type Quote = { text: string; source: string }
// Words from colleagues and clients; an ellipsis marks each cut. `highlight` is quoted verbatim from `text`.
export type Endorsement = { text: string; role: string; highlight?: string }
export type Flow = { label: string; steps: string[] }
// Rendered by the Remotion project in video/ into public/films.
// NDA films are AES-GCM encrypted; their key and iv only exist inside the unlocked case study.
export type Film = { src: string; poster: string; captions: string; duration: string; key?: string; iv?: string }

export type CaseStudy = {
  // The case study's opening paragraph, when it differs from the card's description.
  overview?: string
  problem: { body: string; points?: { title: string; text: string }[]; stats?: Metric[]; quote?: Quote }
  insight?: string
  contrast?: { title: string; items: string[]; keep: boolean }[]
  // `basis` says where a decision's evidence comes from, such as the designer's confirmed role or the live product.
  decisions: { title: string; body: string; shots: Shot[]; flows?: Flow[]; compare?: true; basis?: string }[]
  result?: { title?: string; body: string; metrics?: Metric[]; note?: string; quote?: Quote; changes?: [string, string][]; shots?: Shot[] }
  takeaway: { line: string; body?: string }
  partners?: Endorsement[]
  film?: Film
  // Replaces the public cover once a locked case study is opened.
  cover?: Shot
}

type Teaser = {
  id: ProjectId
  name: string
  category: string
  headline: string
  description: string
  summary: string
  role: string
  // Job title in the case study byline, when it differs from the role in the facts panel.
  title?: string
  // The role line on the homepage card and Work page; defaults to role and organization.
  credit?: string
  organization: string
  timeline?: string
  status?: string
  // Left out until Rahul confirms who he worked with; the case study then skips the Team row.
  team?: string
  scope: string
  metrics: Metric[]
  color: string
  ink: string
  cover: Shot
  // Earlier work is listed on the Work page only, after the featured projects.
  earlier?: true
  // Self-initiated or challenge work that wasn't built: Work page only, labelled as a concept.
  concept?: true
}

// Locked case studies live encrypted in src/protected/<id> and open with a password.
export type Project = Teaser & ((CaseStudy & { locked?: never }) | { locked: true })

// Copy and screens come from Rahul's Figma portfolio (rb-portfolio). Figures are counts of what those designs show, not results.
// DesignO screens are captures of the live DesignO editor demos; its figures are Design'N'Buy's published ones.
// Values marked [Placeholder] have no source in the Figma file yet and need Rahul's own content.
export const projects: Project[] = [
  {
    id: 'designo',
    name: 'DesignO',
    category: 'Product redesign · Web-to-print SaaS',
    headline: 'One editor for everything a print shop sells.',
    description: 'DesignO had spent 14 years growing a different editor for every product type. I led the end-to-end redesign, from audit to launch in 10 months, and turned it into one editor for merchandise, printing, packaging and photo books.',
    summary: 'I led the end-to-end redesign of a 14-year-old web-to-print editor, turning products that each worked differently into one editor and design system, launched in 10 months.',
    role: 'Design lead, end to end',
    title: 'UI/UX & Product Designer (design lead)',
    credit: 'Design lead · Design’N’Buy · Launched Mar 2026',
    organization: 'Design’N’Buy',
    timeline: 'May 2025 – March 2026',
    status: 'Launched March 2026',
    team: 'Brief from the company director; I worked with stakeholders, a front-end developer, two back-end developers and two QA engineers',
    scope: 'Audit · UX strategy · Flows & wireframes · Prototypes · UI (Figma) · Design system · Responsive & mobile · Build review',
    metrics: [
      { value: '30%', label: 'Fewer support tickets in the first 3 months' },
      { value: '10 months', label: 'Brief to launch' },
      { value: '4', label: 'Product families in one editor' },
    ],
    overview: 'DesignO is the editor print shops plug into their stores so customers can design a T-shirt, a business card, a box or a photo book in the browser. After 14 years it worked, but every product type did the same job a different way. The director asked me to rethink the whole experience. I led it end to end, and 10 months later it launched as one editor for all four product families.',
    problem: {
      body: 'A print shop connects DesignO to its online store. Shoppers design a product, check it in 2D and 3D, and the shop receives a print-ready file. Over 14 years it grew to cover business cards, banners, booths, apparel, boxes and photo books, and each grew its own interface. My audit pointed to three problems, and support tickets and client feedback confirmed them:',
      points: [
        { title: 'Same task, different interface.', text: 'Every product type had its own way of adding text, picking options or previewing.' },
        { title: 'Print rules in production language.', text: 'Bleed, sizes and dielines reached shoppers as jargon.' },
        { title: 'Price arrived late.', text: 'Options, design and price lived apart, so shoppers couldn’t see what a choice cost while they were making it.' },
      ],
      stats: [
        { value: '2,000+', label: 'Print businesses on Design’N’Buy (company figure)' },
        { value: '1,000+', label: 'Packaging models with dielines and live 3D (company figure)' },
        { value: '4', label: 'Store integrations: Shopify, WooCommerce, Magento, BigCommerce' },
      ],
    },
    insight: 'Print shops sell very different products. Their customers all do the same four things: choose, design, check and buy. That became the spine of the redesign.',
    contrast: [
      { title: 'Non-negotiable: what 14 years of customers relied on', items: ['Live pricing from product options', 'Print-ready output with bleed and safe areas', 'Dielines and 3D for packaging', 'Multi-page and multi-panel products', 'Names and numbers in bulk'], keep: true },
      { title: 'Made shared: what every product now has in common', items: ['One tool rail and options panel', 'One canvas with the same print guides', 'One 2D and 3D preview', 'One price, always visible'], keep: true },
    ],
    decisions: [
      {
        basis: 'Audit',
        title: 'From 14 years of add-ons to one designed whole',
        body: 'I audited the old studio product by product and mapped every option and tool. The pattern was clear: the features weren’t the problem, the organization was. In the old studio, a T-shirt’s options sat in a narrow side panel, the price hid behind a View Pricing link, and the canvas floated in empty space. I rebuilt the experience around the shopper’s task instead of the feature list.',
        compare: true,
        shots: [
          { src: designoOldStudio, alt: 'The old DesignO studio with a T-shirt: a dark icon rail, a narrow Info panel with colour swatches, a printing method dropdown and a View Pricing link, and the shirt on an empty canvas', width: 1568, height: 726, caption: 'Before: the old studio' },
          { src: designoTshirt, alt: 'The redesigned DesignO editor with a T-shirt: colour swatches, printing method, a size and quantity grid with prices, and Front, Back, Left and Right views', width: 1568, height: 726, caption: 'After: the same T-shirt in the new editor' },
        ],
      },
      {
        basis: 'Shipped',
        title: 'One editor shell for every product',
        body: 'Every product now opens in the same frame: tools on the left, options beside them, canvas in the middle, live preview on the right, and Save, Share, Download and price across the top. A shopper who has made a business card already knows their way around a box or a T-shirt. The team builds one frame, not one per product. I designed the shell and everything inside it, from first flows to final UI.',
        shots: [{ src: designoBusinessCard, alt: 'DesignO editor with a business card on the canvas: tool rail, product options for size, paper type, corner radius and delivery, safe, cut and bleed guides, and a live price of ₹62.5 in the top bar', width: 1568, height: 726, caption: 'Printing: a business card in the shared shell' }],
      },
      {
        basis: 'Shipped',
        title: 'Price you can see while you design',
        body: 'Options sit in the Info panel next to the canvas, required ones marked, and the price on the cart button updates with every change. Apparel shows the maths openly: a size-and-quantity grid, average print price and setup cost. The bet: custom orders get abandoned when price is a surprise at checkout, so cost stays visible through every decision.',
        flows: [
          { label: 'The shopper journey in the redesigned editor', steps: ['Choose options', 'Design', 'Check in 2D and 3D', 'See the price update', 'Save, share or add to cart'] },
        ],
        shots: [{ src: designoTshirt, alt: 'DesignO editor with a T-shirt: colour swatches, printing method, a size and quantity grid with per-size prices, average print price and artwork setup price, and Front, Back, Left and Right views', width: 1568, height: 726, caption: 'Merchandise: colours, printing method and size-by-size pricing beside the design' }],
      },
      {
        basis: 'Shipped',
        title: 'Print rules you can see, not learn',
        body: 'Safe, cut and bleed show up as coloured guides on the canvas with a small legend, and the product size sits underneath. Shoppers keep text in the safe area without ever learning the word “bleed”. The 3D preview closes the gap between a flat file and the real object: here, a backdrop curves the way it will on the stand.',
        shots: [{ src: designoBoothBackdrop, alt: 'DesignO editor with a booth backdrop: safe, cut and bleed guides on the flat artwork and a 3D preview of the curved backdrop', width: 1568, height: 726, caption: 'Large format: print guides on the canvas, the curved backdrop in 3D' }],
      },
      {
        basis: 'Shipped',
        title: 'A fixed shell, with room for each product',
        body: 'The shell never changes; product-specific tools appear only where they matter. Apparel adds four views, Name & Number (typed or uploaded as CSV) and Parts, so each panel of a sports shirt gets its own colour or material. Packaging works on the dieline, inside and out, with a live 3D box. Photo books add spreads. A three-wall booth pages through its walls. This is the decision that matters most to the business: a new product type is now configuration, not a new interface.',
        shots: [
          { src: designoTeeParts, alt: 'DesignO Parts panel for a sports T-shirt: main body, sleeves, collar and sleeve ends, each with colour and material swatches', width: 1486, height: 726, caption: 'Merchandise: parts and materials' },
          { src: designoMailerBox, alt: 'DesignO editor with a custom mailer box dieline, material and finish options, Outside and Inside sides, and a live 3D preview of the open box', width: 1568, height: 726, caption: 'Packaging: dieline and live 3D' },
          { src: designoPhotobookPages, alt: 'DesignO photo book with the cover on the canvas and a Pages panel listing the front cover and each two-page spread', width: 1488, height: 726, caption: 'Photo books: pages as spreads' },
          { src: designoThreeWallBooth, alt: 'DesignO editor with a 3-wall enclosed booth: page 1 of 3 on the canvas, Duplicate Page, and a 3D preview of the walls', width: 1568, height: 726, caption: 'Large format: one booth, three walls' },
        ],
      },
      {
        basis: 'Shipped',
        title: 'Tools named for what shoppers make',
        body: 'The rail is organized around content, not software features: Text, Art, Photos, Codes, Designs, Background, Templates. Text starts from roles like Heading and Body, not font settings, with AI help at the top that suggests copy for the product. Codes turns a website, phone number or map pin into a QR code. Layers is there for power users and stays out of everyone else’s way.',
        shots: [
          { src: designoTextPanel, alt: 'DesignO Text panel with an AI option and text styles for heading, sub heading, body, paragraph, circular and curved text', width: 1486, height: 726, caption: 'Text by role, with AI help' },
          { src: designoQrCodes, alt: 'DesignO QR Code Generator with sources such as website URL, social media, YouTube video, phone number, email and Google Maps location', width: 1486, height: 726, caption: 'QR codes from what shoppers already have' },
          { src: designoLayers, alt: 'DesignO Layers panel listing the business card elements with edit, arrange, visibility, lock and move controls', width: 1488, height: 726, caption: 'Layers for finer control' },
        ],
      },
      {
        basis: 'Shipped',
        title: 'Designed for the phone, not shrunk to it',
        body: 'On a phone, the canvas gets the screen. The tool rail becomes a bottom tab bar, Settings, Preview and Layers float just above it, and the cart is always one tap away. The 3D preview opens as its own sheet instead of fighting the canvas for space. Print guides, product views and page navigation stay where shoppers expect them.',
        shots: [
          { src: designoMobileTshirt, alt: 'DesignO on a phone: a T-shirt on the canvas with Front, Back, Left and Right views, round Settings, Preview and Layers buttons, and a bottom tab bar with Info, Text, Art and Photos', width: 390, height: 844, caption: 'Merchandise: views and tools within thumb reach' },
          { src: designoMobileBoxPreview, alt: 'DesignO on a phone: the live 3D preview of an open mailer box shown as a full sheet', width: 387, height: 842, caption: 'Packaging: the 3D preview as its own sheet' },
          { src: designoMobileBooth, alt: 'DesignO on a phone: a 3-wall booth with safe, cut and bleed guides, page 1 of 3 navigation and the product size', width: 389, height: 842, caption: 'Large format: guides and pages kept on mobile' },
        ],
      },
      {
        basis: 'Shipped',
        title: 'A design system that makes the next product cheaper',
        body: 'Every product reuses the same parts: the icon rail, option fields with required markers, segmented controls (Outside/Inside, 2D/3D), the zoom control, the preview pane. I built the system behind them and the responsive layouts that carry them from desktop to tablet to phone. Controls are sized for touch, icon buttons carry labels for screen readers, and the editor works from the keyboard. A growing catalogue stays consistent, and each new product type costs less to build than the last.',
        shots: [{ src: designoTuckBox, alt: 'DesignO editor with a straight tuck box dieline using the same tool rail, options fields, Outside and Inside control and live 3D preview as the other products', width: 1568, height: 726, caption: 'Same components, different product: a straight tuck box' }],
      },
      {
        basis: 'How I worked',
        title: 'Designing with engineering, not handing over to it',
        body: 'Modernizing a 14-year-old product meant changing how it felt without breaking anything businesses relied on. I took the brief from the director, shaped the strategy with stakeholders, and worked with developers through implementation, reviewing every build against the designs so the revamp stayed consistent across every product type through launch.',
        shots: [],
      },
    ],
    result: {
      title: 'Outcome',
      body: 'DesignO relaunched in March 2026, ten months after the brief. One editor now runs merchandise, printing, packaging and photo books, with shared tools and print guides, product-specific panels only where needed, a 2D/3D preview and a price that’s always visible. For the business, adding a product type is now configuration work, not a new interface.',
      metrics: [{ value: '30%', label: 'Fewer support tickets in the first 3 months after launch' }],
      changes: [
        ['A different interface per product', 'One editor shell for all of them'],
        ['Print rules in production language', 'Guides shoppers see on the canvas'],
        ['Price revealed at checkout', 'Price visible through every decision'],
      ],
    },
    takeaway: {
      line: 'A platform scales when a new product is configuration, not a new interface.',
      body: 'The hardest part of redesigning a long-lived product is deciding what must not change. Owning it from audit to the last build review meant every decision could be traced back to the shopper’s four steps: choose, design, check, buy.',
    },
    color: '#5b54e0',
    ink: '#f5f4ff',
    cover: { src: designoSportsTee, alt: 'DesignO editor with a sports T-shirt: printing method, size and quantity pricing, Front, Back, Left and Right views, and a 3D preview of the layered design', width: 1568, height: 726 },
  },
  {
    id: 'designo-admin',
    name: 'DesignO Admin',
    category: 'B2B SaaS · Admin dashboard',
    headline: 'The back office, rebuilt to match the editor.',
    description: 'Print shops run their business from DesignO’s admin: products, orders, templates and production jobs. I redesigned it end to end, from a UI audit to a working prototype, and it went from brainstorm to build in 1.5 months.',
    summary: 'I redesigned DesignO’s admin, where print shops manage products, orders, templates and production, from UI audit to working prototype.',
    role: 'Product designer, end to end',
    title: 'Product Designer',
    credit: 'Product designer · Design’N’Buy · Launching soon',
    organization: 'Design’N’Buy',
    timeline: 'November – December 2026',
    status: 'Built and in QA, launching soon',
    team: 'Brief from the company director; I designed it and worked with one developer and one QA engineer',
    scope: 'UI audit · Layout options · Design system · Screens & states · Working prototype · Build review',
    metrics: [
      { value: '1.5 months', label: 'Brainstorm to build' },
      { value: '6', label: 'Modules redesigned' },
      { value: '115+', label: 'Screens and states designed' },
    ],
    overview: 'DesignO’s admin is where a print shop runs the business behind the editor: it adds products, sets up templates, takes orders and schedules production. The editor had just been rebuilt, but the admin still looked and worked like the old product. I redesigned it end to end with Claude in my workflow, presented it as a working prototype, and the developer built it while I designed. Brainstorm to build took 1.5 months.',
    problem: {
      body: 'The admin worked, but years of additions showed. Auditing it screen by screen, I found four problems:',
      points: [
        { title: 'An outdated look.', text: 'It hadn’t been redesigned in years and no longer matched the new editor shoppers see.' },
        { title: 'Every module had its own pattern.', text: 'Products, orders, templates and jobs each placed search, filters and actions differently.' },
        { title: 'Lists were hard to work with.', text: 'Search, filters, bulk actions and columns were scattered across toolbars, buttons and an Actions menu on every row.' },
        { title: 'Forms were long and flat.', text: 'Adding a product or editing an order meant one long page with every field at the same weight.' },
      ],
    },
    insight: 'The same people use an admin every day. Consistency matters more than novelty: learn one list and one form, and you know the whole product.',
    decisions: [
      {
        basis: 'How I worked',
        title: 'Claude in the loop, from audit to prototype',
        body: 'I used Claude at every stage. It helped me inventory every screen of the old admin, then produce dashboard and layout options for the director to choose from. Once a direction was picked, I built the Figma file in order (foundations, components, layout, then screens), with Claude doing the building and me directing every decision. The result was a working prototype the director could click through, and development started while I was still designing.',
        shots: [],
      },
      {
        basis: 'Built',
        title: 'A dashboard that answers “how’s business?” first',
        body: 'The old dashboard opened on a bar chart of order statuses. Now the top row shows revenue today, this week, this month and this year, each against the period before. Below it sit sales by month, orders by status, the top-selling products and recent activity, with one store and year switch for the whole page.',
        shots: [{ src: adminDashboardLight, alt: 'DesignO admin dashboard: revenue for today, this week, this month and this year with changes, a sales orders chart, an order summary by status, the top 10 selling products and recent orders', width: 1440, height: 1188, caption: 'The dashboard, light theme' }],
      },
      {
        basis: 'Built',
        title: 'One list pattern for every module',
        body: 'Products, orders and templates now share one list: search and store first, filters and column controls on the right, checkboxes for bulk actions, and a row menu instead of an Actions button on every row. Learn it once, and every module works the same way.',
        compare: true,
        shots: [
          { src: adminProductsBefore, alt: 'The old DesignO admin products list with a dark sidebar, a grey table header and an Actions dropdown on every row', width: 1568, height: 726, caption: 'Before: the old products list' },
          { src: adminProductsAfter, alt: 'The redesigned products list with search and store filter above the table, status badges and a row menu', width: 1568, height: 726, caption: 'After: the shared list pattern' },
        ],
      },
      {
        basis: 'Built',
        title: 'Filters you can see, and a plan for empty tables',
        body: 'Applied filters show as chips above the table, each removable, with Clear all beside them. Every list also has an empty state, a no-results state and a loading state, so a new shop sees what to do first instead of a blank table.',
        shots: [
          { src: adminProductsFiltered, alt: 'Products list filtered by type Merchandise and status Enabled, with both filters shown as removable chips', width: 1440, height: 1024, caption: 'Applied filters as chips' },
          { src: adminProductsEmpty, alt: 'Empty products list reading No products yet, with a button to add the first product', width: 1440, height: 1024, caption: 'Empty state: the first step, not a blank table' },
        ],
      },
      {
        basis: 'Built',
        title: 'A form grouped by the decisions it asks for',
        body: 'Add product is grouped into cards: product details, personalization and template details first, then libraries, 3D preview, background and upload settings as sections that collapse and show their current setting when closed. Required fields are marked, and the common path fits on one screen.',
        shots: [{ src: adminAddProduct, alt: 'Add New Product form with product details, product image, personalization, template details, and collapsed sections for libraries, 3D preview, background preview and upload settings', width: 1440, height: 1471, caption: 'Add product, grouped and collapsible' }],
      },
      {
        basis: 'Built',
        title: 'Templates as cards, with actions that don’t shout',
        body: 'The old page stacked four filter dropdowns, five bulk-action buttons and five coloured icons on every card. Now the filters sit in one row, bulk actions appear only once cards are selected, and each card keeps quiet icons for everyday actions, with the rest in a menu.',
        compare: true,
        shots: [
          { src: adminTemplatesBefore, alt: 'The old templates page with filter dropdowns, Check All, Uncheck All, Delete Selected and Download Selected buttons, and five coloured action icons on each card', width: 1568, height: 726, caption: 'Before: every action on every card' },
          { src: adminTemplatesAfter, alt: 'The redesigned templates grid with one filter row and quiet icon actions on each card', width: 1568, height: 726, caption: 'After: one filter row, quieter cards' },
        ],
      },
      {
        basis: 'Built',
        title: 'An order on one page',
        body: 'Edit order puts the order details, customer, items and totals on one page. Each item shows its artwork, options, price and output status, with its job actions beside it, so production questions get answered without leaving the order.',
        shots: [{ src: adminEditOrder, alt: 'Edit Order page with order details, customer and addresses, an item card showing artwork, product options, pricing summary and output, plus notes and an order summary', width: 1440, height: 1487, caption: 'Edit order: details, items and production in one place' }],
      },
      {
        basis: 'Built',
        title: 'A job calendar that flags what’s late',
        body: 'Jobs on the calendar are marked on time, under three days late or three or more days late, with a legend at the top. The date filters moved into one bar, so the calendar starts higher on the page.',
        compare: true,
        shots: [
          { src: adminCalendarBefore, alt: 'The old job calendar with a radio button form above it and today highlighted in bright cyan', width: 1568, height: 726, caption: 'Before: a form above a calendar' },
          { src: adminCalendarAfter, alt: 'The redesigned job calendar with one filter bar, a lateness legend and jobs marked on time or late', width: 1568, height: 726, caption: 'After: lateness at a glance' },
        ],
      },
      {
        basis: 'Built',
        title: 'White-label, light and dark from the start',
        body: 'Every DesignO client runs the admin under its own brand, so colour is a token, not a decision baked into screens. Violet, matching the editor, is the default, and each client can swap in its own. The same tokens drive a full dark theme, switched from the header, and a collapsible sidebar.',
        shots: [{ src: adminDashboardDark, alt: 'The same DesignO admin dashboard in the dark theme, with the violet accent unchanged', width: 1440, height: 1188, caption: 'The same dashboard, dark theme' }],
      },
    ],
    result: {
      title: 'Outcome',
      body: 'The redesign covers six modules (dashboard, products, orders, templates, jobs and the media library) in more than 115 screens and states. It’s built and in QA, and launching soon.',
      changes: [
        ['A different layout per module', 'One list and one form pattern'],
        ['An Actions button on every row', 'Bulk actions and a row menu'],
        ['Filters hidden in dropdowns', 'Applied filters shown as chips'],
        ['One fixed colour scheme', 'White-label tokens and dark mode'],
      ],
    },
    takeaway: {
      line: 'In a tool people use all day, consistency is the feature.',
      body: 'Working with Claude changed the pace more than the process. Audit, options, system and screens still happened in that order, but each step took days instead of weeks, and the director chose between working options instead of descriptions.',
    },
    color: '#26234d',
    ink: '#f1efff',
    cover: { src: adminProductsAfter, alt: 'The redesigned DesignO admin products list with search, store filter, status badges and row menus', width: 1568, height: 726 },
  },
  {
    id: 'blockbolt-dashboard',
    name: 'BlockBolt Merchant Dashboard',
    category: 'Fintech dashboard · Web app',
    headline: 'Crypto payments a small-business owner can actually run.',
    description: 'As the only designer, I took BlockBolt’s merchant dashboard from research to final UI: nine modules for taking payments, invoicing, running a point of sale and tracking revenue across three blockchains, without asking merchants to learn crypto first.',
    summary: 'As the only designer, I designed BlockBolt’s merchant dashboard end to end, from personas and information architecture to nine modules of UI.',
    role: 'Only designer, research to final UI',
    title: 'Solo designer',
    credit: 'Solo designer · BlockBolt, via MCS Ventures',
    organization: 'BlockBolt, via MCS Ventures',
    timeline: 'March 2024 – March 2025',
    team: 'Worked directly with the business owners and project managers, and with the developers who built it',
    scope: 'Research · Persona · Information architecture · User flows · Visual language · UI for 9 modules',
    metrics: [
      { value: '9', label: 'Merchant modules' },
      { value: '3', label: 'Blockchains: ICP, Solana, Sui' },
    ],
    overview: 'BlockBolt lets businesses accept crypto online and in stores. The technology worked; the experience didn’t. As the only designer, I took the merchant dashboard from research to final UI: nine modules for payments, invoices, a point of sale, payment links and orders across three blockchains, designed so a merchant doesn’t need to understand crypto to run their business on it.',
    problem: {
      body: 'BlockBolt is a decentralized payment system: merchants accept crypto online and in store, customers pay from a wallet, and payments can recur automatically. The barrier wasn’t the technology. Merchants found crypto tools complicated to set up and hard to read, and both sides worried about security. If a merchant can’t tell at a glance what came in and on which chain, they won’t trust it with their revenue.',
      quote: { text: 'I want to accept crypto payments, but it seems complicated and unclear.', source: 'Sarah, 32, small-business owner, moderately tech-savvy (proto-persona)' },
    },
    insight: 'The goal: a merchant new to crypto should know what came in, on which chain, and what to do next, without learning blockchain terms first.',
    contrast: [
      { title: 'What merchants need', items: ['Today’s money at a glance', 'Real-time transaction status', 'Security they can see'], keep: true },
      { title: 'What competing tools get wrong', items: ['Cluttered screens', 'Unclear transaction status', 'Long setup', 'Jargon at every step'], keep: false },
    ],
    decisions: [
      {
        title: 'Organize around what merchants do, not what the chain does',
        body: 'I grouped nine modules by the jobs a merchant actually has: get paid, bill someone, sell in store, check what came in. Then I mapped the core flows task by task. Creating an invoice, for example, is login, OTP, dashboard, create, fill details, generate: six steps with no blockchain decisions in the middle.',
        flows: [
          { label: 'User flow: creating an invoice', steps: ['Start', 'Login', 'Verify OTP', 'Dashboard', 'Create invoice', 'Fill details', 'Generate invoice'] },
        ],
        shots: [{ src: invoicesScreen, alt: 'BlockBolt invoices page with a create invoice form beside a live invoice preview', width: 1600, height: 764, caption: 'Invoices' }],
      },
      {
        title: 'Money first',
        body: 'The home screen answers the question every merchant opens it with: how much came in? Key totals lead, recent transactions follow, and performance trends sit below for when there’s time to look.',
        shots: [{ src: dashboardScreen, alt: 'BlockBolt dashboard with total earned, total transactions, revenue statistics, a monthly comparison and a table of recent payments', width: 1600, height: 764, caption: 'Dashboard' }],
      },
      {
        title: 'Each part of the business gets its own place',
        body: 'POS handles the in-store side: orders, product categories, catalogue and customers. Paylinks lets a merchant create a payment link, share it, and watch its status. Orders groups transactions by blockchain, so multi-chain revenue reads as one list instead of three.',
        shots: [
          { src: posScreen, alt: 'BlockBolt POS section listing orders with their status, amount and customer', width: 1600, height: 764, caption: 'POS' },
          { src: paylinksScreen, alt: 'BlockBolt Paylinks page with a list of payment links and a panel to create a new one', width: 1600, height: 764, caption: 'Paylinks' },
          { src: ordersScreen, alt: 'BlockBolt Orders page listing orders across blockchains', width: 1600, height: 764, caption: 'Orders' },
        ],
      },
    ],
    result: {
      title: 'Outcome',
      body: 'Every module, from payments and invoices to POS, paylinks, orders, payouts, quests and settings, now shares one structure and one visual language.',
      shots: [
        { src: universalScreen, alt: 'BlockBolt Universal page listing completed payouts with their transaction details', width: 1600, height: 764, caption: 'Universal' },
        { src: questScreen, alt: 'BlockBolt Quest page with current quests and a leaderboard', width: 1600, height: 764, caption: 'Quest' },
        { src: usecasesScreen, alt: 'BlockBolt Usecases page showing ways to use BlockBolt across its ecosystem', width: 1600, height: 764, caption: 'Usecases' },
        { src: settingsScreen, alt: 'BlockBolt Settings page for account information and payment configuration', width: 1600, height: 764, caption: 'Settings' },
      ],
    },
    takeaway: {
      line: 'In payments, clarity is part of security: merchants trust what they can read at a glance.',
      body: 'Even the typeface served that idea. Nunito stays readable in dense tables, and its rounded forms make an unfamiliar product feel approachable without looking casual.',
    },
    color: '#f5b82e',
    ink: '#141414',
    cover: { src: dashboardScreen, alt: 'BlockBolt merchant dashboard with total earned, total transactions, revenue statistics and recent payments', width: 1600, height: 764 },
  },
  {
    id: 'blockbolt-app',
    name: 'BlockBolt Wallet',
    category: 'Mobile app · Crypto payments',
    headline: 'Paying a merchant in crypto, in three screens.',
    description: 'The consumer side of BlockBolt: a wallet for paying merchants on the Sui blockchain. I designed onboarding and the payment flow so that paying reads as three plain questions: who am I paying, with what, and did it go through?',
    summary: 'I designed the onboarding and payment flow of BlockBolt’s Sui wallet, so paying a merchant needs no technical knowledge.',
    role: 'UI/UX designer',
    credit: 'UI/UX designer · BlockBolt · 2024',
    organization: 'BlockBolt',
    timeline: '2024',
    status: 'Shipped on iOS and Android',
    scope: 'Onboarding · Wallet · Payment flow',
    metrics: [
      { value: '3', label: 'Screens from details to confirmation' },
      { value: '2', label: 'Ways in: create or import' },
    ],
    overview: 'The customer side of BlockBolt: a wallet for paying merchants on the Sui blockchain. I designed onboarding and the payment flow, the two places where crypto apps usually lose people, so that paying reads as a short sequence anyone can follow.',
    problem: {
      body: 'Most crypto wallets are built for people who already understand crypto: addresses, networks and gas fees up front. Someone paying a café shouldn’t need any of that to feel sure their money went to the right place.',
    },
    insight: 'Each screen should answer one question: who am I paying, with what, and did it go through?',
    decisions: [
      {
        title: 'Say what it is, then offer two ways in',
        body: 'The first screen says in one line what BlockBolt does (fast, low-cost payments on Sui) and then asks a single question: create a wallet or import one. No feature tour, no jargon before the first decision.',
        shots: [{ src: appSplash, alt: 'BlockBolt app splash screen with Create Wallet and Import Wallet buttons, beside the wallet home with token balances', width: 1600, height: 1492, caption: 'Splash screen' }],
      },
      {
        title: 'Merchant first, money second, proof last',
        body: 'The payment screen leads with the merchant and their domain, so you know who you’re paying before anything else. Coin, network, address and amount follow. After Send, the confirmation shows the amount, receiver and network, with the transaction ID and explorer link one tap away for anyone who wants proof.',
        flows: [
          { label: 'Payment process', steps: ['Payment details', 'Coin and network', 'Send', 'Transaction successful'] },
        ],
        shots: [{ src: appPayment, alt: 'Three BlockBolt payment screens: empty payment details, filled payment details, and transaction successful', width: 1440, height: 1248, caption: 'Payment process' }],
      },
    ],
    result: {
      body: 'From the first screen to a confirmed payment, the flow asks for one decision at a time.',
    },
    takeaway: { line: 'Trust comes from showing who you’re paying before you show the numbers.' },
    color: '#2b2f8f',
    ink: '#eef0ff',
    cover: { src: appSplash, alt: 'BlockBolt app splash screen and wallet home on two phones, with the line Payment simplified, decentralized', width: 1600, height: 1492 },
  },
  {
    id: 'social-media',
    name: 'Blockbolt & PocketPay',
    category: 'Social campaigns',
    headline: 'One message per post, for a crypto-native audience.',
    description: 'Campaign posts for BlockBolt’s NFT launches and PocketPay’s payment product. Same products I designed for, so I knew exactly what each post needed to say.',
    summary: 'Campaign posts for BlockBolt’s NFT launches and PocketPay, each built around one message and one action.',
    role: 'Social media designer',
    organization: 'Blockbolt & PocketPay',
    scope: 'Campaign posts for Blockbolt NFTs and PocketPay',
    metrics: [
      { value: '2', label: 'Brands: Blockbolt and PocketPay' },
      { value: '5', label: 'Campaign posts in this selection' },
    ],
    problem: {
      body: 'Crypto audiences scroll past noise fast. Each post had one job: one message, one action.',
    },
    insight: 'One headline, one call to action, nothing competing.',
    decisions: [
      {
        title: 'One message per post',
        body: 'BlockBolt campaigns such as “Karrier Pigeons NFT — Yours to Win!”, “WINSOME Is Going Live Tomorrow” and “Win NFTs — Enroll Now” each lead with one headline and one action.',
        shots: [{ src: karrierPost, alt: "Blockbolt social post: 'Karrier Pigeons' NFT, yours to win, with an illustrated row of pigeons", width: 1600, height: 898, caption: 'Blockbolt' }],
      },
      {
        title: 'Show the product doing the work',
        body: 'PocketPay posts like “PocketPay in Action” put the product on screen instead of describing it.',
        shots: [{ src: pocketpayPost, alt: 'PocketPay social post: PocketPay in action, with a product illustration', width: 821, height: 459, caption: 'PocketPay' }],
      },
    ],
    takeaway: { line: 'Message first, visuals second.' },
    earlier: true,
    color: '#1b1b1b',
    ink: '#f2c94c',
    cover: { src: karrierPost, alt: "Blockbolt social post: 'Karrier Pigeons' NFT, yours to win", width: 1600, height: 898 },
  },
  {
    id: 'linq50',
    name: 'Linq50',
    category: 'Brand identity',
    headline: 'A connection, drawn as a map.',
    description: 'Logo, palette and type for Linq50, a client brand. The mark is drawn from the map of the UK to say “connection” without a single word.',
    summary: 'Logo, palette and type for Linq50, with a mark drawn from the map of the UK.',
    role: 'Logo designer',
    organization: 'Linq50',
    scope: 'Logo, colour palette, typography and brand applications',
    metrics: [
      { value: '5', label: 'Colours in the palette' },
      { value: 'Kinn', label: 'Brand typeface' },
    ],
    problem: {
      body: 'Linq50 needed a mark that stood for partnership and reach, and worked everywhere from an ID card to a phone screen.',
    },
    decisions: [
      {
        title: 'A map, simplified to a mark',
        body: 'A purple and orange palette and the Kinn typeface carry it across ID cards, caps, T-shirts and a phone screen.',
        shots: [{ src: linq50Brand, alt: 'Linq50 brand board: the logo, an ID card, colour palette, phone, pattern, cap, Kinn typeface, T-shirts and a white logo', width: 1600, height: 1154, caption: 'Linq50 brand applications' }],
      },
    ],
    takeaway: { line: 'A mark earns its place when it still reads at the size of a cap badge.' },
    earlier: true,
    color: '#7a00e6',
    ink: '#f4ecff',
    cover: { src: linq50Brand, alt: 'Linq50 brand board with the logo and its applications', width: 1600, height: 1154 },
  },
]
