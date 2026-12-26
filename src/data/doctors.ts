import doctorF1 from "../assets/doctor1.jpg";
import doctorM1 from "../assets/doctor2.jpg";
import doctorM2 from "../assets/doctor3.jpg";
import doctorF2 from "../assets/doctor4.jpg";
import doctorF3 from "../assets/doctor5.jpg";

type Doctor = {
	id: string;
	name: string;
	description: string;
	photo: string;
	calendlyUrl: string;
};

const doctors: Doctor[] = [
	{
		id: "jane-child",
		name: "Jane Child, Midwife",
		description: "Midwife with 12 years of experience, supporting families through the fourth trimester: recovery after birth, newborn care basics, sleep safety and honest answers to the questions you're embarrassed to ask.",
		photo: doctorF1,
		calendlyUrl: "https://calendly.com/babynet/jane-child",
	},
	{
		id: "delilah-brown",
		name: "Delilah Brown, Psychologist",
		description: "Clinical psychologist specializing in early parenthood: postpartum anxiety and depression, identity shifts, toddler tantrums and a strain on partnership. Warm, judgment-free sessions focused on small, doable steps.",
		photo: doctorF2,
		calendlyUrl: "https://calendly.com/babynet/delilah-brown",
	},
	{
		id: "maya-bell",
		name: "Maya Bell, Pediatrician",
		description: "Board-certified pediatrician with experience in a children's clinic. Offering calm, practical answers about fevers, rashes, reflux, and everything that keeps new parents up at night.",
		photo: doctorF3,
		calendlyUrl: "https://calendly.com/babynet/maya-bell",
	},
	{
		id: "henris-smith",
		name: "Henris Smith, Dietitian",
		description: "Dietitian with a doctorate in nutrition science and a focus on feeding babies: starting solids, allergen introduction, iron-rich first foods and what to do when your toddler refuses everything green.",
		photo: doctorM2,
		calendlyUrl: "https://calendly.com/babynet/henris-smith",
	},
	{
		id: "alexei-fernsby",
		name: "Alexei Fernsby, Sleep Consultant",
		description: "Certified sleep consultant who has helped more than 400 parents: newborn sleep patterns, the four-month regression, nap schedules, moving out of the crib and surviving the toddler bedtime standoff.",
		photo: doctorM1,
		calendlyUrl: "https://calendly.com/babynet/alexei-fernsby",
	},
];

export function getDoctors(): Doctor[] {
	return doctors;
}
