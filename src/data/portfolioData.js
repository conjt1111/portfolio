/*
╔══════════════════════════════════════════════════════════════════════════╗
║  CONTENT EDIT GUIDE: everything on the website comes from this file.      ║
╚══════════════════════════════════════════════════════════════════════════╝

  Save the file and the browser updates by itself.
  After editing, run  `npm run check`  to catch typos and missing files.

  GOLDEN RULES
   • Keep the quotes around text. Text containing ' is easiest in "double quotes".
   • Keep the comma after every item.
   • Files live in /public. Write the path WITHOUT "public":
         public/images/fintrack-1.webp   →   'images/fintrack-1.webp'
   • Leave a field as '' or [] to hide it on the site.

  ── 1. EDIT TEXT / BIO ────────────────────────────────────────────────────
      personal.aboutText : 'Your new bio goes here.',

  ── 2. ADD A NEW PROJECT ──────────────────────────────────────────────────
   Find the room in `projects` (uiux, aiVideos, powerBi, logo, excel),
   then paste this inside its [ ] and change the words:

      {
        id: 'my-new-project',            // unique, no spaces
        title: 'My New Project',
        category: 'UI/UX · Mobile',
        description: 'One or two lines about it.',
        images: ['images/new-1.webp', 'images/new-2.webp'],
        videoUrl: '',
        figmaLink: '',
        pdfLink: '',
        metrics: [{ label: 'Screens designed', value: '12' }],
        sections: [{ heading: 'The problem', text: '...' }],   // optional
      },

   It appears in that room's project window automatically.
   Optional: give it its own glowing dot by adding to that scene's hotspots:
      { label: 'My New Project', x: 40, y: 60, project: 'my-new-project' },

  ── 3. SWAP AN IMAGE ──────────────────────────────────────────────────────
   Easiest: replace the file in public/images/ and keep the same name.
   Or change the path:   background: 'images/new-room.webp',
                         avatar: 'images/me.webp',

  ── 4. ADD AN AI VIDEO ────────────────────────────────────────────────────
   YouTube (normal, youtu.be and Shorts links all work):
      videoUrl: 'https://youtu.be/VIDEO_ID',
   Vimeo:
      videoUrl: 'https://vimeo.com/123456789',
   Local file (put it at public/media/skincare-ad.mp4):
      videoUrl: 'media/skincare-ad.mp4',
   Vertical (reel / short) video? Also add:
      videoAspect: '9:16',

  ── 5. MOVE A HOTSPOT ─────────────────────────────────────────────────────
   x and y are percentages of the background picture.
   x: 0 = left edge, 100 = right edge.   y: 0 = top, 100 = bottom.
*/

/* ───────────────────────────── PERSONAL ───────────────────────────── */
export const personal = {
  name: 'Samriddhi Dhiman',
  shortName: 'Samriddhi',
  role: 'AI Content Strategist & Brand Designer',
  status: 'Open to Opportunities',
  location: 'Patiala, India',
  avatar: 'images/avatar.webp',
  email: '', // e.g. 'you@gmail.com'
  linkedin: '', // e.g. 'https://www.linkedin.com/in/your-handle'
  resumePdf: '', // put the file at public/docs/resume.pdf, then write 'docs/resume.pdf'
  aboutTitle: 'About Me',
  // Shown on the entrance scene
  aboutText:
    "I'm Samriddhi, a UI/UX and brand identity designer with a Computer Science background. From crafting memorable logos and visual systems in Illustrator to designing clean, user-friendly interfaces in Figma, I focus on making digital brands look sharp and feel intuitive. I also bring hands-on experience in AI-assisted visuals and Power BI to support modern content workflows.",
  // Shown at the top of the Resume window
  resumeSummary:
    'Final-year Computer Science (COSE) student blending logo & brand identity design with generative AI video, audio storytelling, and Power BI reporting to craft scroll-stopping digital content.',
};

/* ───────────────────────────── SKILLS ───────────────────────────── */
export const skills = [
  { group: 'Design', items: ['Logo & Brand Identity', 'Illustrator', 'Photoshop', 'Figma', 'Canva'] },
  { group: 'AI Video & Audio', items: ['Google Flow', 'Seedance', 'Higgsfield', 'ElevenLabs', 'Runway Gen-3', 'Premiere Pro'] },
  { group: 'Data & Content', items: ['Power BI', 'Content Strategy', 'Prompt Engineering', 'Midjourney', '3D Design'] },
];

/* ───────────────────────────── RESUME ───────────────────────────── */
export const resume = {
  featured: [
    {
      title: 'Minimalist Skincare: Concept AI Ad',
      points: [
        'Scripted a 30s vertical Hinglish comedy ad for Indian college students.',
        'Produced clips and voiceovers with Google Flow, Seedance, Higgsfield and ElevenLabs; edited in Premiere Pro.',
      ],
    },
    {
      title: 'Logo & Brand Identity Portfolio',
      points: ['Designed original logos, color palettes and brand layouts, hosted on GitHub Pages.'],
    },
  ],
  education: [
    {
      title: 'B.Tech, Computer Science & Engineering (COSE)',
      detail: 'Thapar Institute of Engineering and Technology, Patiala (2027)',
    },
  ],
  achievements: [
    { title: 'Hackathon Finalist', detail: "Led UI/UX design for the team's web app prototype and pitch." },
    { title: '3D Visuals Portfolio', detail: 'Building 3D scenes and lighting for product presentation.' },
  ],
};

/* ───────────────────────────── SITE ───────────────────────────── */
export const site = {
  brand: "Samriddhi's Studio",
  tagline: 'Where Data Meets Design',
  backLabel: 'Back',
  hubSceneId: 'scene4',
  // Optional music: put public/media/ambient.mp3 and write 'media/ambient.mp3'.
  // Left empty, the site plays a soft generated breeze with birdsong.
  ambientAudio: '',
};

/* ───────────────────────────── SCENES ─────────────────────────────
   focusX      = which part of the picture stays centred on phones (0–100)
   hotspot     = { label, x, y } plus ONE of:
                   to: 'scene2'        go to a scene
                   project: 'id'       open that project
                   message: 'text'     show a short note
   anchorX/Y   = where the pill's gold pointer line ends (hub only)
*/
export const scenes = {
  scene1: {
    title: 'Where Data\nMeets Design',
    subtitle: 'Step inside my floating studio to explore UI/UX, Power BI, Excel, Logos & AI Video.',
    background: 'images/scene1.webp',
    layout: 'hero',
    focusX: 55,
    hotspots: [{ label: "Let's go inside", x: 50, y: 56, to: 'scene2' }],
  },
  scene2: {
    title: 'Garden Path',
    subtitle: '',
    background: 'images/scene2.webp',
    layout: 'path',
    focusX: 55,
    // 👉 NUDGE HERE (Garden Path). x,y = centre of the golden glow.
    //    Bigger x = right, bigger y = down. `pin` keeps the orb on the picture on phones too.
    hotspots: [
      { label: 'Move in', x: 56.5, y: 62, to: 'scene3', pin: true }, // the cottage door
      { label: '', name: 'Follow the deer', x: 23.5, y: 43, to: 'scene10', pin: true }, // deer: glow only
    ],
  },
  scene3: {
    title: 'The Entrance',
    subtitle: '',
    background: 'images/scene3.webp',
    layout: 'about',
    focusX: 52,
    hotspots: [{ label: 'Move in', x: 52, y: 48, to: 'scene4' }],
  },
  scene4: {
    title: 'The Studio',
    subtitle: 'Choose a corner to explore',
    background: 'images/scene4.webp',
    layout: 'hub',
    focusX: 50,
    // 👉 NUDGE HERE (Studio Hub).
    //    x, y             = centre of the text pill
    //    anchorX, anchorY = the dot at the end of the gold line (the desk/station)
    //    Pills are kept below the top bar automatically, on any screen shape.
    hotspots: [
      { label: 'UI / UX', x: 15, y: 40, anchorX: 27.5, anchorY: 59, to: 'scene5' }, // left desk
      { label: 'Excel', x: 41.5, y: 27, anchorX: 39, anchorY: 54, to: 'scene9' }, // laptop desk
      { label: 'Power BI', x: 48, y: 17, anchorX: 48, anchorY: 42, to: 'scene7' }, // chart board
      { label: 'AI Videos', x: 79, y: 23, anchorX: 71.8, anchorY: 40, to: 'scene6' }, // projector screen
      { label: 'Logo Design', x: 82, y: 52, anchorX: 85, anchorY: 68, to: 'scene8' }, // logo easel
      // No next floor scene yet, so this shows a message.
      // To open a scene instead, replace  message: '...'  with  to: 'scene10'
      { label: 'Next Floor', x: 50, y: 87, message: 'The next floor is still being built. Check back soon!' },

      // 👉 NUDGE HERE (Windows). Soft glowing click areas over the window glass.
      //    x, y          = centre of the window
      //    width, height = size of the click area (% of the picture)
      //    sceneId       = the scene it opens
      { type: 'window', name: 'Window 1', x: 34, y: 38, width: 4.6, height: 15, sceneId: 'scene11' },
      { type: 'window', name: 'Window 2', x: 58.4, y: 41.5, width: 7.4, height: 15, sceneId: 'scene12' },
    ],
  },
  scene5: {
    title: 'UI / UX Desk',
    subtitle: 'Wireframes, flows and prototypes',
    background: 'images/scene5.webp',
    layout: 'room',
    room: 'uiux',
    focusX: 55,
    hotspots: [
      { label: 'FinTrack', x: 67, y: 65, project: 'fintrack' },
      { label: 'EduSpark', x: 54, y: 31, project: 'eduspark' },
      { label: 'FreshCart', x: 39, y: 76, project: 'freshcart' },
    ],
  },
  scene6: {
    title: 'AI Video Corner',
    subtitle: 'Generated visuals, voice and edits',
    background: 'images/scene6.webp',
    layout: 'room',
    room: 'aiVideos',
    focusX: 45,
    hotspots: [
      { label: 'Skincare Ad', x: 37, y: 66, project: 'skincare-ad' },
      { label: 'Showreel', x: 62, y: 43, project: 'showreel' },
    ],
  },
  scene7: {
    title: 'Power BI Board',
    subtitle: 'Dashboards that answer questions',
    background: 'images/scene7.webp',
    layout: 'room',
    room: 'powerBi',
    focusX: 42,
    hotspots: [{ label: 'Sales Dashboard', x: 45, y: 46, project: 'sales-dashboard' }],
  },
  scene8: {
    title: 'Logo Table',
    subtitle: 'Marks, palettes and brand systems',
    background: 'images/scene8.webp',
    layout: 'room',
    room: 'logo',
    focusX: 55,
    hotspots: [{ label: 'Brand Identity', x: 63, y: 55, project: 'brand-identity' }],
  },
  scene9: {
    title: 'Excel Desk',
    subtitle: 'Clean sheets, clear numbers',
    background: 'images/scene9.webp',
    layout: 'room',
    room: 'excel',
    focusX: 60,
    hotspots: [{ label: 'Budget Tracker', x: 72, y: 68, project: 'budget-tracker' }],
  },
  // Full-picture scenes. `title` is read by screen readers only.
  // To add a clickable orb here:  hotspots: [{ label: 'Move in', x: 50, y: 60, to: 'scene4', pin: true }]
  scene10: {
    title: 'Floating Islands', // reached by clicking the deer
    subtitle: '',
    background: 'images/scene10.webp',
    layout: 'view',
    focusX: 55,
    hotspots: [],
  },
  scene11: {
    title: 'View from Window 1',
    subtitle: '',
    background: 'images/scene11.webp',
    layout: 'view',
    focusX: 45,
    hotspots: [],
  },
  scene12: {
    title: 'View from Window 2',
    subtitle: '',
    background: 'images/scene12.webp',
    layout: 'view',
    focusX: 50,
    hotspots: [],
  },
};

/* ───────────────────────────── PROJECTS ─────────────────────────────
   ⚠ Most entries below are SAMPLES. Replace them with your real work.
   A metric with an empty value is hidden, so only real numbers ever show.
*/
export const projects = {
  uiux: [
    {
      id: 'fintrack',
      title: 'FinTrack Mobile Banking App',
      category: 'UI/UX · Mobile app (sample)',
      description: 'A simpler banking dashboard with clear hierarchy and quick transfers.',
      images: ['images/fintrack-1.webp', 'images/fintrack-2.webp'],
      videoUrl: '',
      figmaLink: '',
      pdfLink: '',
      // Your mockup showed +38% daily users, 4.8 rating, 42% faster, +25% savings.
      // Fill these in only if they were really measured.
      metrics: [
        { label: 'Daily active users', value: '' },
        { label: 'Task completion time', value: '' },
      ],
      sections: [
        { heading: 'The problem', text: 'Users struggled with cluttered menus and confusing transaction history.' },
        { heading: 'Research & solution', text: 'Describe your interviews, then the dashboard you designed.' },
        { heading: 'Outcome', text: 'Describe what changed, or what you learned.' },
      ],
    },
    {
      id: 'eduspark',
      title: 'EduSpark Learning Portal',
      category: 'UI/UX · Web (sample)',
      description: 'A learning portal concept focused on progress and next steps.',
      images: ['images/eduspark-1.webp'],
      videoUrl: '',
      figmaLink: '',
      pdfLink: '',
      metrics: [],
    },
    {
      id: 'freshcart',
      title: 'FreshCart Grocery UX',
      category: 'UI/UX · Mobile app (sample)',
      description: 'A faster grocery checkout flow.',
      images: ['images/freshcart-1.webp'],
      videoUrl: '',
      figmaLink: '',
      pdfLink: '',
      metrics: [],
    },
  ],
  aiVideos: [
    {
      id: 'skincare-ad',
      title: 'Minimalist Skincare: Concept AI Ad',
      category: 'AI Video · Vertical ad',
      description:
        'A 30s Hinglish comedy ad for Indian college students, made with Google Flow, Seedance, Higgsfield and ElevenLabs, edited in Premiere Pro.',
      images: ['images/skincare-1.webp'],
      videoUrl: '', // paste a YouTube link or 'media/skincare-ad.mp4'
      videoAspect: '9:16',
      figmaLink: '',
      pdfLink: '',
      metrics: [{ label: 'Length', value: '30s' }],
    },
    {
      id: 'showreel',
      title: 'AI Visuals Showreel',
      category: 'AI Video (sample)',
      description: 'A short reel of your best generated shots.',
      images: ['images/showreel-1.webp'],
      videoUrl: '',
      figmaLink: '',
      pdfLink: '',
      metrics: [],
    },
  ],
  powerBi: [
    {
      id: 'sales-dashboard',
      title: 'Sales Performance Dashboard',
      category: 'Power BI (sample)',
      description: 'Revenue, region and product trends on one page.',
      images: ['images/powerbi-1.webp'],
      videoUrl: '',
      figmaLink: '',
      pdfLink: '',
      metrics: [],
    },
  ],
  logo: [
    {
      id: 'brand-identity',
      title: 'Logo & Brand Identity Portfolio',
      category: 'Branding',
      description: 'Original logos, color palettes and brand layouts.',
      images: ['images/logo-1.webp', 'images/logo-2.webp'],
      videoUrl: '',
      figmaLink: '',
      pdfLink: '',
      metrics: [],
    },
  ],
  excel: [
    {
      id: 'budget-tracker',
      title: 'Budget & Expense Tracker',
      category: 'Excel (sample)',
      description: 'An automated tracker with summaries and charts.',
      images: ['images/excel-1.webp'],
      videoUrl: '',
      figmaLink: '',
      pdfLink: '',
      metrics: [],
    },
  ],
};
