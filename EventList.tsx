import React from "react";
import { EventItem } from "../types/event";
import EventItemComponent from "./EventItem";

type Props = {
  events: EventItem[];
  onRemove: (id: string) => void;
};

const EventList: React.FC<Props> = ({ events, onRemove }) => {
  if (events.length === 0) return <p>No hay eventos.</p>;

  return (
    <div className="event-list">
      {events.map((e) => (
        <EventItemComponent key={e.id} event={e} onRemove={onRemove} />
      ))}
    </div>
  );
};

export default EventList;
