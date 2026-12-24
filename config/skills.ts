// Skills I use, mine and other people's. To track a new one, add a row to its
// creator's list below (or add a creator to `creators` first).
//
// `repo` is where a skill's row links to. `files` is where its SKILL.md can be
// read from, so the page can show it; leave it empty when there is none.

export const creators = {
  lokendra: {
    name: "Lokendra",
    url: "https://github.com/Lokendrakushwah12/claude-s",
    repo: "https://github.com/Lokendrakushwah12/claude-s/tree/main/skills",
    files:
      "https://raw.githubusercontent.com/Lokendrakushwah12/claude-s/HEAD/skills",
  },
  arlan: {
    name: "Arlan Marat",
    url: "https://design.how",
    repo: "https://github.com/arla6ka/design.how/tree/main/skills",
    files: "https://raw.githubusercontent.com/arla6ka/design.how/HEAD/skills",
  },
  vercel: {
    name: "Vercel",
    url: "https://github.com/vercel-labs/skills",
    repo: "https://github.com/vercel-labs/skills/tree/main/skills",
    files: "https://raw.githubusercontent.com/vercel-labs/skills/HEAD/skills",
  },
  emil: {
    name: "Emil Kowalski",
    url: "https://aiforui.dev/skills",
    repo: "https://aiforui.dev/skills",
    files: "https://raw.githubusercontent.com/emilkowalski/skills/HEAD/skills",
  },
  lucas: {
    name: "Lucas Marques",
    url: "https://hairline.lucasmarkes.com",
    repo: "https://github.com/lucasmarkes/hairline/tree/main/skills",
    files: "https://raw.githubusercontent.com/lucasmarkes/hairline/HEAD/skills",
  },
  jakub: {
    name: "Jakub Antalik",
    url: "https://transitions.dev",
    repo: "https://github.com/Jakubantalik/transitions.dev/tree/main/skills",
    files:
      "https://raw.githubusercontent.com/Jakubantalik/transitions.dev/HEAD/skills",
  },
  benji: {
    name: "Benji Taylor",
    url: "https://github.com/benjitaylor/skills",
    repo: "https://github.com/benjitaylor/skills/tree/main",
    files: "https://raw.githubusercontent.com/benjitaylor/skills/HEAD",
  },
  dan: {
    name: "Dan McAteer",
    url: "https://github.com/DannyMac180/skills",
    repo: "https://github.com/DannyMac180/skills/tree/main",
    files: "https://raw.githubusercontent.com/DannyMac180/skills/HEAD",
  },
  meng: {
    name: "Meng To",
    url: "https://fil.design/skills",
    repo: "https://fil.design/skills",
    files:
      "https://raw.githubusercontent.com/MengTo/Skills/HEAD/agent-skills/web-design",
  },
  krehel: {
    name: "Jakub Krehel",
    url: "https://jakub.kr/skills",
    repo: "https://github.com/jakubkrehel/skills/tree/main/skills",
    files: "https://raw.githubusercontent.com/jakubkrehel/skills/HEAD/skills",
  },
  // one-skill creators: every row below passes its own link
  filip: {
    name: "Filip Wojda",
    url: "https://www.regards.design/skill",
    repo: "",
    files: "",
  },
  leon: {
    name: "Leon Lin",
    url: "https://tasteskill.dev",
    repo: "",
    files: "",
  },
  dipesh: {
    name: "Dipesh",
    url: "https://diip3sh.github.io/feel",
    repo: "",
    files: "",
  },
  ryan: {
    name: "Ryan",
    url: "https://skills.wheresryan.sh/anatomy",
    repo: "",
    files: "",
  },
  anshu: {
    name: "Anshu Chimala",
    url: "https://anshu.dev",
    repo: "",
    files: "",
  },
  rea: { name: "REA", url: "https://rea.tools", repo: "", files: "" },
} as const;

export type CreatorId = keyof typeof creators;

export type Skill = {
  name: string;
  description: string;
  creator: CreatorId;
  href: string;
  /** address of the skill's SKILL.md as plain text, when it has one */
  file?: string;
};

// A row is [name, description, link?, file?]. The link defaults to
// `<creator repo>/<name>` and the file to `<creator files>/<name>/SKILL.md`.
type Row = [name: string, description: string, href?: string, file?: string];

const by = (creator: CreatorId, rows: Row[]): Skill[] =>
  rows.map(([name, description, href, file]) => {
    const { repo, files } = creators[creator];
    return {
      name,
      description,
      creator,
      href: href ?? `${repo}/${name}`,
      file: file ?? (files ? `${files}/${name}/SKILL.md` : undefined),
    };
  });

// a skill that lives in this site's own repo, under skills/<name>
const here = (name: string, description: string): Row => [
  name,
  description,
  `https://github.com/Lokendrakushwah12/lokendra.tech/tree/main/skills/${name}`,
  `https://raw.githubusercontent.com/Lokendrakushwah12/lokendra.tech/HEAD/skills/${name}/SKILL.md`,
];

export const skills: Skill[] = [
  ...by("lokendra", [
    ["claude-s", "Runs the video skills"],
    ["story-video", "Turns a story into a video"],
    ["promo-video", "Makes a product launch promo"],
    ["explainer-lesson", "Animates a narrated lesson"],
    ["explorable-explainer", "Builds an interactive explainer"],
    ["faceless-video", "Makes a faceless video"],
    ["music-video", "Animates a lyric video"],
    ["type-film", "Makes a brand motion film"],
    ["ugc-edit", "Edits talking-head footage"],
    ["aura-edit", "Makes a beat-synced hype edit"],
    ["amv-edit", "Cuts an anime music video"],
    ["archive-footage", "Finds public-domain film"],
    ["x-video-frames", "Pulls frames from a video link"],
    here("plan-artifact", "Builds a decision-ready plan page"),
    here("blog-engine", "Builds an SEO/AEO blog engine"),
    here("un-slop", "Redesigns apps that look AI-made"),
    here("first-principles", "Reasons from checked facts"),
    [
      "harness",
      "Plans, checks and learns from corrections",
      "https://github.com/Lokendrakushwah12/lokendra.tech/tree/main/plugins/harness",
      "https://raw.githubusercontent.com/Lokendrakushwah12/lokendra.tech/HEAD/plugins/harness/README.md",
    ],
  ]),
  ...by("arlan", [
    ["design-system-boss", "Runs the others"],
    ["build-design-system", "Builds a system"],
    ["migrate-design-system", "Migrates onto it"],
    ["token-mapping", "Maps values to tokens"],
    ["component-docs", "Documents a component"],
    ["ui-review", "Reviews a screen"],
    ["make-font", "Makes your own font"],
    ["make-motion", "Makes a motion graphics video"],
    ["make-logo", "Makes your own logo"],
  ]),
  ...by("vercel", [["find-skills", "Finds a skill to install"]]),
  ...by("emil", [
    ["ask-emil", "Picks the right skill"],
    ["emil-design-eng", "Builds with a design engineer's eye"],
    ["break-ui", "Breaks a UI with bad data"],
    ["animate", "Builds an animation"],
    ["choreograph", "Moves elements together"],
    ["gestures", "Builds drag and swipe"],
    ["apple-design", "Adds Apple-style motion"],
    ["mobile-native", "Makes a web app feel native"],
    ["prototype", "Builds several variants"],
    ["pick-ui-library", "Picks a UI library"],
    ["animation-vocabulary", "Names a motion pattern"],
    ["animation-performance", "Checks animations hit 60fps"],
    ["review-animations", "Reviews animations"],
    ["find-animation-opportunities", "Finds where motion helps"],
    ["improve-animations", "Audits all motion"],
    ["remove-animations", "Removes needless animations"],
    ["animate-expo", "Animates Expo apps"],
    ["ask-sonner", "Sets up Sonner toasts"],
    ["learn-taste", "Turns corrections into rules"],
  ]),
  ...by("krehel", [
    ["better-interface", "Runs every better-* review"],
    ["better-ui", "Polishes UI details"],
    ["better-typography", "Fixes type scale and spacing"],
    ["better-colors", "Builds palettes and checks contrast"],
    ["better-accessibility", "Fixes focus, keyboard and ARIA"],
    ["better-layout", "Fixes grouping and alignment"],
    ["better-writing", "Improves product copy"],
    ["interface-review", "Reviews a whole interface"],
    ["explain-interface", "Explains how a UI was built"],
    ["state-machine", "Renders every state of a component"],
    ["break", "Stress tests a component"],
    ["variant", "Builds variants of a component"],
    ["upskill", "Suggests skills from past sessions"],
    ["afk", "Prepares improvements while you're away"],
    [
      "make-interfaces-feel-better",
      "Applies the small UI details",
      "https://github.com/jakubkrehel/make-interfaces-feel-better",
      "https://raw.githubusercontent.com/jakubkrehel/make-interfaces-feel-better/HEAD/skills/make-interfaces-feel-better/SKILL.md",
    ],
  ]),
  ...by("lucas", [
    ["hairline-create", "Draws an isometric figure"],
    ["hairline-adopt", "Rebuilds an SVG as a figure"],
  ]),
  ...by("jakub", [["transitions-ui-generation", "Shows UI being generated"]]),
  ...by("benji", [["stageshow", "Makes faux UI stills"]]),
  ...by("dan", [["be-ambitious", "Deepens a prompt"]]),
  ...by("meng", [["html-demo", "Demos an app in live HTML"]]),
  ...by("filip", [
    [
      "regards",
      "Researches its own art direction",
      "https://github.com/filipwojda/regards-skill",
    ],
  ]),
  ...by("leon", [
    [
      "taste-skill",
      "Gives an agent art direction",
      "https://github.com/Leonxlnx/taste-skill",
      "https://raw.githubusercontent.com/Leonxlnx/taste-skill/HEAD/skills/taste-skill/SKILL.md",
    ],
  ]),
  ...by("dipesh", [
    [
      "feel",
      "Builds physics-based interactions",
      "https://github.com/diip3sh/feel",
      "https://raw.githubusercontent.com/diip3sh/feel/HEAD/SKILL.md",
    ],
  ]),
  ...by("ryan", [
    [
      "anatomy",
      "Draws isometric machines",
      "https://github.com/wheresryan22/anatomy",
      "https://raw.githubusercontent.com/wheresryan22/anatomy/HEAD/SKILL.md",
    ],
  ]),
  ...by("anshu", [
    [
      "dream-loop",
      "Makes 3D visuals in Blender",
      "https://github.com/achimala/dream-loop",
      "https://raw.githubusercontent.com/achimala/dream-loop/HEAD/SKILL.md",
    ],
  ]),
  ...by("rea", [["rea", "Reverse engineers anything", "https://rea.tools"]]),
];
