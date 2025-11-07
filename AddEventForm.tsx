import React, { useState } from "react";
import { EventItem } from "../types/event";

type Props = {
  onAdd: (e: Omit<EventItem, "id">) => void;
};

const AddEventForm: React.FC<Props> = ({ onAdd }) => {
  const [title, setTitle] = useState("");
  const [date, setDate] = useState("");
  const [description, setDescription] = useState("");

  const handleSubmit = (ev: React.FormEvent) => {
    ev.preventDefault();
    if (!title.trim() || !date) return;
    onAdd({ title: title.trim(), date, description: description.trim() });
    setTitle("");
    setDate("");
    setDescription("");
  };

  return (
    <form onSubmit={handleSubmit} className="form">
      <input
        placeholder="Titulo del evento"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />
      <input
        type="date"
        value={date}
        onChange={(e) => setDate(e.target.value)}
      />
      <input
        placeholder="Descripcion (opcional)"
        value={description}
        onChange={(e) => setDescription(e.target.value)}
      />
      <button type="submit">Agregar evento</button>
    </form>
  );
};

export default AddEventForm;
