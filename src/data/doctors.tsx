type PersonList = {
    id: string;
    name: string;
    description: string;
    photo: string;
}[]

const doctors: PersonList = [
    {
        id: "jane-child",
        name: "Jane Child, Midwife",
        description: "Midwife with 12 years of experience. Supporting families through the fourth trimester: recovery after birth, newborn care basics, sleep safety and honest answers to the questions you're embarrassed to ask.",
        photo: "src/assets/doctor1.jpg"
    },
    {
        id: "alexei-fernsby",
        name: "Alexei Fernsby, Sleep Consultant",
        description: "Certified sleep consultant who has helped more than 400 parents: newborn sleep patterns, the four-month regression, nap schedules, moving out of the crib and surviving the toddler bedtime standoff. Having gentle and family-specific approach, with no one-size-fits-all plans.",
        photo: "src/assets/doctor2.jpg"
    },
    {
        id: "henris-smith",
        name: "Henris Smith, Dietitian",
        description: "Dietitian with a doctorate in nutrition science and a focus on feeding babies: starting solids, allergen introduction, iron-rich first foods and what to do when your toddler refuses everything green. Parents leave each session with a simple, realistic plan, not a rulebook.",
        photo: "src/assets/doctor3.jpg"
    },
    {
        id: "delilah-brown",
        name: "Delilah Brown, Psychologist",
        description: "Clinical psychologist specializing in early parenthood: postpartum anxiety and depression, identity shifts, toddler tantrums and a strain on partnership. Warm, judgment-free sessions focused on small, doable steps.",
        photo: "src/assets/doctor4.jpg"
    },
    {
        id: "maya-bell",
        name: "Maya Bell, Pediatrician",
        description: "Board-certified pediatrician with experience in a children's clinic. Offering calm, practical answers about fevers, rashes, reflux, and everything that keeps new parents up at night.",
        photo: "src/assets/doctor5.jpg"
    }
];

export function getDoctors() {
    return doctors;
}