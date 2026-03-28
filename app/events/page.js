import { Suspense } from "react";
import EventsPage from "./EventsPage";

export default function Page() {
  return (
    <Suspense fallback={<div>Loading events...</div>}>
      <EventsPage />
    </Suspense>
  );
}