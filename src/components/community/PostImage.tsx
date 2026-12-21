import { useState } from "react";
import { X } from "lucide-react";

export default function PostImage({ src }: { src: string }) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      <button
        onClick={() => setIsOpen(true)}
        className="mt-3 block w-full cursor-zoom-in rounded-xl"
        aria-label="Open photo in a larger view"
      >
        <img src={src} alt="Photo added to the post" className="max-h-80 w-full rounded-xl object-cover" />
      </button>

      {isOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4"
          onClick={() => setIsOpen(false)}
          onKeyDown={(e) => {
            if (e.key === "Escape") {
              setIsOpen(false);
            }
          }}
        >
          <button autoFocus className="absolute right-4 top-4 cursor-pointer rounded-full p-1 text-white" aria-label="Close photo">
            <X size={28} />
          </button>
          <img src={src} alt="Photo added to the post" className="max-h-full max-w-full rounded-lg" />
        </div>
      )}
    </>
  );
}
