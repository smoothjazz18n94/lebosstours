// `image` fields are intentionally empty: add a path (e.g. "/img/accra.jpg" in /public) to replace the illustration.
export const DESTINATIONS = [
  { id: "accra", name: "Accra", tag: "City Life & Culture", image: "/img/jamestown-palace.jpg", scene: "city", a: "#2f6b5a", b: "#e0b868", alt: "Colourful painted facade of a traditional palace in Jamestown, Accra",
    text: "Discover the capital through its landmarks, markets, contemporary culture, local cuisine, and coastal atmosphere." },
  { id: "cape-coast", name: "Cape Coast & Elmina", tag: "Heritage & History", image: "/img/cape-coast-aerial.jpg", scene: "fort", a: "#274e63", b: "#d9a86c", alt: "Aerial view of the white-walled Cape Coast Castle beside the Atlantic",
    text: "Explore Ghana's historic coastal forts and castles through thoughtful heritage experiences that respect the history and significance of these places." },
  { id: "kakum", name: "Kakum National Park", tag: "Into the Rainforest", image: "/img/kakum.jpg", scene: "forest", a: "#1d4a38", b: "#a9c27a", alt: "Canopy walkway above Kakum rainforest",
    text: "Experience Ghana's rainforest and its famous canopy walkway." },
  { id: "ada", name: "Ada", tag: "Coastal & Riverside Escapes", image: "/img/Ada.jpg", position: "50% 72%", scene: "water", a: "#2b6f7a", b: "#f0cf8e", alt: "A calm river with a covered pontoon boat moored at a wooden jetty, palms along the bank and a small wooded island beyond",
    text: "Discover relaxing waterfront experiences, river scenery, and coastal adventures." },
  { id: "aburi", name: "Aburi", tag: "Nature & Retreats", image: "/img/aburi-palms.jpg", scene: "hills", a: "#3a6a3c", b: "#cfd89a", alt: "Avenue of tall royal palms in Aburi Botanical Gardens",
    text: "Enjoy botanical gardens, mountain scenery, and a refreshing escape from the city." },
  { id: "volta", name: "Volta Region", tag: "Nature & Discovery", image: "/img/volta.jpg", scene: "falls", a: "#24543f", b: "#b7d3b0", alt: "Waterfall in the Volta Region",
    text: "Explore waterfalls, green landscapes, local communities, and cultural attractions." },
];
export const SERVICES = [
  ["Custom Itinerary Planning", "A day-by-day plan built from your dates, interests, pace, and budget, refined with you until it fits."],
  ["City Tours & Cultural Tours", "Markets, landmarks, food, music, and neighbourhoods, with local context that guidebooks leave out."],
  ["Heritage & History Tours", "Thoughtful visits to Ghana's forts, castles, and historic sites, paced with respect for their significance."],
  ["Private Tours & Group Tours", "Travel as a couple, a family, or a private group, with an itinerary shaped around your party."],
  ["Airport Pickup & Transportation", "Arrival transfers and transport between destinations, arranged to match your schedule."],
  ["Hotel & Accommodation Booking Assistance", "Help finding and booking stays that suit your budget and location, subject to availability and your confirmation."],
  ["Event & Experience Curation", "Celebrations, special occasions, and unique local experiences planned with attention to detail."],
  ["Personalized Concierge Services", "A personal point of contact for the details that make travel easier: special requests, reservations, local recommendations, and on-the-ground support, arranged on request."],
  ["Full Travel Assistance", "One point of contact before and during your trip, so questions get answered quickly."],
];
export const STEPS = [
  ["Tell Us About Your Trip", "Share your travel dates, group size, preferred destinations, interests, and approximate budget."],
  ["Let's Plan Together", "We discuss your preferences and collaboratively develop an itinerary tailored to your needs."],
  ["Confirm Your Arrangements", "Review the proposed itinerary, pricing, inclusions, transportation, accommodation assistance, and other arrangements before confirming."],
  ["Enjoy Ghana", "Travel with a thoughtfully prepared plan and support from Le Boss Tours according to the arrangements agreed upon."],
];
export const VALUES = ["Personalized planning", "Clear communication", "Cultural respect", "Thoughtful organization", "Experiences shaped around the traveler", "A stress-free planning experience"];
export const NAV = [["Home", "#home"], ["Destinations", "#destinations"], ["Experiences", "#experiences"], ["How It Works", "#how"], ["About Us", "#about"], ["Contact", "#contact"]];
export const EXPERIENCE_OPTIONS = ["Custom itinerary", "City & cultural tours", "Heritage & history", "Private or group tour", "Airport pickup & transport", "Accommodation assistance", "Event curation", "Personalized concierge", "Full travel assistance"];

// Extra photographs shown in the gallery strip. Replace or reorder freely.
export const GALLERY = [
  { src: "/img/cape-coast-ramparts.jpg", alt: "Cannons along the ramparts of Cape Coast Castle, facing the sea" },
  { src: "/img/aburi-walk.jpg", alt: "A visitor walking beneath tall palms on the lawns of Aburi Gardens" },
  { src: "/img/courtyard.jpg", alt: "White colonial courtyard with a red staircase and a palm tree" },
  { src: "/img/modernist-church.jpg", alt: "Modernist white church tower with decorative lattice panels against a blue sky" },
  { src: "/img/nkrumah-mausoleum.jpg", alt: "A tall marble memorial monument topped with a star, set against a deep blue sky and ringed by reflecting pools" },
  { src: "/img/nkrumah-quote-wall.jpg", alt: "A white wall with a large black star and a quotation by Dr. Kwame Nkrumah in black lettering" },
  { src: "/img/i-love-accra.jpg", alt: "Giant green letters spelling ACCRA with a red I and a yellow heart bearing a black star" },
  { src: "/img/event-selfie.jpg", alt: "Two smiling men take a selfie under a large tree at an outdoor event in the sunshine" },
];

// Real tour photographs. Captions are descriptive: confirm place names before launch.
export const PHOTOS = {
  airport: { src: "/img/airport-akwaaba.jpg", w: 1600, h: 1200, alt: "A family in Akwaaba kente scarves holding a Ghana flag beneath the Akwaaba welcome sign in the airport arrivals hall", caption: "From the moment you land: airport pickup and transport, arranged around your schedule." },
  ussher: { src: "/img/ussher-fort.jpg", w: 1100, h: 1467, alt: "A man in a Le Boss Tours T-shirt and a smiling visitor at the arched entrance of Ussher Fort", caption: "Exploring Ussher Fort, Accra" },
  curacao: { src: "/img/curacao-visitors.jpg", w: 1100, h: 1467, alt: "Four visitors holding Curaçao flags in the whitewashed courtyard of Cape Coast Castle", caption: "Visitors with Curaçao flags at Cape Coast Castle" },
};
export const MOMENTS = [
  { src: "/img/cape-coast-courtyard.jpg", w: 1100, h: 1467, tag: "Heritage", caption: "Cape Coast Castle courtyard", alt: "A man in white linen leans on a bronze cannon beside a pile of cannonballs in the courtyard of Cape Coast Castle" },
  { src: "/img/craft-stall.jpg", w: 1100, h: 1467, tag: "Culture", caption: "Beads, kente and Adinkra art", alt: "A craft stall hung with colourful beaded necklaces, kente cloth and Adinkra-inspired wall art" },
  { src: "/img/castle-drawbridge.jpg", w: 1100, h: 1467, tag: "Heritage", caption: "The castle drawbridge", alt: "A wooden drawbridge with iron chains leading into a whitewashed coastal castle" },
  { src: "/img/door-of-return.jpg", w: 1100, h: 1467, tag: "Heritage", caption: "The Door of Return", alt: "A visitor stands in the arched stone gateway beneath the Door of Return sign" },
  { src: "/img/coconut-vendor.jpg", w: 1100, h: 1467, tag: "Flavour", caption: "Fresh coconut, roadside", alt: "A family drinks fresh coconut water at a roadside vendor's stall beside a busy street" },
  { src: "/img/door-of-return-pointing.jpg", w: 1100, h: 1467, tag: "Heritage", caption: "Looking up at history", alt: "A visitor in a yellow top points up at the Door of Return sign above an arched black door" },
  { src: "/img/aburi-palms-joy.jpg", w: 1100, h: 1467, tag: "Nature", caption: "Under the royal palms", alt: "A visitor in a striped dress raises her arms beneath towering royal palms lining a garden path" },
  { src: "/img/beach-horseback.jpg", w: 1100, h: 1467, tag: "Adventure", caption: "Horseback by the sea", alt: "A visitor on horseback in the shallow surf of a sandy beach, with waves breaking behind" },
  { src: "/img/memorial-portraits.jpg", w: 1100, h: 1467, tag: "Culture", caption: "Portraits of national figures", alt: "Illustrated portrait panels with coloured halos and kente-patterned borders framed on a textured wall" },
];

// Host photographs, cropped from the Le Boss Tours promotional flyer. Swap in original files when available.
export const HOST = {
  name: "Rick",
  portrait: { src: "/img/rick-portrait.jpg", w: 920, h: 1428, alt: "Rick, host of Le Boss Tours, standing in a striped linen shirt and tinted glasses in an art gallery" },
  closeup: { src: "/img/rick-closeup.jpg", w: 660, h: 835, alt: "Close-up portrait of Rick smiling with his hand at his chin" },
  arch: { src: "/img/rick-independence-arch.jpg", w: 746, h: 860, alt: "Rick sitting on a stone ledge in front of the Independence Arch in Accra" },
};

export const HERITAGE = [
  { src: "/img/dungeon-sign.jpg", w: 1100, h: 1467, alt: "A carved wooden sign reading Female Slave Dungeons above a stone doorway", caption: "The entrance to the female dungeons" },
  { src: "/img/dungeon-wreaths.jpg", w: 1100, h: 1467, alt: "A vaulted stone dungeon room with wreaths placed along the far wall", caption: "Wreaths placed along the wall" },
];
