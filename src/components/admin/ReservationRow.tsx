"use client";

import { useTransition } from "react";
import { setReservationStatus } from "@/app/admin/(dashboard)/reservations/actions";

type Status = "pending" | "confirmed" | "cancelled";

type Props = {
  id: string;
  name: string;
  phone: string;
  date: string;
  time: string;
  partySize: number;
  type: string;
  notes: string | null;
  status: Status;
  createdAt: string;
};

const statusStyles: Record<Status, string> = {
  pending: "bg-terra/20 text-terra",
  confirmed: "bg-gold/20 text-gold-lt",
  cancelled: "bg-line text-smoke line-through",
};

export function ReservationRow(props: Props) {
  const [pending, startTransition] = useTransition();

  function update(status: Status) {
    startTransition(async () => {
      await setReservationStatus(props.id, status);
    });
  }

  // Normalise the guest's phone to wa.me international format (Rwanda +250).
  const waPhone = props.phone.replace(/[^0-9]/g, "").replace(/^0/, "250");
  const confirmMsg = `Hi ${props.name}, your Sundowner reservation for ${props.partySize} on ${props.date} at ${props.time} is confirmed. See you then!`;
  const guestWa = `https://wa.me/${waPhone}?text=${encodeURIComponent(confirmMsg)}`;

  return (
    <div className={`rounded-xl border border-line bg-night p-4 ${pending ? "opacity-60" : ""}`}>
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <p className="font-semibold text-cream">
            {props.name}{" "}
            <span className="text-sm font-normal text-smoke">· {props.partySize} guests · {props.type}</span>
          </p>
          <p className="mt-0.5 text-sm text-cream-2">
            {props.date} at {props.time}
          </p>
          <p className="mt-0.5 text-sm text-smoke">
            <a href={`tel:${props.phone}`} className="hover:text-gold-lt">{props.phone}</a>
          </p>
          {props.notes && <p className="mt-1 text-sm italic text-smoke">“{props.notes}”</p>}
        </div>
        <span className={`rounded-full px-3 py-1 text-xs font-bold uppercase tracking-wider ${statusStyles[props.status]}`}>
          {props.status}
        </span>
      </div>

      <div className="mt-3 flex flex-wrap gap-2">
        {props.status !== "confirmed" && (
          <button
            onClick={() => update("confirmed")}
            disabled={pending}
            className="rounded-full bg-amber px-3 py-1.5 text-xs font-semibold text-after-dark hover:bg-ember hover:text-ivory disabled:opacity-50"
          >
            Confirm
          </button>
        )}
        {props.status !== "pending" && (
          <button
            onClick={() => update("pending")}
            disabled={pending}
            className="rounded-full border border-line px-3 py-1.5 text-xs font-semibold text-cream-2 hover:border-gold disabled:opacity-50"
          >
            Mark pending
          </button>
        )}
        {props.status !== "cancelled" && (
          <button
            onClick={() => update("cancelled")}
            disabled={pending}
            className="rounded-full border border-line px-3 py-1.5 text-xs font-semibold text-terra hover:border-terra disabled:opacity-50"
          >
            Cancel
          </button>
        )}
        <a
          href={guestWa}
          target="_blank"
          rel="noopener noreferrer"
          className="rounded-full border border-line px-3 py-1.5 text-xs font-semibold text-cream-2 hover:border-gold hover:text-gold-lt"
        >
          WhatsApp guest
        </a>
      </div>
    </div>
  );
}
