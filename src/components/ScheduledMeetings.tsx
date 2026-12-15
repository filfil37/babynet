import { Link } from "react-router";
import { users } from "../data/mock_users.tsx"
import SchedulingSteps from "./SchedulingSteps.tsx";

export default function ScheduledMeetings() {
    const user = users[0];
    if (true) {
        return (
            <>
                <SchedulingSteps />
                <div className="my-10 mx-2 p-6 text-lg bg-white border border-violet-100">
                    <Link to="/login" className="underline font-semibold">Log in</Link><span> to schedule consultations.</span>
                </div>
            </>
        )
    }
    if (user.meetings.length == 0) {
        return (
            <div>
                <h1 className="text-3xl pt-12 mb-2 ml-2 p-2">Scheduled consultations</h1>
                <div className="m-2 p-2 p-6 text-lg bg-white border border-violet-100">
                    <p>You don't have any consultations scheduled.</p>
                </div>
            </div>
        )
    }
    return (
        <div className="">
            <h1 className="text-3xl pt-12 mb-2 ml-2 p-2">Scheduled consultations</h1>
            <div className="m-2 p-2 text-lg bg-white border border-violet-100">
                {user.meetings.map((meeting) =>
                    <div key={meeting.id} className="m-2 p-2 border border-violet-100 shadow flex flex-col sm:flex-row justify-between">
                        <div className="inline-block">
                            <span className="inline-block m-2 p-2  border-violet-100">{meeting.id}</span>
                            <span className="inline-block m-2 p-2  border-violet-100 w-50">{meeting.doctor}</span>
                            <span className="inline-block m-2 p-2  border-violet-50 w-50">{meeting.date?.toLocaleString()}</span>
                        </div>
                        <button className="cursor-pointer border border-gray-600 rounded m-2 p-2 w-42 text-gray-700 hover:bg-gray-100">Cancel meeting</button>
                    </div>)
                }
            </div>
        </div>
    )
}