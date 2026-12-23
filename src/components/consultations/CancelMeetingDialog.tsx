import type { Meeting } from "../../data/consultations";

type CancelDialogProps = {
	meeting: Meeting;
	onConfirm: () => void;
	onCancel: () => void;
};

export default function CancelMeetingDialog({ meeting, onConfirm, onCancel }: CancelDialogProps) {
    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-community-text/30 p-4"
            onClick={onCancel} onKeyDown={(e) => {if (e.key === "Escape") {onCancel();}	}}>
        
            <div role="alertdialog" aria-modal="true" aria-labelledby="cancel-title" aria-describedby="cancel-message"
                className="w-full max-w-sm rounded-2xl bg-white p-6 font-community"
                onClick={(e) => e.stopPropagation()}>

                <h2 id="cancel-title" className="text-lg font-semibold text-community-text">Cancel meeting?</h2>
                <p id="cancel-message" className="mt-1.5 text-[15px] text-community-body">
                    Your meeting with {meeting.doctorName} on {meeting.startsAt.toLocaleString()} will be canceled
                    and the time freed up.
                </p>

                <div className="mt-6 flex justify-end gap-3">
                    <button autoFocus onClick={onCancel}
                        className="h-10 cursor-pointer rounded-[10px] border border-community-border px-4 text-sm font-semibold text-community-text hover:bg-community-light"
                    >Keep meeting</button>

                    <button onClick={onConfirm}
                        className="h-10 cursor-pointer rounded-[10px] bg-rose-600 px-4 text-sm font-semibold text-white hover:bg-rose-700"
                    >Cancel meeting</button>
                </div>
            </div>
        </div>
    );
}