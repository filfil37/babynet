import ProfileCard from "../components/consultations/ProfileCard";
import ScheduledMeetings from "../components/consultations/ScheduledMeetings";
import { getDoctors } from "../data/doctors";

export default function Consultations() {
  const doctors = getDoctors();

  return (
    <div className="min-h-screen bg-community-background pb-28 font-community text-community-text">
      {/* Wider than the community feed: this page is a grid, so it can use more of the screen. */}
      <div className="mx-auto max-w-[1280px] px-4 pb-6 sm:px-6">
        <div className="border-b border-community-border py-4">
          <h1 className="text-[26px] font-bold leading-tight text-community-text sm:text-[31px]">
            Consultations
          </h1>
          <p className="mt-0.5 text-[15px] text-community-subtle">Talk to an expert when you need one.</p>
        </div>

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
