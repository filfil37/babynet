import { InlineWidget } from "react-calendly";
import { useParams } from "react-router";

export default function Booking() {
    const doctor = useParams();
    return (
        <>
            <InlineWidget url={`https://calendly.com/${doctor.id}/`} />
        </>
    )
}