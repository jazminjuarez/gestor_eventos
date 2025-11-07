import React from "react";
import { EventItem as EventType } from "../types/event";

type Props = {
  event: EventType;
  onRemove: (id: string) => void;
};

const EventItem: React.FC<Props> = ({ event, onRemove }) => {
  return (
    <div className="event-item">
      <div>
        <strong>{event.title}</strong>
        <div>{event.date}</div>
        {event.description && <small>{event.description}</small>}
      </div>
      <div>
        <button onClick={() => onRemove(event.id)}>Eliminar</button>
      </div>
    </div>
  );
};

export default EventItem;
