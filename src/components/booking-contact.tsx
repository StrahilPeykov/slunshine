"use client";

import { useRef } from "react";
import { X } from "lucide-react";
import { artistLinks } from "@/content/site-content";

export function BookingContact() {
  const dialog = useRef<HTMLDialogElement>(null);

  return (
    <>
      <a href={artistLinks.email} aria-haspopup="dialog" onClick={event => {
        if (!dialog.current || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
        event.preventDefault();
        dialog.current.showModal();
      }}>Contact</a>
      <dialog ref={dialog} className="booking" aria-labelledby="booking-title"
        onClick={event => { if (event.target === event.currentTarget) dialog.current?.close(); }}>
        <div className="booking-inner">
          <h2 id="booking-title">Booking</h2>
          <a className="email" href={artistLinks.email}>{artistLinks.email.slice(7)}</a>
          <form method="dialog">
            <button aria-label="Close booking panel"><X aria-hidden="true" /></button>
          </form>
        </div>
      </dialog>
    </>
  );
}
