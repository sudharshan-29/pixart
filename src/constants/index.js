// Edit these once and the whole site updates.
export const company = {
  name: "Pixart",
  email: "hello@yourdomain.com", // TODO: real email (quote form opens a mail to this address)
  phone: "+91 00000 00000", // TODO: real phone
  address: "Your office address, City", // TODO
};

export const navLinks = [
  { label: "Home", href: "#hero" },
  { label: "Hoardings", href: "#features" },
  { label: "Formats", href: "#formats" },
  { label: "Work", href: "#performance" },
  { label: "Why Pixart", href: "#highlights" },
  { label: "Contact", href: "#contact" },
];

// Positions for the portfolio collage (see Performance.jsx)
export const performanceImgPositions = [
  { id: "p1", left: 5, bottom: 65 },
  { id: "p2", right: 10, bottom: 60 },
  { id: "p3", right: -5, bottom: 45 },
  { id: "p4", right: -10, bottom: 0 },
  { id: "p5", left: 20, bottom: 50 },
  { id: "p6", left: 2, bottom: 30 },
  { id: "p7", left: -5, bottom: 0 },
];

// Shown beside the spinning 3D hoarding; `ad` is the creative shown on it
export const features = [
  { id: 1, icon: "/feature-icon1.svg", highlight: "Prime locations.", text: "Sites on arterial roads, junctions and metro corridors where traffic and footfall are highest.", styles: "left-5 md:left-20 top-[20%] opacity-0" },
  { id: 2, icon: "/feature-icon2.svg", highlight: "Premium printing.", text: "Weather-proof vinyl, colour-matched in-house, so your brand looks the same on every site.", styles: "right-5 md:right-20 top-[30%] opacity-0" },
  { id: 3, icon: "/feature-icon3.svg", highlight: "Day and night.", text: "Front-lit and back-lit faces keep your message working long after sunset.", styles: "left-5 md:left-20 top-[50%] opacity-0" },
  { id: 4, icon: "/feature-icon4.svg", highlight: "48-hour install.", text: "From approved artwork to a live site in two days, handled by our own crew.", styles: "right-5 md:right-20 top-[70%] opacity-0" },
  { id: 5, icon: "/feature-icon5.svg", highlight: "Proof of posting.", text: "Geo-tagged photos and monthly reports, so you always see what you paid for.", styles: "left-5 md:left-20 top-[90%] opacity-0" },
];

export const formats = [
  { id: "hoardings", title: "Hoardings", text: "Large-format unipoles, gantries and rooftop sites that dominate the skyline.", wide: true },
  { id: "metros", title: "Metros", text: "Stations, concourses and trains: a captive audience, every commute." },
  { id: "banners", title: "Banners", text: "Pole and street banners for launches, sales and events." },
  { id: "posters", title: "Posters", text: "Wall and bus-shelter posters for dense neighbourhood reach." },
  { id: "foodcarts", title: "Foodcarts", text: "Branded carts that bring your message to markets and street corners." },
];

export const steps = [
  { n: "01", title: "Choose your sites", text: "Tell us your city, audience and budget. We shortlist the best-fit locations." },
  { n: "02", title: "Share your creative", text: "Send artwork, or let our design team build it with you." },
  { n: "03", title: "We print and install", text: "In-house printing and our own crew put your campaign live in 48 hours." },
  { n: "04", title: "Track and report", text: "Geo-tagged proof of posting and regular reports for every site." },
];

export const footerLinks = [
  { label: "Privacy Policy", link: "#" },
  { label: "Terms of Use", link: "#" },
  { label: "Site Map", link: "#" },
];
