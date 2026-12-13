import SchedulingSteps from "../components/SchedulingSteps";
import ProfileCard from "../components/ProfileCard";
// import ScheduledMeetings from "../components/ScheduledMeetings";
import { getDoctors } from "../data/doctors";


export default function Consultations() {
    const doctors = getDoctors();
    return (
        <div className="bg-slate-50 text-violet-950">
            <SchedulingSteps />
            {/* <ScheduledMeetings /> */}
            <h1 className="text-3xl text-center mt-12 mb-2 p-2">Our experts</h1>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5">
                {doctors.map(
                    (doctor) => 
                    <ProfileCard key={doctor.id} name={doctor.name} info={doctor.description} profilePhoto={doctor.photo} />)
                }
            </div>
        </div>
    )
}