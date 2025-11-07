import React, { useState } from "react";
import AddEventForm from "./components/AddEventForm";
import EventList from "./components/EventList";
import { EventItem as EventType } from "./types/event";

const initialEvents: EventType[] = [
  { id: "1", title: "Conferencia React", date: "2025-11-10", description: "Introducción a React" },
  { id: "2", title: "Taller Node.js", date: "2025-11-15", description: "Fundamentos de Node.js" },
];

function App() {
  const [events, setEvents] = useState<EventType[]>(initialEvents);

  const addEvent = (event: Omit<EventType, "id">) => {
    const newEvent: EventType = { ...event, id: Date.now().toString() };
    setEvents((prev) => [newEvent, ...prev]);
  };

  const removeEvent = (id: string) => {
    setEvents((prev) => prev.filter((e) => e.id !== id));
  };

  return (
    <div className="container">
      <h1>Gestor de Eventos</h1>
      <AddEventForm onAdd={addEvent} />
      <EventList events={events} onRemove={removeEvent} />
    </div>
  );
}

export default App;
