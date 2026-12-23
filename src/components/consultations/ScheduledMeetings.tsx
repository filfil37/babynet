import { useEffect, useState } from "react";
import { Link } from "react-router";
import { getCurrentUser, type User } from "../../data/auth";
import { cancelMeeting, getMeetings, type Meeting } from "../../data/consultations";
import LoginPrompt from "../LoginPrompt";
import SchedulingSteps from "./SchedulingSteps";
import CancelMeetingDialog from "./CancelMeetingDialog";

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
		if (meetingToCancel === null) {return;}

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
			{!isLoading && user === null && <SchedulingSteps />}

			<h2 className="text-lg font-semibold">Scheduled consultations</h2>

			{isLoading && <p className="mt-3 text-sm text-community-muted">Loading...</p>}

			{!isLoading && user === null && (
				<div className="mt-3 rounded-2xl border border-community-border bg-white p-6">
					<p className="text-[15px] text-community-body">
						<Link to="/login" className="cursor-pointer font-semibold text-community-primary underline underline-offset-2"
						>Log in</Link>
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
				</div>
			)}

			{!isLoading && user !== null && scheduled.length > 0 && (
				<div className="mt-3 flex flex-col gap-3">
					{scheduled.map((meeting) => (
						<div key={meeting.id}
							className="flex flex-col gap-3 rounded-2xl border border-community-border bg-white p-4 sm:flex-row sm:items-center sm:justify-between">

							<div>
								<p className="text-[15px] font-semibold">{meeting.doctorName}</p>
								<p className="mt-0.5 text-[13px] text-community-muted">{meeting.startsAt.toLocaleString()}</p>
							</div>

							<div className="flex items-center gap-3">
								<button onClick={() => setMeetingToCancel(meeting)}
									className="cursor-pointer rounded-[10px] border border-community-border px-4 py-2 text-sm font-semibold text-rose-600 hover:bg-rose-50"
								>Cancel meeting</button>
							</div>
						</div>
					))}
				</div>
			)}

			{loginMessage !== "" && <LoginPrompt message={loginMessage} onClose={() => setLoginMessage("")} />}

			{meetingToCancel !== null && (
				<CancelMeetingDialog meeting={meetingToCancel} onConfirm={confirmCancel} onCancel={() => setMeetingToCancel(null)} />
			)}
		</section>
	);
}
