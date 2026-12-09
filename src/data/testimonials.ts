export interface TestimonialItem {
  id: string;
  quote: string;
  clientName: string;
  eventType: string;
  location: string;
  note?: string;
}

/**
 * Placeholder client testimonials — replace with verified client reviews before launch.
 */
export const TESTIMONIALS_DATA: TestimonialItem[] = [
  {
    id: "test-01",
    quote:
      "Aarav didn’t just photograph our wedding—he preserved the exact warmth of the pheras, the music of the sangeet, and every unspoken glance between our families.",
    clientName: "Ananya & Devansh Kapoor",
    eventType: "Three-Day Royal Palace Wedding",
    location: "Udaipur, Rajasthan",
    note: "Placeholder Review",
  },
  {
    id: "test-02",
    quote:
      "Our annual cultural gala in Mumbai required discretion, speed, and an editorial eye. Every single frame looked as though it belonged in Vogue India.",
    clientName: "Meera Singhania",
    eventType: "Corporate & Cultural Gala",
    location: "Mumbai, Maharashtra",
    note: "Placeholder Review",
  },
  {
    id: "test-03",
    quote:
      "From the sunlit marigold haldi to the final encore on the sangeet stage, his team captured the soul of our celebration without ever intruding on the moment.",
    clientName: "Rohan & Tara Malhotra",
    eventType: "Haldi, Sangeet & Reception",
    location: "Jaipur, Rajasthan",
    note: "Placeholder Review",
  },
  {
    id: "test-04",
    quote:
      "Opening our wedding gallery felt like reliving all five days in slow motion. The attention to light, jewellery details, and fleeting expressions is unmatched.",
    clientName: "Vikramaditya & Naina Oberoi",
    eventType: "Private Estate Celebration",
    location: "New Delhi",
    note: "Placeholder Review",
  },
  {
    id: "test-05",
    quote:
      "Our intimate engagement in Udaipur felt effortless. Aarav guided us gently into the golden hour light and delivered frames that feel like fine-art cinema.",
    clientName: "Kavya & Arjun Deshmukh",
    eventType: "Destination Engagement",
    location: "Lake Pichola, Udaipur",
    note: "Placeholder Review",
  },
  {
    id: "test-06",
    quote:
      "Every guest at my father’s 60th jubilee felt seen and celebrated. The candid portraits of three generations together are now our family’s most treasured heirloom.",
    clientName: "Siddharth Raheja",
    eventType: "Milestone Birthday Jubilee",
    location: "South Mumbai",
    note: "Placeholder Review",
  },
];
