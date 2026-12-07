export const business = {
  name: "Dhasu Event Organiser",
  shortName: "Dhasu",
  proprietor: "Hasmukh Lodaya",
  phoneDisplay: "+91 98336 30600",
  whatsapp: process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "919833630600",
  email: "hasmukhlodaya@gmail.com",
  alternateEmail: "hasmukh_djdhasu@yahoo.in",
  established: "2008",
  years: "18+",
  office: "F/3, Ratnadeep Colony, Shastri Nagar, Off L.B.S. Marg, Bhandup West, Mumbai 400078",
  equipmentBase: "Datta Mandir Road, Industrial Area, Bhandup West, Mumbai",
  hours: "Daily, 9:00 AM – 8:00 PM",
  serviceArea: "Bhandup, Mulund, Nahur, Kanjurmarg, Ghatkopar, Thane and across Mumbai",
};

export const services = [
  {
    number: "01",
    title: "Weddings & Sangeet",
    eyebrow: "THE BIG CELEBRATION",
    description: "From the first beat of the Sangeet to the final dance, we create a celebration that feels unmistakably yours.",
    items: ["Wedding & Sangeet production", "Engagements and Mehndi", "Choreography support", "Anniversary celebrations"],
    image: "https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=1200&q=85",
    alt: "Elegant wedding celebration with warm lighting",
    price: "Packages from ₹20,000",
  },
  {
    number: "02",
    title: "DJ, Sound & Lighting",
    eyebrow: "TURN UP THE MOMENT",
    description: "A powerful, well-balanced sound setup and lighting that transforms a venue into your own dance floor.",
    items: ["DJ for Bollywood, Garba, retro & EDM", "Professional PA and sound rental", "Concert and stage lighting", "LED dance floor and karaoke"],
    image: "https://images.unsplash.com/photo-1501386761578-eac5c94b800a?auto=format&fit=crop&w=1200&q=85",
    alt: "Live music stage with concert lighting",
    price: "Customised to your venue",
  },
  {
    number: "03",
    title: "Family & Social Events",
    eyebrow: "MADE FOR EVERY MILESTONE",
    description: "Thoughtful entertainment for the moments your family will talk about long after the day is over.",
    items: ["Birthdays and kids’ parties", "Baby showers and Godh Bharai", "Naming ceremonies", "Housewarmings and society festivals"],
    image: "https://images.unsplash.com/photo-1530103862676-de8c9debad1d?auto=format&fit=crop&w=1200&q=85",
    alt: "Colorful family party decorations",
    price: "Celebrations from ₹20,000",
  },
  {
    number: "04",
    title: "Corporate & Community",
    eyebrow: "PRODUCED WITH PURPOSE",
    description: "Reliable event support for teams, brands, communities and large gatherings.",
    items: ["Corporate meetings & conferences", "Team building and trade shows", "Society festivals and Navratri", "New Year and cultural events"],
    image: "https://images.unsplash.com/photo-1506157786151-b8491531f063?auto=format&fit=crop&w=1200&q=85",
    alt: "Live event stage with a large audience",
    price: "Tailored event proposals",
  },
];

export const packages = [
  {
    name: "The Celebration",
    type: "Birthday · Anniversary · Party",
    price: "₹20,000–₹25,000",
    note: "A lively setup for personal milestones and intimate celebrations.",
    includes: ["DJ and music setup", "Sound system", "Basic event lighting", "Planning coordination"],
  },
  {
    name: "The Wedding Edit",
    type: "Wedding · Sangeet · Engagement",
    price: "₹20,000–₹35,000",
    note: "A coordinated production for your most memorable occasions.",
    includes: ["DJ and sound production", "Stage and lighting options", "Event timeline support", "Add-on artist coordination"],
    featured: true,
  },
  {
    name: "The Grand Gathering",
    type: "Festival · Corporate · Large event",
    price: "Custom quote",
    note: "A flexible production plan shaped around your venue and audience.",
    includes: ["Venue-specific production", "Sound and lighting plan", "Anchor / artist options", "On-ground coordination"],
  },
];

export const gallery = [
  { category: "Wedding", title: "A night to remember", image: "https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=900&q=85", alt: "Wedding reception decor" },
  { category: "DJ & Stage", title: "Lights up, music on", image: "https://images.unsplash.com/photo-1501386761578-eac5c94b800a?auto=format&fit=crop&w=900&q=85", alt: "DJ and stage lights at a live music event" },
  { category: "Family", title: "A little more magic", image: "https://images.unsplash.com/photo-1530103862676-de8c9debad1d?auto=format&fit=crop&w=900&q=85", alt: "Party balloons and decorations" },
  { category: "Corporate", title: "Made to bring people together", image: "https://images.unsplash.com/photo-1506157786151-b8491531f063?auto=format&fit=crop&w=900&q=85", alt: "Audience gathered at a live event" },
  { category: "Wedding", title: "The grand entrance", image: "https://images.unsplash.com/photo-1464366400600-7168b8af9bc3?auto=format&fit=crop&w=900&q=85", alt: "Wedding venue setup" },
  { category: "DJ & Stage", title: "Feel every beat", image: "https://images.unsplash.com/photo-1501386761578-eac5c94b800a?auto=format&fit=crop&w=900&q=85", alt: "Live music festival stage" },
];

export const testimonials = [
  {
    quote: "Paisa vasool. The team was systematic, supportive and courteous throughout the event.",
    name: "Customer feedback",
    context: "Event service review",
  },
  {
    quote: "Good DJ, professional coordination, and the team followed the brief we shared.",
    name: "Customer feedback",
    context: "DJ and event production",
  },
  {
    quote: "A helpful team that made the celebration feel organised and enjoyable.",
    name: "Customer feedback",
    context: "Family celebration",
  },
];
