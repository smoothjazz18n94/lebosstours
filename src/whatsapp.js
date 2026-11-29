import { WHATSAPP_NUMBER } from "./config.js";
export const waLink = (text) => `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`;
export const MESSAGES = {
  general: "Hello Le Boss Tours, I'm interested in planning a trip to Ghana. I'd like to discuss destinations, dates, group size, and budget.",
  itinerary: "Hello Le Boss Tours, I'd like a personalized travel itinerary. My travel dates are [DATES], group size is [NUMBER], and my preferred budget is [BUDGET].",
  host: "Hello Le Boss Tours, I'd like to talk to Rick about planning a trip to Ghana. I'd like to discuss destinations, dates, group size, and budget.",
  destination: (d) => `Hello Le Boss Tours, I'm interested in exploring ${d}. Please help me plan an experience.`,
};
