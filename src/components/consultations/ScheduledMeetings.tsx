import { useEffect, useState } from "react";
import LoginPrompt from "../community/LoginPrompt";
import SchedulingSteps from "./SchedulingSteps";
import { cancelMeeting, getMeetings, type Meeting } from "../../data/consultations";
import { getCurrentUser, type User } from "../../data/community";

type CancelDialogProps = {
  meeting: Meeting;
  onConfirm: () => void;
  onCancel: () => void;
};

// Same look as the community ConfirmDialog, but with cancel wording.
function CancelDialog({ meeting, onConfirm, onCancel }: CancelDialogProps) {
  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-community-text/30 p-4"
      onClick={onCancel}
      onKeyDown={(e) => {
        if (e.key === "Escape") {
          onCancel();
        }
      }}
    >
      <div
        role="alertdialog"
        aria-modal="true"
        aria-labelledby="cancel-title"
        aria-describedby="cancel-message"
        className="w-full max-w-sm rounded-2xl bg-white p-6 font-community"
        onClick={(e) => e.stopPropagation()}
      >
        <h2 id="cancel-title" className="text-lg font-semibold text-community-text">
          Cancel meeting?
        </h2>
        <p id="cancel-message" className="mt-1.5 text-[15px] text-community-body">
          Your meeting with {meeting.doctorName} on {meeting.startsAt.toLocaleString()} will be canceled
          and the time freed up.
        </p>

        <div className="mt-6 flex justify-end gap-3">
          <button
            autoFocus
            onClick={onCancel}
            className="h-10 cursor-pointer rounded-[10px] border border-community-border px-4 text-sm font-semibold text-community-text hover:bg-community-light"
          >
            Keep meeting
          </button>
          <button
            onClick={onConfirm}
            className="h-10 cursor-pointer rounded-[10px] bg-rose-600 px-4 text-sm font-semibold text-white hover:bg-rose-700"
          >
            Cancel meeting
          </button>
        </div>
      </div>
    </div>
  );
}

export default function ScheduledMeetings() {
  const [user, setUser] = useState<User | null>(null);
  const [meetings, setMeetings] = useState<Meeting[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [errorMessage, setErrorMessage] = useState("");
  const [loginMessage, setLoginMessage] = useState("");
  const [meetingToCancel, setMeetingToCancel] = useState<Meeting | null>(null);

  useEffect(() => {
    async function loadPage() {
      try {
        const currentUser = await getCurrentUser();
        setUser(currentUser);
        if (currentUser !== null) {
          setMeetings(await getMeetings());
        }
      } catch {
        setErrorMessage("Consultations could not be loaded. Check your connection and try again.");
      }
      setIsLoading(false);
    }
    loadPage();
  }, []);

  async function reload() {
    try {
      setMeetings(await getMeetings());
    } catch {
      setErrorMessage("Something went wrong. Please try again.");
    }
  }

  async function confirmCancel() {
    if (meetingToCancel === null) {
      return;
    }
    try {
      await cancelMeeting(meetingToCancel.id);
    } catch {
      setErrorMessage("The meeting could not be canceled. Please try again.");
    }
    setMeetingToCancel(null);
    await reload();
  }

  const scheduled = meetings.filter((meeting) => meeting.status === "scheduled");

  return (
    <section className="mt-8">
      {/* The steps explain the flow to visitors and first-time bookers,
          and stop taking up space once the parent has meetings. */}
      {!isLoading && user === null && <SchedulingSteps />}

      <h2 className="text-lg font-semibold">Scheduled consultations</h2>

      {isLoading && <p className="mt-3 text-sm text-community-muted">Loading...</p>}

      {!isLoading && user === null && (
        <div className="mt-3 rounded-2xl border border-community-border bg-white p-6">
          <p className="text-[15px] text-community-body">
            <button
              onClick={() => setLoginMessage("Log in to schedule consultations")}
              className="cursor-pointer font-semibold text-community-primary underline underline-offset-2"
            >
              Log in
            </button>
            <span> to schedule and see your consultations.</span>
          </p>
        </div>
      )}

      {!isLoading && user !== null && errorMessage !== "" && (
        <p className="mt-3 rounded-[10px] bg-rose-50 px-4 py-3 text-sm text-rose-700">{errorMessage}</p>
      )}

      {!isLoading && user !== null && errorMessage === "" && scheduled.length === 0 && (
        <div className="mt-3 rounded-2xl border border-dashed border-community-border bg-white p-8 text-center">
          <p className="font-semibold">No consultations scheduled</p>
          <p className="mt-1 text-sm text-community-muted">
            Pick an expert below and choose a time that works for you.
          </p>
        </div>
      )}

      {!isLoading && user !== null && scheduled.length > 0 && (
        <div className="mt-3 flex flex-col gap-3">
          {scheduled.map((meeting) => (
            <div
              key={meeting.id}
              className="flex flex-col gap-3 rounded-2xl border border-community-border bg-white p-4 sm:flex-row sm:items-center sm:justify-between"
            >
              <div>
                <p className="text-[15px] font-semibold">{meeting.doctorName}</p>
                <p className="mt-0.5 text-[13px] text-community-muted">{meeting.startsAt.toLocaleString()}</p>
              </div>
              <div className="flex items-center gap-3">
                {meeting.paymentStatus === "unpaid" && (
                  <span className="rounded-md bg-pastel-yellow px-2 py-0.5 text-xs font-medium text-[#7a5a0d]">
                    Unpaid
                  </span>
                )}
                <button
                  onClick={() => setMeetingToCancel(meeting)}
                  className="cursor-pointer rounded-[10px] border border-community-border px-4 py-2 text-sm font-semibold text-rose-600 hover:bg-rose-50"
                >
                  Cancel meeting
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {loginMessage !== "" && <LoginPrompt message={loginMessage} onClose={() => setLoginMessage("")} />}

      {meetingToCancel !== null && (
        <CancelDialog meeting={meetingToCancel} onConfirm={confirmCancel} onCancel={() => setMeetingToCancel(null)} />
      )}
    </section>
  );
}
