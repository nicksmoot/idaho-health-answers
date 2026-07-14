import { PrismaClient } from "@prisma/client";
import { slugify } from "../src/lib/format";

const prisma = new PrismaClient();

const ARTICLES = [
  {
    topic: "Diabetes",
    title: "Why does my blood sugar spike in the morning?",
    helpful: 312,
    reads: 4210,
    expertName: "Dr. Jane Smith",
    expertCredentials: "MD",
    org: "Heritage Health, Coeur d’Alene",
    initials: "JS",
    color: "#16785F",
    market: "Coeur d’Alene",
    paperName: "Coeur d’Alene Press",
    date: "2026-06-14",
    question:
      "Every morning my blood sugar is high even though I haven’t eaten since dinner. Why does this happen and is it dangerous?",
    shortAnswer:
      "Morning highs are usually the “dawn effect” — normal hormones that rise overnight. It’s common and manageable, but a steady pattern is worth a chat with your provider.",
    nextSteps: [
      "Check your sugar at bedtime and again on waking for a week, and write both numbers down.",
      "Go easy on large, carb-heavy snacks late at night.",
      "Take a 10–15 minute walk after dinner.",
      "Bring your log to your next visit — it helps far more than a single reading.",
    ],
    urgentCare:
      "Seek care or call 911 for very high readings with vomiting, confusion, fruity-smelling breath, or trouble staying awake — these can signal a diabetic emergency.",
    sponsorNote:
      "Many Idaho clinics offer free diabetes education and a care coordinator — ask your provider what’s available near you.",
  },
  {
    topic: "Mental Health",
    title: "Is it normal to feel anxious all the time?",
    helpful: 486,
    reads: 6880,
    expertName: "Dr. Marcus Bell",
    expertCredentials: "PsyD",
    org: "Terry Reilly Health Services, Boise",
    initials: "MB",
    color: "#7A4FA3",
    market: "Boise",
    paperName: "Idaho Statesman",
    date: "2026-06-14",
    question:
      "I feel anxious almost every day and can’t tell if it’s just stress or something more. How do I know when to get help?",
    shortAnswer:
      "Everyday stress comes and goes. Anxiety worth addressing tends to stick around for weeks and gets in the way of sleep, work, or relationships. If that’s you, reaching out helps — and it works.",
    nextSteps: [
      "Notice whether the worry lasts most days for two weeks or more.",
      "Tell one person you trust — saying it out loud helps.",
      "Ask your primary care provider; they handle this all the time.",
      "Call or text 988 any time you need to talk to someone now.",
    ],
    urgentCare:
      "If you’re having thoughts of harming yourself, call or text 988 right now, or go to your nearest emergency room. You deserve support immediately.",
    sponsorNote:
      "A 24/7 nurse line and help finding behavioral-health providers who take new patients may be available through your clinic or health plan.",
  },
  {
    topic: "Heart Health",
    title: "How can I lower my blood pressure without medication?",
    helpful: 401,
    reads: 5140,
    expertName: "Dr. Priya Nair",
    expertCredentials: "MD",
    org: "Heritage Health, Post Falls",
    initials: "PN",
    color: "#3E86C9",
    market: "Post Falls",
    paperName: "Coeur d’Alene Press",
    date: "2026-06-07",
    question:
      "My doctor said my blood pressure is a little high but didn’t prescribe anything yet. What can I do on my own first?",
    shortAnswer:
      "For mildly elevated blood pressure, daily habits often move the needle: less salt, more movement, better sleep, and less alcohol. Many people lower their numbers before any medication is needed.",
    nextSteps: [
      "Cut back on packaged and restaurant foods — most salt hides there.",
      "Aim for a 30-minute walk most days.",
      "Limit alcohol and protect your sleep.",
      "Track your pressure at home and share the trend with your provider.",
    ],
    urgentCare:
      "A reading at or above 180/120 with chest pain, vision changes, or trouble speaking is an emergency — call 911.",
    sponsorNote:
      "Ask your clinic about a home blood-pressure cuff and preventive-care reminders — many are low or no cost.",
  },
  {
    topic: "Nutrition",
    title: "What should I eat for steady energy all day?",
    helpful: 268,
    reads: 3620,
    expertName: "Sarah Klein",
    expertCredentials: "RD",
    org: "Family Health Services, Twin Falls",
    initials: "SK",
    color: "#EC6B3E",
    market: "Twin Falls",
    paperName: "Idaho Statesman",
    date: "2026-05-31",
    question: "I crash every afternoon. Are there foods that actually give you more energy?",
    shortAnswer:
      "Steady energy comes from steady blood sugar. Pairing protein with fiber, eating on a regular schedule, and staying hydrated does more than any single “energy food.”",
    nextSteps: [
      "Add protein to breakfast — eggs, yogurt, or nut butter.",
      "Pair carbs with protein or fiber at every meal.",
      "Drink water before reaching for caffeine.",
      "Notice if afternoon crashes follow skipped meals.",
    ],
    urgentCare:
      "Sudden, severe fatigue with chest pain, shortness of breath, or fainting is not a nutrition issue — seek care right away.",
    sponsorNote:
      "Nutrition support and food-assistance navigation are available in many Idaho communities — your clinic can point the way.",
  },
  {
    topic: "Family Health",
    title: "When is a child’s fever an emergency?",
    helpful: 533,
    reads: 7950,
    expertName: "Dr. Elena Cruz",
    expertCredentials: "MD",
    org: "Heritage Health, Coeur d’Alene",
    initials: "EC",
    color: "#16785F",
    market: "Coeur d’Alene",
    paperName: "Coeur d’Alene Press",
    date: "2026-05-24",
    question:
      "My kids get fevers a lot and I never know when to worry versus wait it out. What are the real warning signs?",
    shortAnswer:
      "For most healthy children, fever itself isn’t dangerous — how your child looks and acts matters more than the number. But certain ages and symptoms always warrant a call.",
    nextSteps: [
      "Any fever in a baby under 3 months is an immediate call to your provider.",
      "Watch behavior: a child who drinks, pees, and perks up between fevers is usually okay.",
      "Offer fluids and rest; treat discomfort, not the number alone.",
      "When unsure, call your clinic’s nurse line — that’s what it’s for.",
    ],
    urgentCare:
      "Call 911 for trouble breathing, a stiff neck, a purple rash, a seizure, or a child who is hard to wake.",
    sponsorNote:
      "Many clinics and health plans offer a 24/7 nurse line for exactly these “should we go in?” moments.",
  },
  {
    topic: "Access & Cost",
    title: "How do I find affordable care without insurance?",
    helpful: 357,
    reads: 4470,
    expertName: "Maria Santos",
    expertCredentials: "Community Health Worker",
    org: "Terry Reilly Health Services, Boise",
    initials: "MS",
    color: "#2E6DA4",
    market: "Statewide",
    paperName: "Lewiston Tribune",
    date: "2026-05-17",
    question:
      "I lost my insurance and I’ve been avoiding the doctor because of cost. Where can I actually go?",
    shortAnswer:
      "Idaho’s community health centers charge based on what you can afford, plus there’s free help signing up for Medicaid. Cost shouldn’t be the reason you skip care — here’s where to start.",
    nextSteps: [
      "Find a community health center near you — they use sliding-scale fees.",
      "Ask any clinic about financial assistance before your visit.",
      "Check if you qualify for Idaho Medicaid — navigators help for free.",
      "Use our Resources page to search by your ZIP code.",
    ],
    urgentCare:
      "Never delay emergency care over cost. Emergency rooms must treat you regardless of ability to pay.",
    sponsorNote:
      "Idaho’s community health centers offer sliding-scale fees and free Medicaid navigation — ask any clinic to connect you.",
  },
];

const EXPERTS = [
  { name: "Dr. Jane Smith", credentials: "MD, Family Medicine", org: "Heritage Health", market: "Coeur d’Alene", answered: 8, initials: "JS", color: "#16785F", bio: "A family physician in the Coeur d’Alene area for over a decade, focused on diabetes and preventive care." },
  { name: "Dr. Elena Cruz", credentials: "MD, Pediatrics", org: "Heritage Health", market: "Coeur d’Alene", answered: 6, initials: "EC", color: "#3E86C9", bio: "A pediatrician who loves helping parents feel confident about everyday childhood health questions." },
  { name: "Dr. Marcus Bell", credentials: "PsyD, Clinical Psychology", org: "Terry Reilly Health Services", market: "Boise", answered: 6, initials: "MB", color: "#7A4FA3", bio: "A clinical psychologist working to make mental health care approachable and stigma-free for Idaho families." },
  { name: "Dr. Priya Nair", credentials: "MD, Cardiology", org: "Heritage Health", market: "Post Falls", answered: 5, initials: "PN", color: "#0E5444", bio: "A cardiologist serving North Idaho, passionate about heart-disease prevention in rural communities." },
  { name: "Sarah Klein", credentials: "RD, Registered Dietitian", org: "Family Health Services", market: "Twin Falls", answered: 4, initials: "SK", color: "#EC6B3E", bio: "A registered dietitian who believes good nutrition advice should be simple, affordable, and judgment-free." },
  { name: "Maria Santos", credentials: "Community Health Worker", org: "Terry Reilly Health Services", market: "Boise", answered: 5, initials: "MS", color: "#2E6DA4", bio: "A community health worker who helps Idahoans find affordable care, enroll in coverage, and navigate the system." },
];

const CLINICS = [
  { name: "Heritage Health", city: "Coeur d’Alene", anchor: true, services: "Primary care, behavioral health, dental, pharmacy" },
  { name: "Terry Reilly Health Services", city: "Boise / Nampa", anchor: false, services: "Primary & behavioral health, dental" },
  { name: "Family Health Services", city: "Twin Falls", anchor: false, services: "Primary care, nutrition, pediatrics" },
  { name: "Dirne Community Health Center", city: "Coeur d’Alene", anchor: false, services: "Primary & behavioral health" },
  { name: "CHAS Health", city: "North Idaho", anchor: false, services: "Family medicine, urgent care" },
  { name: "Valley Vista Care", city: "Lewiston", anchor: false, services: "Recovery & behavioral health" },
];

const RESOURCES = [
  { name: "Heritage Health", category: "Community Health Center", city: "Coeur d’Alene", phone: "(208) 620-5250", cost: "Sliding scale", sponsored: false },
  { name: "Idaho Crisis & Suicide Hotline", category: "Crisis Line — 24/7", city: "Statewide", phone: "Call or text 988", cost: "Free", sponsored: false },
  { name: "Idaho CareLine — 2-1-1", category: "Health & Assistance Navigation", city: "Statewide", phone: "Dial 2-1-1", cost: "Free", sponsored: false },
  { name: "The Idaho Foodbank", category: "Food Assistance", city: "Statewide", phone: "(208) 336-9643", cost: "Free", sponsored: false },
  { name: "Terry Reilly Health Services", category: "Primary & Behavioral Health", city: "Boise / Nampa", phone: "(208) 344-3512", cost: "Sliding scale", sponsored: false },
  { name: "Valley Vista Care", category: "Recovery & Behavioral Health", city: "Lewiston", phone: "(208) 743-9543", cost: "Sliding scale", sponsored: false },
];

const NEWSPAPERS = [
  { name: "Idaho Statesman", market: "Boise", logo: "/logos/idaho-statesman.svg", contactName: "Statesman Editorial", contactEmail: "editor@idahostatesman.com", deliveryEmail: "health-column@idahostatesman.com", circulation: "48,000", cadence: "Weekly" },
  { name: "Lewiston Tribune", market: "Lewiston", logo: "/logos/lewiston-tribune.webp", contactName: "Tribune Newsroom", contactEmail: "newsroom@lmtribune.com", deliveryEmail: "features@lmtribune.com", circulation: "18,000", cadence: "Weekly" },
  { name: "Coeur d’Alene Press", market: "Coeur d’Alene / Post Falls", logo: "/logos/cda-press.png", contactName: "CDA Press Desk", contactEmail: "news@cdapress.com", deliveryEmail: "community@cdapress.com", circulation: "22,000", cadence: "Weekly" },
];

const INBOX = [
  { text: "Why does my blood sugar spike in the morning even when I don’t eat?", category: "Diabetes", zip: "83814", city: "Coeur d’Alene", anonymous: true, urgency: "No", status: "Candidate for Article", market: "Coeur d’Alene", assignedExpert: "Dr. Jane Smith", daysAgo: 18 },
  { text: "I think I’m having a heart attack what do I do", category: "Heart Health", zip: "83814", city: "Coeur d’Alene", anonymous: true, urgency: "Yes", status: "Needs Emergency Disclaimer", market: "Coeur d’Alene", assignedExpert: null, daysAgo: 18 },
  { text: "How do I find a therapist that takes Medicaid near Boise?", category: "Mental Health", zip: "83702", city: "Boise", anonymous: false, urgency: "No", status: "Sent for Review", market: "Boise", assignedExpert: null, daysAgo: 19 },
  { text: "Is it safe to stop my blood pressure medication if I feel fine?", category: "Medication", zip: "83854", city: "Post Falls", anonymous: true, urgency: "Not sure", status: "Assigned to Expert", market: "Post Falls", assignedExpert: "Dr. Priya Nair", daysAgo: 19 },
  { text: "What foods help with low energy in the afternoon?", category: "Nutrition", zip: "83301", city: "Twin Falls", anonymous: true, urgency: "No", status: "Response Received", market: "Twin Falls", assignedExpert: "Sarah Klein", daysAgo: 20 },
  { text: "My mom is getting forgetful, when should we be worried?", category: "Aging", zip: "83864", city: "Sandpoint", anonymous: false, urgency: "Not sure", status: "New", market: "Sandpoint", assignedExpert: null, daysAgo: 20 },
  { text: "How can I get a ride to my dialysis appointments?", category: "Transportation", zip: "83501", city: "Lewiston", anonymous: true, urgency: "No", status: "In Review", market: "Lewiston", assignedExpert: null, daysAgo: 21 },
  { text: "Affordable care without insurance?", category: "Access & Cost", zip: "83702", city: "Boise", anonymous: true, urgency: "No", status: "Published", market: "Statewide", assignedExpert: "Maria Santos", daysAgo: 21 },
];

async function main() {
  console.log("Resetting content tables…");
  await prisma.delivery.deleteMany();
  await prisma.question.deleteMany();
  await prisma.article.deleteMany();
  await prisma.expert.deleteMany();
  await prisma.clinic.deleteMany();
  await prisma.resource.deleteMany();
  await prisma.newspaperPartner.deleteMany();
  // Keep inbound PartnerRequests across reseeds (real submissions).

  console.log("Seeding articles…");
  for (const a of ARTICLES) {
    const { date, nextSteps, ...rest } = a;
    await prisma.article.create({
      data: {
        ...rest,
        slug: slugify(a.title),
        nextSteps: JSON.stringify(nextSteps),
        status: "published",
        publishedAt: new Date(date + "T12:00:00Z"),
      },
    });
  }

  console.log("Seeding experts, clinics, resources…");
  await prisma.expert.createMany({ data: EXPERTS });
  await prisma.clinic.createMany({ data: CLINICS });
  await prisma.resource.createMany({ data: RESOURCES });

  console.log("Seeding newspaper partners…");
  for (const n of NEWSPAPERS) {
    await prisma.newspaperPartner.create({ data: { ...n, active: true } });
  }

  console.log("Seeding question inbox…");
  const now = Date.now();
  for (const q of INBOX) {
    const { daysAgo, ...rest } = q;
    await prisma.question.create({
      data: {
        ...rest,
        consent: true,
        understood: true,
        createdAt: new Date(now - daysAgo * 24 * 60 * 60 * 1000),
      },
    });
  }

  const counts = {
    articles: await prisma.article.count(),
    experts: await prisma.expert.count(),
    clinics: await prisma.clinic.count(),
    resources: await prisma.resource.count(),
    newspapers: await prisma.newspaperPartner.count(),
    questions: await prisma.question.count(),
  };
  console.log("Seed complete:", counts);
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
