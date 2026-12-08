// Edit this file to change your details everywhere on the site.
const site = {
  name: "Waheed Arshad",
  title: "Waheed Arshad – Excel, VBA & AI Automation Expert",
  description:
    "Excel automation, VBA, data cleaning, dashboards and n8n / AI workflow automation for businesses worldwide. Plus a blog with practical guides and tools.",
  url: "https://www.waheedfreelancer.com",
  whatsapp: "923336630418", // digits only, used for wa.me links
  email: "waheedfreelancing@gmail.com", // add your email, e.g. "hello@waheedfreelancer.com", and it appears on Contact and legal pages
  // Web3Forms access key for the contact form. It is public by design: it only lets the form send
  // messages to your inbox. Manage it at https://app.web3forms.com
  web3formsKey: "50b2046e-dcc6-47d9-8d66-5139bb92c122",
  fiverr: "", // full profile URL (optional)
  upwork: "", // full profile URL (optional)
  linkedin: "", // full profile URL (optional)
  country: "Pakistan",
  yearsExperience: "20+",
  projects: "1,000+",
  amazonAssociate: false, // set to true once you join Amazon Associates; adds the required statement
  legalUpdated: "19 November 2026",
};

export default site;
export const waLink = (text = "Hi Waheed, I need help with") =>
  `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(text)}`;
