"use client";

import { X } from "lucide-react";
import { useRef } from "react";
import { haptic } from "@/lib/haptic";

type Props = { label: string; className: string; card: React.ReactNode; children: React.ReactNode };

// A card that opens its details in a dialog on the same page.
export function Popup({ label, className, card, children }: Props) {
  const dialog = useRef<HTMLDialogElement>(null);
  const open = () => {
    haptic();
    dialog.current?.showModal();
  };
  const close = () => {
    haptic();
    dialog.current?.close();
  };
  return (
    <>
      <button type="button" aria-haspopup="dialog" className={className} onClick={open}>
        {card}
      </button>
      {/* The content fills the dialog, so a click on the dialog itself is a click outside. */}
      <dialog ref={dialog} aria-label={label} className="popup" onClick={(e) => e.target === e.currentTarget && close()}>
        <button type="button" onClick={close} aria-label="Close" className="btn popup-close">
          <X size={20} aria-hidden="true" />
        </button>
        <div className="popup-scroll">{children}</div>
      </dialog>
    </>
  );
}
