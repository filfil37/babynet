type ConfirmDialogProps = {
  title: string;
  message: string;
  onConfirm: () => void;
  onCancel: () => void;
};

export default function ConfirmDialog({ title, message, onConfirm, onCancel }: ConfirmDialogProps) {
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
        aria-labelledby="confirm-title"
        aria-describedby="confirm-message"
        className="w-full max-w-sm rounded-2xl bg-white p-6 font-community"
        onClick={(e) => e.stopPropagation()}
      >
        <h2 id="confirm-title" className="text-lg font-semibold text-community-text">
          {title}
        </h2>
        <p id="confirm-message" className="mt-1.5 text-[15px] text-community-body">
          {message}
        </p>

        <div className="mt-6 flex justify-end gap-3">

          <button
            autoFocus
            onClick={onCancel}
            className="h-10 cursor-pointer rounded-[10px] border border-community-border px-4 text-sm font-semibold text-community-text hover:bg-community-light"
          >
            Cancel
          </button>
          <button
            onClick={onConfirm}
            className="h-10 cursor-pointer rounded-[10px] bg-rose-600 px-4 text-sm font-semibold text-white hover:bg-rose-700"
          >
            Delete
          </button>
        </div>
      </div>
    </div>
  );
}
