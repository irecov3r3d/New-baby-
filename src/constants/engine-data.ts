import { JourneyStage, ProductFamily, ColorPalette } from '../types';

export const PRODUCT_TABLE: ProductFamily[] = [
  { hour: 0, title: "Pregnancy Announcement Suite", description: "Editable announcement card, social graphic, ultrasound reveal, and family announcement templates." },
  { hour: 1, title: "Pregnancy Milestone Cards", description: "Printable/digital cards covering announcement, first heartbeat, first ultrasound, trimester milestones, kicks, nursery, and countdown." },
  { hour: 2, title: "Pregnancy Planner & Organizer", description: "Hyperlinked pregnancy planner covering appointments, preparation, questions, purchases, contacts, and important dates." },
  { hour: 3, title: "Baby Shower Games Bundle", description: "Printable games including baby trivia, predictions, advice cards, baby-name games, diaper raffle, and wishes for baby." },
  { hour: 4, title: "Baby Shower Seating & Signage Kit", description: "Editable seating chart, welcome sign, food labels, drink signs, gift table, cards-and-gifts signage, and directional signs." },
  { hour: 5, title: "Baby Shower Tabletop Collection", description: "Editable table numbers, place cards, food cards, favor tags, napkin cards, and thank-you tags." },
  { hour: 6, title: "Custom Baby Lullaby / Audio Keepsake", description: "Personalized song or spoken-word keepsake built around the baby's name, parents, family story, and hopes for the child." },
  { hour: 7, title: "Pregnancy & Baby Memory Book", description: "Drag-and-drop digital memory book covering pregnancy through baby's first year." },
  { hour: 8, title: "Custom Family / Baby Portrait", description: "Digital illustration product designed around parents, siblings, grandparents, or newborn family photographs." },
  { hour: 9, title: "Birth Story Video Template", description: "CapCut/Premiere-compatible structure for documenting pregnancy, labor, birth, first meeting, and newborn memories." },
  { hour: 10, title: "Baby Birth Star Map", description: "Personalized celestial artwork using baby's exact birth date, time, and location." },
  { hour: 11, title: "Birth / Blessing Typography Keepsake", description: "Printable artwork featuring baby's name, birth information, blessing, poem, scripture, family message, or original words." },
  { hour: 12, title: "Newborn Social Filter / AR Announcement", description: "Digital announcement effect for Instagram/TikTok/Snapchat-style sharing." },
  { hour: 13, title: "Animated Birth Announcement", description: "Animated video/eCard announcing baby's arrival with customizable name, date, time, weight, length, and photograph." },
  { hour: 14, title: "Digital Baby Guestbook", description: "Mobile-friendly page where family and friends can leave messages, photographs, audio notes, blessings, and advice for the child." },
  { hour: 15, title: "Baby Shower / Newborn Playlist", description: "Curated music structure organized around arrival, shower, nursery, relaxation, family gathering, or baby's first days." },
  { hour: 16, title: "Virtual Baby Celebration Backgrounds", description: "HD backgrounds for virtual baby showers, family introductions, announcements, and remote celebrations." },
  { hour: 17, title: "New Baby Social Announcement Pack", description: "Square posts, Stories, profile graphics, countdowns, pregnancy announcements, birth announcements, and family announcements." },
  { hour: 18, title: "Nursery & Baby Decor Cut Files", description: "SVG/DXF files for name signs, nursery signs, milestone plaques, banners, wall art, labels, and baby shower decorations." },
  { hour: 19, title: "3D Printable Baby Keepsakes", description: "STL concepts for name plaques, milestone tokens, announcement ornaments, family keepsakes, and nursery decorations." },
  { hour: 20, title: "Baby Preparation Budget & Timeline", description: "Interactive tracker for baby purchases, nursery preparation, appointments, shower expenses, hospital preparation, and postpartum logistics." },
  { hour: 21, title: "Letters to Baby Writing Workbook", description: "Structured prompts for parents, grandparents, siblings, and loved ones to write letters the child can read later." },
  { hour: 22, title: "Birth & Newborn Preparation Checklist", description: "Printable/digital preparation system covering hospital bag, documents, baby supplies, nursery, transportation, contacts, and first-week preparation." },
  { hour: 23, title: "Birth Announcement Photo Overlays", description: "Editable PNG overlays for newborn photography with name, birth date, birth time, weight, length, and optional custom wording." }
];

export const JOURNEY_ROUTING: Record<number, JourneyStage> = {
  1: 'THE BEGINNING', // Monday
  2: 'THE JOURNEY',   // Tuesday
  3: 'THE GATHERING', // Wednesday
  4: 'THE PREPARATION', // Thursday
  5: 'THE ARRIVAL',   // Friday
  6: 'THE FAMILY',    // Saturday
  0: 'THE LEGACY'     // Sunday
};

export const STYLES = [
  "Elegant heirloom", "Modern minimal", "Soft botanical", "Warm organic",
  "Whimsical storybook", "Celestial", "Vintage nursery", "Luxury neutral",
  "Scandinavian", "Rustic farmhouse", "Editorial", "Sacred minimalist",
  "Hand-painted watercolor", "Contemporary playful"
];

export const COLOR_PALETTES: ColorPalette[] = [
  { name: "Warm Heirloom", colors: ["#F7F1E8", "#D8C3A5", "#B7A58B", "#6F6255", "#2F2B27"] },
  { name: "Celestial Night", colors: ["#101827", "#263B63", "#C7A85A", "#E8DCC5", "#F7F4EC"] },
  { name: "Soft Botanical", colors: ["#F4F0E6", "#C8D2C0", "#AAB8A0", "#D8B9A8", "#4C5549"] },
  { name: "Luxury Blush", colors: ["#FFF9F9", "#EAD7D7", "#D4A373", "#A98467", "#6C584C"] },
  { name: "Nordic Mist", colors: ["#F8F9FA", "#E9ECEF", "#DEE2E6", "#CED4DA", "#ADB5BD"] }
];

export const TONES = [
  "Tender", "Joyful", "Hopeful", "Sophisticated", "Playful",
  "Heartfelt", "Reverent", "Peaceful", "Celebratory", "Heirloom-oriented"
];

export const PERSONAS = [
  "Expectant mother", "Expectant father", "Expectant couple", "Baby-shower host",
  "Grandparent", "Family member", "First-time parent", "Parent expecting another child",
  "Faith-oriented family", "DIY creator", "Professional event planner",
  "Memory-keeping parent", "Gift buyer", "Photographer", "Doula / birth professional",
  "Baby boutique owner"
];
