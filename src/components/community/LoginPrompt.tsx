import { LogIn } from "lucide-react";
import { Link } from "react-router";

const LOGIN_PAGE = "/community/test-login";

type LoginPromptProps = {
  message: string;
  onClose: () => void;
};

export default function LoginPrompt({ message, onClose }: LoginPromptProps) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-community-text/30 p-4" onClick={onClose}>

      <div
        className="w-full max-w-sm rounded-2xl bg-white p-6 text-center font-community"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="mx-auto mb-3 flex h-11 w-11 items-center justify-center rounded-full bg-community-light text-community-primary">
          <LogIn size={20} />
        </div>
        <h2 className="text-lg font-semibold text-community-text">{message}</h2>
        <p className="mt-1 text-sm text-community-muted">Join BabyNet to connect with other parents.</p>

        <div className="mt-5 flex flex-col gap-2">
          <Link
            to={LOGIN_PAGE}
            className="rounded-lg bg-community-primary px-4 py-2.5 text-[15px] font-semibold text-white hover:bg-community-primary-hover"
          >
            Log in
          </Link>

          <Link
            to={LOGIN_PAGE}
            className="rounded-lg border border-community-border px-4 py-2.5 text-[15px] font-semibold text-community-text hover:bg-community-light"
          >
            Sign up
          </Link>
          <button onClick={onClose} className="cursor-pointer py-1 text-sm text-community-muted hover:text-community-text">
            Not now
          </button>
        </div>
      </div>
    </div>
  );
}
