import { site } from "@/data/site";

/**
 * Shown on the home page, and repeated word for word to search engines and in
 * /llms.txt. Each answer has to make sense when it is quoted on its own.
 */
export const faq = [
  {
    question: "What is Aathryx Atelier?",
    answer:
      "Aathryx Atelier is an ad agency. We make commercials, launch films, event coverage and photo campaigns for brands, venues, products and live shows.",
  },
  {
    question: "What can we hire you for?",
    answer:
      "Commercials, launch films, event coverage, photo campaigns and reels for social. If it doesn't fit one of those, ask anyway.",
  },
  {
    question: "What have you worked on?",
    answer:
      "Films from the Walker World festival in Bhubaneswar, the Enigma club and a Shradha Mishra concert, plus Lipstick and House of Desire for Cook My Content. In stills: Urfi Javed, Laqshay Kapoor, Amaal Mallik, Kailash Kher, Javed Ali, Chaar Diwaari and Mohammed Irfan.",
  },
  {
    question: "Who is behind the camera?",
    answer: `${site.photographer.name}, the photographer and filmmaker behind the work of Aathryx Atelier.`,
  },
  {
    question: "How do we start?",
    answer: `Message Aathryx Atelier on WhatsApp at ${site.phone} or write to ${site.email}. Tell us what you need, what people should do after seeing it, and when it has to be ready.`,
  },
];
