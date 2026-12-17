/**
 * Automated Verification Test Suite for Real Content Sourcing & Branding
 */

const fs = require('fs');
const path = require('path');

const ROOT_DIR = __dirname;
let failures = 0;

function assert(condition, message) {
  if (!condition) {
    console.error(`❌ FAIL: ${message}`);
    failures++;
  } else {
    console.log(`✅ PASS: ${message}`);
  }
}

console.log('\n--- 1. Testing Primary Bengal Bits Logo from bengalbits.com ---');
const logoPath = path.join(ROOT_DIR, 'assets/bengalbits-logo.png');
assert(fs.existsSync(logoPath), 'assets/bengalbits-logo.png exists');

const html = fs.readFileSync(path.join(ROOT_DIR, 'index.html'), 'utf-8');
assert(
  html.includes('src="assets/bengalbits-logo.png"') || html.includes("src='assets/bengalbits-logo.png'"),
  'Strictly uses logo from bengalbits.com as primary logo in navbar'
);
assert(
  html.includes('href="#hero"') && html.includes('brand-bengal-bits'),
  'Logo is properly anchored on the left and links to #hero'
);

console.log('\n--- 2. Testing Robotorial Section & Required Projects ---');
assert(
  html.includes('A ROBOTICS AND AUTOMATION CLUB OF BENGAL BITS') ||
  html.includes('A Robotics and Automation Club of Bengal Bits'),
  'Robotorial section clearly framed as robotics & automation club'
);
assert(html.includes('Smart Dustbin'), 'Populated with "Smart Dustbin"');
assert(html.includes('Obstacle Avoidance Car'), 'Populated with "Obstacle Avoidance Car"');
assert(html.includes('Human Following Car'), 'Populated with "Human Following Car"');
assert(html.includes('Sensor Integration'), 'Populated with "Sensor Integration" details');

console.log('\n--- 3. Testing Content Sourcing (No Placeholders or Lorem Ipsum) ---');
assert(!html.toLowerCase().includes('lorem ipsum'), 'Does NOT contain "Lorem Ipsum"');
assert(!html.toLowerCase().includes('placeholder text'), 'Does NOT contain fake placeholder text');
assert(
  html.includes('Pioneering the next generation of intelligent robotics systems that reshape industries and enhance human capabilities'),
  'Contains exact mission statement extracted from live site'
);
assert(html.includes('Future in Motion'), 'Contains live tagline "Future in Motion"');

console.log('\n--- 4. Testing Real Team Profiles Sourced from Live Site ---');
const realTeam = [
  { name: 'Tanisha Seal', role: 'CEO' },
  { name: 'Tanya Singh', role: 'CO-FOUNDER' },
  { name: 'Arup Banerjee', role: 'LEAD STUDENT MENTOR' },
  { name: 'Pritam Panja', role: 'FINANCE MANAGER' },
  { name: 'Prithwi Biswas', role: 'MANAGEMENT HEAD' },
  { name: 'Samapti Gun', role: 'STUDENT MENTOR' },
  { name: 'Sachi Riya', role: 'STUDENT MENTOR' }
];

realTeam.forEach((member) => {
  assert(html.includes(member.name), `Real team member present: ${member.name}`);
  assert(html.includes(member.role), `Role present for ${member.name}: ${member.role}`);
});
assert(!html.includes('Kriti Gupta'), 'Kriti Gupta removed from mentors as requested');

// Tanya Singh card check
const tanyaCardMatch = html.match(/<!-- 2\. Tanya Singh[\s\S]*?<!-- 3\. Arup Banerjee/);
assert(
  tanyaCardMatch && tanyaCardMatch[0].includes('<span>BENGAL BITS</span>') && !tanyaCardMatch[0].includes('<span>ROBOTORIAL</span>'),
  'Tanya Singh card footer specifies BENGAL BITS co-founder, not Robotorial'
);

console.log('\n--- 5. Testing Real Contact & Organization Data ---');
assert(html.includes('robotorial.bb@gmail.com'), 'Contains real email: robotorial.bb@gmail.com');
assert(html.includes('+91 89021 59596'), 'Contains real phone: +91 89021 59596');
assert(html.includes('Budge Budge') && html.includes('Kolkata'), 'Contains Budge Budge, Kolkata address');
assert(html.includes('https://forms.gle/6Ccgp2iqodxVhiXv8'), 'Contains live Google Query Form link');
assert(
  html.includes('https://www.instagram.com/bengalbits.tech?cnvx=cXA5NmQwam4xMnFl'),
  'Contains exact Instagram profile link: https://www.instagram.com/bengalbits.tech?cnvx=cXA5NmQwam4xMnFl'
);
assert(
  html.includes('https://youtube.com/@bengalbits-bb?si=H2d7xK4dbq1-vbnf'),
  'Contains exact YouTube channel link: https://youtube.com/@bengalbits-bb?si=H2d7xK4dbq1-vbnf'
);
assert(
  html.includes('https://chat.whatsapp.com/BF2fxIBCUO1JOfbTjEHCpW'),
  'Contains exact WhatsApp link: https://chat.whatsapp.com/BF2fxIBCUO1JOfbTjEHCpW'
);

console.log('\n--- 6. Testing Removal of Legacy Gallery & Hardware Streamlining ---');
assert(!html.includes('Dimensions &amp; Weight') && !html.includes('Dimensions & Weight'), 'Removed "Dimensions & Weight" as requested');
assert(!html.includes('Enroll in Kit Lab'), 'Removed "Enroll in Kit Lab" as requested');
assert(!html.includes('id="gallery"'), 'Removed legacy gallery section as requested');

console.log('\n--- 7. Testing Real Workshop Image Assets & Infinite Marquee ---');
for (let i = 1; i <= 10; i++) {
  const pad = String(i).padStart(2, '0');
  const filename = `workshop-${pad}.jpg`;
  assert(fs.existsSync(path.join(ROOT_DIR, 'assets/workshop', filename)), `assets/workshop/${filename} exists`);
  assert(html.includes(`assets/workshop/${filename}`), `index.html includes ${filename}`);
}
assert(html.includes('marquee-wrapper') && html.includes('marquee-track'), 'Includes Infinite Auto-Scrolling Marquee strip');
assert(html.includes('hero-parallax-img') || html.includes('heroShowcaseImg'), 'Hero showcase image includes parallax float');
assert(fs.existsSync(path.join(ROOT_DIR, 'assets/hero-workshop.jpg')), 'assets/hero-workshop.jpg exists on disk');
assert(html.includes('assets/hero-workshop.jpg'), 'Front hero showcase displays assets/hero-workshop.jpg');
assert(html.includes('hover-lift-card'), 'Workshop and project cards include interactive hover lift');

console.log('\n--- 8. Testing New Dropdowns, Clean Hero & Sections ---');
assert(!html.includes('floating-hud-badge'), 'Removed bb.labs HUD badge from robot image');
assert(!html.includes('XR-ROBOTORIAL // MECH BENCH'), 'Removed XR-ROBOTORIAL from below robot image');
assert(!html.includes('data-filter="style"'), 'Removed style/technologies/overview pills');
assert(!html.includes('LIVE ROBOTICS WORKSHOP'), 'Removed LIVE ROBOTICS WORKSHOP badge from front hero image');
assert(html.includes('id="bbit"'), 'Contains Budge Budge Institute of Technology (BBIT) section');
assert(fs.existsSync(path.join(ROOT_DIR, 'assets/bbit-campus.jpg')), 'assets/bbit-campus.jpg exists on disk');
assert(html.includes('assets/bbit-campus.jpg'), 'BBIT section includes authentic campus photo (assets/bbit-campus.jpg)');
assert(html.includes('OFFICIAL CAMPUS COLLABORATION • NISCHINTAPUR, BUDGE BUDGE'), 'BBIT has official campus collaboration badge');
assert(
  html.includes('In collaboration with Budge Budge Institute of Technology (BBIT), Robotorial Club—the robotics arm of Bengal Bits—brings hands-on hardware engineering, student mentoring, and live prototype trials directly to college students.'),
  'BBIT has exact college collaboration description'
);
assert(!html.includes('Visit BBIT Lab'), 'Removed "Visit BBIT Lab"');
assert(!html.includes('Join BBIT Robotorial Workshop'), 'Removed "Join BBIT Robotorial Workshop"');
assert(!html.includes('BBIT Innovation &amp; Robotics Center'), 'Removed "BBIT Innovation & Robotics Center" from image');
assert(html.includes('id="school-outreach"'), 'Contains School Outreach & NGOs section');
assert(html.includes('CLASSES 3–8 STEM COLLABORATION'), 'School outreach has Classes 3-8 STEM collaboration pill');
assert(html.includes('Classes 3–8'), 'School outreach mentions Classes 3-8');

const outreachSectionMatch = html.match(/<section id="school-outreach"[\s\S]*?<\/section>/);
assert(outreachSectionMatch && !outreachSectionMatch[0].includes('Robotorial'), 'School outreach contains only Bengal Bits, no Robotorial');
assert(outreachSectionMatch && outreachSectionMatch[0].includes('object-top'), 'School outreach image uses object-top so all faces remain visible');

assert(html.includes('nav-dropdown') && html.includes('Budge Budge Institute of Technology'), 'Navbar contains BBIT in Robotorial Club dropdown');
assert(html.includes('nav-dropdown') && html.includes('School Outreach &amp; NGOs'), 'Navbar contains School Outreach in Workshops dropdown');
assert(html.includes('https://forms.gle/6Ccgp2iqodxVhiXv8') && html.includes('target="_blank"'), 'Join Workshop opens Google Form in new tab');

console.log('\n--- 9. Testing Startup Announcement Modal (Promotional Poster Popup) ---');
const posterPath = path.join(ROOT_DIR, 'assets/winter-workshop-poster.jpg');
assert(fs.existsSync(posterPath), 'assets/winter-workshop-poster.jpg exists on disk');

const jsContent = fs.readFileSync(path.join(ROOT_DIR, 'scripts/main.js'), 'utf-8');
assert(jsContent.includes('const SHOW_ANNOUNCEMENT_MODAL = true;'), 'SHOW_ANNOUNCEMENT_MODAL flag is defined as true');
assert(jsContent.includes('sessionStorage'), 'Uses sessionStorage for intelligent first-open display logic');
assert(jsContent.includes('showModal()'), 'Uses native showModal() API');

assert(html.includes('id="announcementModal"'), 'index.html contains <dialog id="announcementModal">');
assert(html.includes('closedby="any"'), 'Dialog contains closedby="any" for light-dismiss');
assert(html.includes('assets/winter-workshop-poster.jpg'), 'Modal references Winter Workshop 2026 poster image');
assert(html.includes('id="closeAnnouncementBtn"'), 'Modal contains circular close button');
assert(html.includes('id="announcementRegisterBtn"'), 'Modal contains prominent Register Now button');

const cssContent = fs.readFileSync(path.join(ROOT_DIR, 'styles/main.css'), 'utf-8');
assert(cssContent.includes('rgba(15, 23, 42, 0.7)'), 'CSS backdrop uses rgba(15, 23, 42, 0.7)');
assert(cssContent.includes('backdrop-filter: blur(6px)'), 'CSS backdrop uses backdrop-filter: blur(6px)');
assert(cssContent.includes('max-height: 75vh'), 'Poster image uses max-height: 75vh');
assert(cssContent.includes('object-fit: contain'), 'Poster image uses object-fit: contain');
assert(cssContent.includes('overscroll-behavior: contain'), 'Contains overscroll-behavior: contain on dialog and backdrop');

console.log('\n==========================================');
if (failures === 0) {
  console.log('🎉 ALL REAL DATA & BRANDING TESTS PASSED!');
  process.exit(0);
} else {
  console.error(`💥 ${failures} TEST(S) FAILED.`);
  process.exit(1);
}
