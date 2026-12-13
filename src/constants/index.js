const company = {
  name: "Pixart",
  email: "hello@yourdomain.com",
  phone: "+91 00000 00000",
  address: "Your office address, City",
};

const navLinks = [
  { label: "Home", href: "#hero" },
  { label: "Metros", href: "#showcase" },
  { label: "Banners", href: "#performance" },
  { label: "Posters", href: "#features" },
  { label: "Foodcarts", href: "#highlights" },
  { label: "Contact", href: "#contact" },
];

const noChangeParts = [
  "Object_84",
  "Object_37",
  "Object_34",
  "Object_12",
  "Object_80",
  "Object_35",
  "Object_36",
  "Object_13",
  "Object_125",
  "Object_76",
  "Object_33",
  "Object_42",
  "Object_58",
  "Object_52",
  "Object_21",
  "Object_10",
];

const performanceImages = [
  { id: "p1", src: "/performance1.png" },
  { id: "p2", src: "/performance2.png" },
  { id: "p3", src: "/performance3.png" },
  { id: "p4", src: "/performance4.png" },
  { id: "p5", src: "/performance5.jpg" },
  { id: "p6", src: "/performance6.png" },
  { id: "p7", src: "/performance7.png" },
];

const performanceImgPositions = [
  {
    id: "p1",
    left: 5,
    bottom: 65,
  },
  {
    id: "p2",
    right: 10,
    bottom: 60,
  },
  {
    id: "p3",
    right: -5,
    bottom: 45,
  },
  {
    id: "p4",
    right: -10,
    bottom: 0,
  },
  {
    id: "p5",
    left: 20,
    bottom: 50,
  },
  {
    id: "p6",
    left: 2,
    bottom: 30,
  },
  {
    id: "p7",
    left: -5,
    bottom: 0,
  },
];

const features = [
  { id: 1, icon: "/feature-icon1.svg", highlight: "Prime locations.", text: "Sites on arterial roads, junctions and metro corridors where traffic and footfall are highest.", styles: "left-5 lg:left-12 xl:left-20 top-[14%] opacity-0 max-w-[240px] xl:max-w-xs" },
  { id: 2, icon: "/feature-icon2.svg", highlight: "Premium printing.", text: "Weather-proof vinyl, colour-matched in-house, so your brand looks the same on every site.", styles: "right-5 lg:right-12 xl:right-20 top-[24%] opacity-0 max-w-[240px] xl:max-w-xs" },
  { id: 3, icon: "/feature-icon3.svg", highlight: "Day and night.", text: "Front-lit and back-lit faces keep your message working long after sunset.", styles: "left-5 lg:left-12 xl:left-20 top-[42%] opacity-0 max-w-[240px] xl:max-w-xs" },
  { id: 4, icon: "/feature-icon4.svg", highlight: "48-hour install.", text: "From approved artwork to a live site in two days, handled by our own crew.", styles: "right-5 lg:right-12 xl:right-20 top-[56%] opacity-0 max-w-[240px] xl:max-w-xs" },
  { id: 5, icon: "/feature-icon5.svg", highlight: "Proof of posting.", text: "Geo-tagged photos and monthly reports, so you always see what you paid for.", styles: "left-5 lg:left-12 xl:left-20 top-[70%] opacity-0 max-w-[240px] xl:max-w-xs" },
];

const featureSequence = [
  { videoPath: "/videos/feature-1.mp4", boxClass: ".box1", delay: 1 },
  { videoPath: "/videos/feature-2.mp4", boxClass: ".box2", delay: 0 },
  { videoPath: "/videos/feature-3.mp4", boxClass: ".box3", delay: 0 },
  { videoPath: "/videos/feature-4.mp4", boxClass: ".box4", delay: 0 },
  { videoPath: "/videos/feature-5.mp4", boxClass: ".box5", delay: 0 },
];

const footerLinks = [
  { label: "Privacy Policy", link: "#" },
  { label: "Terms of Use", link: "#" },
  { label: "Sales Policy", link: "#" },
  { label: "Legal", link: "#" },
  { label: "Site Map", link: "#" },
];

export {
  company,
  features,
  featureSequence,
  footerLinks,
  navLinks,
  noChangeParts,
  performanceImages,
  performanceImgPositions,
};
