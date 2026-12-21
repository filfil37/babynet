import { supabase } from "../lib/supabase";

export type Meeting = {
  id: number;
  doctorId: string;
  doctorName: string;
  startsAt: Date;
  status: "scheduled" | "canceled";
  paymentStatus: "unpaid" | "paid";
};

function toMeeting(row: any): Meeting {
  return {
    id: row.id,
    doctorId: row.doctor_id,
    doctorName: row.doctor_name,
    startsAt: new Date(row.starts_at),
    status: row.status,
    paymentStatus: row.payment_status,
  };
}

export async function getMeetings(): Promise<Meeting[]> {
  const { data, error } = await supabase
    .from("consultations")
    .select("*")
    .order("starts_at", { ascending: true });
  if (error) throw error;
  return data.map(toMeeting);
}

// Called after the parent picks a time in the Calendly widget.
// The Edge Function looks up the real time in Calendly's API and saves the meeting,
// so the browser never needs a Calendly token.
export async function confirmBooking(
  eventUri: string,
  inviteeUri: string,
  doctorId: string,
  doctorName: string
): Promise<Meeting> {
  const { data, error } = await supabase.functions.invoke("consultations", {
    body: { action: "confirm", eventUri, inviteeUri, doctorId, doctorName },
  });
  if (error) throw error;
  if (data.error) throw new Error(data.error);
  return toMeeting(data.meeting);
}

export async function cancelMeeting(meetingId: number): Promise<void> {
  const { data, error } = await supabase.functions.invoke("consultations", {
    body: { action: "cancel", meetingId },
  });
  if (error) throw error;
  if (data.error) throw new Error(data.error);
}
