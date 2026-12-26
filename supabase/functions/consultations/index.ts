// Supabase Edge Function: consultations
//
// Receives two actions from the app (always with the logged-in user's token):
//   confirm  - after a parent books a time in the Calendly widget: looks up the
//              event in Calendly's API and saves the meeting to the consultations table.
//   cancel   - cancels the event in Calendly (frees the doctor's calendar) and
//              marks the meeting canceled in the table.
//
// Deploy:  supabase functions deploy consultations
// Secret:  supabase secrets set CALENDLY_TOKEN=your-personal-access-token
//          (create the token at developer.calendly.com; it needs scheduled_events read and write)

/*
import { createClient } from "https://esm.sh/@supabase/supabase-js@2";

// Deno - a JavaScript runtime like Node but designed for serverless hosting
const supabase = createClient(
	Deno.env.get("SUPABASE_URL") ?? "",
	Deno.env.get("SUPABASE_SERVICE_ROLE_KEY") ?? ""
);

const CALENDLY_TOKEN = Deno.env.get("CALENDLY_TOKEN") ?? "";

// The browser sends an OPTIONS preflight before the real POST, and it must be
// answered with these headers or the request is blocked as cross-origin.
// "*" lets any origin call the function
const corsHeaders = {
	"Access-Control-Allow-Origin": "*",
	"Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
};

// turns data into json response w cors headers
function json(body: unknown, status = 200): Response {
	return new Response(JSON.stringify(body), {
		status,
		headers: { ...corsHeaders, "Content-Type": "application/json" },
	});
}

// gets event details from calendly using token and event uri
async function calendlyResource(uri: string): Promise<any> {
	const response = await fetch(uri, {
		headers: { Authorization: "Bearer " + CALENDLY_TOKEN },
	});
	if (!response.ok) {
		throw new Error("Calendly request failed with status " + response.status);
	}
	const body = await response.json();
	return body.resource;
}

// gets last part of uri (calendly meeting id)
function lastSegment(uri: string): string {
	return uri.split("/").filter(Boolean).pop() ?? "";
}

// serves every http request and returns response to client (browser)
Deno.serve(async (req: Request) => {
	// browser's preflight request for cross-origin interaction
	if (req.method === "OPTIONS") {
		return new Response("ok", { headers: corsHeaders });
	}

	// only POST allowed
	if (req.method !== "POST") {
		return json({ error: "POST only" }, 405);
	}

	// Identify the logged-in parent from the token the client sends.
	const token = req.headers.get("Authorization")?.replace("Bearer ", "") ?? "";
	const { data: authData } = await supabase.auth.getUser(token);
	const user = authData?.user;
	if (!user) {
		return json({ error: "Not logged in" }, 401);
	}

	// get request body
	let body: any;
	try {
		body = await req.json();
	} catch {
		return json({ error: "Invalid JSON" }, 400);
	}

	try {
		if (body.action === "confirm") {
			const { eventUri, inviteeUri, doctorId, doctorName } = body;
			if (typeof eventUri !== "string" || typeof doctorId !== "string" || typeof doctorName !== "string") {
				return json({ error: "Missing booking details" }, 400);
			}

			// The widget only gives URIs; gets event time from Calendly's API
			const event = await calendlyResource(eventUri);

			// save event details to db
			const { data, error } = await supabase
				.from("consultations")
				.insert({
				user_id: user.id,
				doctor_id: doctorId,
				doctor_name: doctorName,
				calendly_event_uri: event.uri,
				starts_at: event.start_time,
				})
				.select()
				.single();

			if (error) {
				// The callback can fire twice for one booking; the unique index on
				// calendly_event_uri catches that, and we return the saved row.
				if (error.code === "23505") {
					const { data: existing } = await supabase
						.from("consultations")
						.select()
						.eq("calendly_event_uri", event.uri)
						.eq("user_id", user.id)
						.maybeSingle();
					if (existing) {
						return json({ meeting: existing });
					}
				}
				return json({ error: error.message }, 500);
			}

			// return saved meeting to browser
			return json({ meeting: data });
		}

		if (body.action === "cancel") {
			// find meeting to cancel and check if it belongs to logged in user
			const meetingId = Number(body.meetingId);
			const { data: meeting } = await supabase
				.from("consultations")
				.select()
				.eq("id", meetingId)
				.eq("user_id", user.id)
				.maybeSingle();

			if (!meeting) {
				return json({ error: "Meeting not found" }, 404);
			}
			if (meeting.status === "canceled") {
				return json({ meeting });
			}

			// cancel in Calendly first
			const eventUuid = lastSegment(meeting.calendly_event_uri);
			const cancelResponse = await fetch(
				"https://api.calendly.com/scheduled_events/" + eventUuid + "/cancellation",
				{
					method: "POST",
					headers: {
						Authorization: "Bearer " + CALENDLY_TOKEN,
						"Content-Type": "application/json",
					},
					body: JSON.stringify({ reason: "Canceled by the parent in BabyNet." }),
				}
			);
			if (!cancelResponse.ok) {
				return json({ error: "Calendly could not cancel the meeting (status " + cancelResponse.status + ")" }, 500);
			}

			// if meeting is cancelled in calendly, update row in db
			const { data: updated, error: updateError } = await supabase
				.from("consultations")
				.update({ status: "canceled" })
				.eq("id", meetingId)
				.select()
				.single();
			if (updateError) {
				return json({ error: updateError.message }, 500);
			}

			// return update
			return json({ meeting: updated });
		}

		return json({ error: "Unknown action" }, 400);
	} catch (err) {
		return json({ error: String((err as Error)?.message ?? err) }, 500);
	}
});
*/