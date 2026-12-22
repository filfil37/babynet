type Doctor = {
  id: string;
  name: string;
  description: string;
  photo: string;
  // The Calendly event link this expert books through, e.g. "https://calendly.com/your-name/consultation".
  // Create one event type per expert in Calendly and paste its link here.
  calendlyUrl: string;
};

// Photos are served from the project's public/ folder (Vite serves those paths as they are).
const doctors: Doctor[] = [
  {
    id: "jane-child",
    name: "Jane Child, Midwife",
    description: "Midwife with 12 years of experience. Supporting families through the fourth trimester: recovery after birth, newborn care basics, sleep safety and honest answers to the questions you're embarrassed to ask.",
    photo: "/doctor1.jpg",
    calendlyUrl: "https://calendly.com/babynet/jane-child",
  },
  {
    id: "delilah-brown",
    name: "Delilah Brown, Psychologist",
    description: "Clinical psychologist specializing in early parenthood: postpartum anxiety and depression, identity shifts, toddler tantrums and a strain on partnership. Warm, judgment-free sessions focused on small, doable steps.",
    photo: "/doctor4.jpg",
    calendlyUrl: "https://calendly.com/babynet/delilah-brown",
  },
  {
    id: "maya-bell",
    name: "Maya Bell, Pediatrician",
    description: "Board-certified pediatrician with experience in a children's clinic. Offering calm, practical answers about fevers, rashes, reflux, and everything that keeps new parents up at night.",
    photo: "/doctor5.jpg",
    calendlyUrl: "https://calendly.com/babynet/maya-bell",
  },
  {
    id: "henris-smith",
    name: "Henris Smith, Dietitian",
    description: "Dietitian with a doctorate in nutrition science and a focus on feeding babies: starting solids, allergen introduction, iron-rich first foods and what to do when your toddler refuses everything green. Parents leave each session with a simple, realistic plan, not a rulebook.",
    photo: "/doctor3.jpg",
    calendlyUrl: "https://calendly.com/babynet/henris-smith",
  },
  {
    id: "alexei-fernsby",
    name: "Alexei Fernsby, Sleep Consultant",
    description: "Certified sleep consultant who has helped more than 400 parents: newborn sleep patterns, the four-month regression, nap schedules, moving out of the crib and surviving the toddler bedtime standoff. Having gentle and family-specific approach, with no one-size-fits-all plans.",
    photo: "/doctor2.jpg",
    calendlyUrl: "https://calendly.com/babynet/alexei-fernsby",
  },
];

export function getDoctors(): Doctor[] {
  return doctors;
}
