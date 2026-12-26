import ConsultationsHeader from "../components/consultations/ConsultationsHeader";
import ProfileCard from "../components/consultations/ProfileCard";
import ScheduledMeetings from "../components/consultations/ScheduledMeetings";
import { getDoctors } from "../data/doctors";

export default function Consultations() {
  const doctors = getDoctors();

  return (
    <div className="min-h-screen bg-community-background pb-28 font-community text-community-text">
      <div className="mx-auto max-w-[1200px] px-4 pb-6 sm:px-6">
        <ConsultationsHeader />

        <ScheduledMeetings />

        <h2 className="mt-10 border-b border-community-border pb-3 text-lg font-semibold">Our experts</h2>
        <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
          {doctors.map((doctor) => (
            <ProfileCard
              key={doctor.id}
              id={doctor.id}
              name={doctor.name}
              info={doctor.description}
              profilePhoto={doctor.photo}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
