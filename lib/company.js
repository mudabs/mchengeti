// Published company and contact details: https://www.mchengeti.co.zw/
export const company = {
  name: "Mchengeti",
  city: "Zvishavane",
  country: "Zimbabwe",
  hours: "24/7",
  address: "6 Masvingo Road, Mandava, Zvishavane",
  motto: "Pfuma yenyu, chengetedzo yedu.",
  coverage: ["Zvishavane", "Mandava"],
  contacts: [
    { display: "0771 329 598", international: "+263771329598" },
    { display: "0771 647 577", international: "+263771647577" },
  ],
  social: [
    {
      name: "Facebook",
      url: "https://www.facebook.com/profile.php?id=61597506796220",
    },
    { name: "Instagram", url: "https://www.instagram.com/mchengetisecurity/" },
    { name: "TikTok", url: "https://www.tiktok.com/@mchengetisecurity" },
    {
      name: "LinkedIn",
      url: "https://www.linkedin.com/company/mchengetisecurity/",
    },
  ],
};

export const guardingServices = [
  {
    id: "standing-guards",
    name: "Standing guards",
    image: "/images/standing-guard-on-duty.webp",
    alt: "A female Mchengeti guard in a black jersey, gray shirt and gray skirt on duty at a gatehouse",
    summary: "On-site guards for gates, visitor access and regular patrols.",
    description:
      "Mchengeti provides vetted guards for homes, shops, industrial premises and mines. Ask the team to plan shifts around opening hours or arrange a round-the-clock post.",
    settings: "Residential estates, shops, industrial sites and mines",
  },
  {
    id: "armed-guards",
    name: "Armed guards",
    image: "/images/armed-pair.webp",
    alt: "Two Mchengeti guards on duty, one with a slung long gun and one with a holstered sidearm",
    summary: "Ask about an armed guard stationed at your premises.",
    description:
      "For a dedicated armed post, share your location, operating hours and site requirements. The team can confirm availability. For an emergency, call the control room directly.",
    settings: "Commercial compounds, warehouses and industrial sites",
  },
  {
    id: "canine-services",
    name: "Canine services",
    image: "/images/canine-training.webp",
    alt: "A handler supervises a German shepherd gripping a trainer’s padded bite sleeve in a fenced yard",
    summary: "Enquire about handler-led patrols for larger properties.",
    description:
      "Tell the team about your perimeter, operating hours and the people using the site. They can confirm whether canine coverage is available for your location.",
    settings: "Large estates, yards and distribution premises",
  },
];

export const additionalServices = [
  {
    id: "rapid-response",
    name: "Rapid response",
    image: "/images/rapid-response-aqua.webp",
    alt: "White Toyota Aqua with Mchengeti Rapid Response door markings, parked under trees",
    description:
      "The control room dispatches local rapid response teams to emergencies in and around Zvishavane. Use the 24-hour phone numbers for urgent assistance.",
  },
  {
    id: "alarm-systems",
    name: "Alarm systems",
    image: "/images/monitored-alarm.webp",
    alt: "A wall-mounted intruder alarm keypad beside an entrance",
    description:
      "Door and window contacts, motion sensors and panic buttons can connect your property to the control room for round-the-clock monitoring.",
  },
  {
    id: "cctv-surveillance",
    name: "CCTV surveillance",
    image: "/images/cctv-camera.webp",
    alt: "An outdoor security camera watching over a commercial courtyard",
    description:
      "The team supplies and installs cameras with night vision and remote viewing, so you can check your premises from a phone.",
  },
  {
    id: "access-control",
    name: "Access control",
    image: "/images/entry-reader.webp",
    alt: "An access card held up to an electronic reader at an office entrance",
    description:
      "Manage entry to your property with card readers, keypads or biometric access points.",
  },
  {
    id: "risk-assessment",
    name: "Risk assessment",
    image: "/images/site-assessment.webp",
    alt: "A Mchengeti supervisor and property manager assessing a site entrance",
    description:
      "Arrange a site visit to review existing security measures and receive recommendations suited to the property.",
  },
];

export const services = [...guardingServices, ...additionalServices];

export const testimonials = [
  {
    role: "Business Owner",
    location: "Zvishavane CBD",
    quote:
      "Mchengeti Security has been protecting our business premises in Zvishavane with complete professionalism. Their guards are alert, disciplined, and reliable.",
  },
  {
    role: "Homeowner",
    location: "Forit, Zvishavane",
    quote:
      "Having Mchengeti’s alarm and response team watching over our home gives our family real peace of mind day and night.",
  },
  {
    role: "Operations Manager",
    location: "Zvishavane Industrial Area",
    quote:
      "Fast response times and courteous management. They assessed our site vulnerabilities and installed reliable CCTV coverage.",
  },
];

// "While you're away" slideshow: two scenes that play in a loop.
export const awayScenes = [
  {
    id: "home",
    label: "Leaving home",
    image: "/images/away/home-departure.webp",
    alt: "A Mchengeti guard helping a family load their suitcases into the car as they set off on holiday",
    focus: "50% 50%",
    title: "Off on holiday",
    text: "The family packs the car, and their Mchengeti guard lends a hand before taking his post at the gate.",
  },
  {
    id: "calm",
    label: "Peace of mind",
    image: "/images/away/home-calm.webp",
    alt: "The family relaxing at a picnic in the park while, back home, a Mchengeti guard stands watch at their gate",
    focus: "50% 50%",
    title: "Switched off, not worried",
    text: "While the family enjoys a picnic in the park, their guard stands watch at the gate. They can relax knowing home is in safe hands.",
  },
  {
    id: "factory",
    label: "At the factory",
    image: "/images/away/factory-closing.webp",
    alt: "A factory manager leaving through the gate, chatting with a Mchengeti guard who logs his exit while a second guard stands on standby",
    focus: "50% 50%",
    title: "Closing up for the day",
    text: "The manager signs out at the gate, and Mchengeti guards stay on standby through the night.",
  },
];
