import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router";
import { InlineWidget, useCalendlyEventListener } from "react-calendly";
import { ArrowLeft } from "lucide-react";
import LoginPrompt from "../components/LoginPrompt";
import { confirmBooking, type Meeting } from "../data/consultations";
import { getDoctors } from "../data/doctors";
import { getCurrentUser, type User } from "../data/auth";

type Scheduled = {
  eventUri: string;
  inviteeUri: string;
};

// The hook's event carries the URIs at e.data.payload.event.uri and
// e.data.payload.invitee.uri; the other shapes are kept as fallbacks.
function extractUris(detail: any): Scheduled | null {
  const payload = detail?.data?.payload ?? {};
  const eventUri = payload.event?.uri;
  const inviteeUri = payload.invitee?.uri;
  if (typeof eventUri !== "string" || typeof inviteeUri !== "string") {
    return null;
  }
  return { eventUri, inviteeUri };
}

export default function Booking() {
  const { id } = useParams();
  const doctor = getDoctors().find((d) => d.id === id);
  const navigate = useNavigate();

  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [scheduled, setScheduled] = useState<Scheduled | null>(null);
  const [meeting, setMeeting] = useState<Meeting | null>(null);
  const [isConfirming, setIsConfirming] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const [loginMessage, setLoginMessage] = useState("");

  useEffect(() => {
    async function loadPage() {
      try {
        setUser(await getCurrentUser());
      } catch {
        setErrorMessage("The page could not be loaded. Check your connection and try again.");
      }
      setIsLoading(false);
    }
    loadPage();
  }, []);

  // The documented way to hear about the booking from the widget.
  useCalendlyEventListener({
    onEventScheduled: (e) => {
      const uris = extractUris(e);
      if (uris === null) {
        setErrorMessage("The booking could not be read from Calendly. Please reload the page and try again.");
        return;
      }
      setScheduled(uris);
    },
  });

  if (isLoading) {
    return (
      <p className="min-h-screen bg-community-background py-16 text-center font-community text-sm text-community-muted">
        Loading...
      </p>
    );
  }

  if (doctor === undefined) {
    return (
      <div className="min-h-screen bg-community-background px-4 py-16 text-center font-community text-community-text">
        <h1 className="text-xl font-semibold">This expert doesn't exist</h1>
        <Link
          to="/consultations"
          className="mt-4 inline-flex items-center gap-1 font-medium text-community-primary hover:underline"
        >
          <ArrowLeft size={16} /> Back to consultations
        </Link>
      </div>
    );
  }

  if (user === null) {
    return (
      <div className="min-h-screen bg-community-background px-4 py-16 font-community text-community-text">
        <div className="mx-auto max-w-md rounded-2xl border border-community-border bg-white p-8 text-center">
          <h1 className="text-xl font-semibold">Log in to book a consultation</h1>
          <p className="mt-1 text-sm text-community-muted">
            Join BabyNet to schedule a session with {doctor.name}.
          </p>
          <button
            onClick={() => setLoginMessage("Log in to book a consultation")}
            className="mt-5 cursor-pointer rounded-[10px] bg-community-primary px-5 py-2.5 text-[15px] font-semibold text-white hover:bg-community-primary-hover"
          >
            Log in
          </button>
        </div>
        {loginMessage !== "" && <LoginPrompt message={loginMessage} onClose={() => setLoginMessage("")} />}
      </div>
    );
  }

  async function handleConfirm() {
    if (scheduled === null) {
      return;
    }
    setIsConfirming(true);
    setErrorMessage("");
    try {
      const saved = await confirmBooking(scheduled.eventUri, scheduled.inviteeUri, doctor?.id ?? "", doctor?.name ?? "");
      setMeeting(saved);
      navigate("/consultations")
    } catch {
      setErrorMessage("The booking could not be saved. Please try again.");
    }
    setIsConfirming(false);
  }

  return (
    <div className="min-h-screen bg-community-background pb-16 font-community text-community-text">
      <div className="mx-auto max-w-[1000px] px-4 py-6 sm:px-6 sm:py-8">
        <Link
          to="/consultations"
          className="inline-flex items-center gap-1 text-sm font-medium text-community-primary hover:underline"
        >
          <ArrowLeft size={16} /> Back to consultations
        </Link>

        <h1 className="mt-4 text-[26px] font-bold leading-tight sm:text-[31px]">Book with {doctor.name}</h1>
        <p className="mt-0.5 text-[15px] text-community-subtle">Pick a time that works for you.</p>

        {(meeting === null && scheduled === null) && (
          <>
            <div className="mt-6 overflow-hidden rounded-2xl border border-community-border bg-white">
              <InlineWidget url={doctor.calendlyUrl} styles={{ height: 680 }} />
            </div>
            {errorMessage !== "" && (
              <p className="mt-4 rounded-[10px] bg-rose-50 px-4 py-3 text-sm text-rose-700">{errorMessage}</p>
            )}
          </>
        )}

        {(meeting === null && scheduled !== null) && (
          <div className="mt-6 rounded-2xl border border-community-border bg-white p-5 sm:p-7">
            <h2 className="text-xl font-bold">Confirmation</h2>
            <p className="mt-1 text-[15px] text-community-body">
              You picked a time with {doctor.name}. Confirm below to add the consultation to your list.
            </p>

            {errorMessage !== "" && (
              <p className="mt-4 rounded-lg bg-rose-50 px-4 py-2 text-sm text-rose-700">{errorMessage}</p>
            )}

            <button
              onClick={handleConfirm}
              disabled={isConfirming}
              className="mt-6 h-12 w-full cursor-pointer rounded-[10px] bg-community-primary text-[15px] font-semibold text-white hover:bg-community-primary-hover disabled:cursor-wait disabled:opacity-70"
            >
              {isConfirming ? "Saving..." : "Confirm booking"}
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
