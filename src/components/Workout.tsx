import { useState } from "react";
import type { Sport } from "../App";

export type WorkoutFormProps = {
    sports: Sport[];
    onAddWorkout: (id: number, name: string) => void;
}

export function WorkoutForm({ sports, onAddWorkout }: WorkoutFormProps) {
    const [name, setName] = useState("");
    const [selectedSportId, setSelectedSportId] = useState<number | null>(null);

    function handleAddWorkout() {
        const cleanName = name.trim();
        if (cleanName.length === 0 || selectedSportId === null) {
            return;
        }

        onAddWorkout(selectedSportId, cleanName);
        setName("");
    }

    return (
        <div className="workoutForms">
            <input
                type="text"
                placeholder="Edzés neve"
                value={name}
                onChange={(event) => setName(event.currentTarget.value)}>
            </input>
            <select
                value={selectedSportId ?? ""}
                onChange={(event) => setSelectedSportId(
                    event.currentTarget.value === "" ? null : Number(event.currentTarget.value))}>
                <option value="">Válasszon sportágot</option>
                {sports.map((sport) => (
                    <option key={sport.id} value={sport.id}>
                        {sport.name}
                    </option>
                ))}
            </select>
            <button 
                disabled={selectedSportId === null || name.trim().length === 0}
                onClick={handleAddWorkout}>
                Edzés hozzáadása
            </button>
        </div>
    )
}