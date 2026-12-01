import { useState } from "react";
import type { Sport } from "../App";
import type { Workout } from "../App";

export type TrainingFormProps = {
    sports: Sport[];
    workouts: Workout[];
    onAddTraining: (date: string, duration: number, workoutId: number, title: string, description?: string) => void;
}

export function TrainingForm({ sports, workouts, onAddTraining }: TrainingFormProps) {
    const [date, setDate] = useState("");
    const [duration, setDuration] = useState("");
    const [description, setDescription] = useState("");
    const [title, setTitle] = useState("");
    const [selectedWorkoutId, setSelectedWorkoutId] = useState<number | null>(null);
    const [selectedSportId, setSelectedSportId] = useState<number | null>(null);

    const filteredWorkouts = workouts.filter(workout => workout.sportId === selectedSportId);

    function getCurrentDateTime() {
        const now = new Date();
        const localDate = new Date(now.getTime() - now.getTimezoneOffset() * 60000);

        return localDate.toISOString().slice(0, 16);
    }

    function handleAddTraining() {
        const cleanDate = date.trim(); 
        const cleanTitle = title.trim();
        const cleanDescription = description.trim();

        if (selectedWorkoutId === null || new Date(date) < new Date(getCurrentDateTime())) {
            alert("Múltbeli időpontot nem lehet megadni az edzés kezdetének!");
            return;
        }

        onAddTraining(cleanDate, Number(duration), selectedWorkoutId, cleanTitle, cleanDescription);
        setDate("");
        setDuration("");
        setTitle("");
        setDescription("");
        setSelectedWorkoutId(null);
    }

    return (
        <div className="trainingForms">
            <input
                type="datetime-local"
                value={date}
                min={getCurrentDateTime()}
                onChange={(event) => setDate(event.target.value)}
            />
            <input
                type="number"
                min="1"
                step="1"
                placeholder="Időtartam (perc)"
                value={duration}
                onChange={(event) => setDuration(event.target.value)}
            />
            <select
                value={selectedSportId ?? ""}
                onChange={(event) => {
                    setSelectedSportId(
                        event.currentTarget.value === "" ? null : Number(event.currentTarget.value));
                    setSelectedWorkoutId(null);
                }}>
                <option value="">Válassz sportágat!</option>

                {sports.map((sport) => (
                    <option key={sport.id} value={sport.id}>
                        {sport.name}
                    </option>
                ))}
            </select>
            <select
                value={selectedWorkoutId ?? ""}
                onChange={(event) => setSelectedWorkoutId(
                    event.currentTarget.value === "" ? null : Number(event.currentTarget.value)
                )}>
                <option value="">Válassz edzéssablont!</option>

                {filteredWorkouts.map((workout) => (
                    <option key={workout.id} value={workout.id}>
                        {workout.name}
                    </option>
                ))}
            </select>
            <input
                type="text"
                placeholder="Edzés címe"
                value={title}
                onChange={(event) => setTitle(event.target.value)}
            />
            <textarea
                placeholder="Leírás"
                value={description}
                onChange={(event) => setDescription(event.target.value)}
            />
            <button
                disabled={date.trim().length === 0 || title.trim().length === 0 || duration.trim().length === 0 || selectedWorkoutId === null || new Date(date) < new Date(getCurrentDateTime())}
                onClick={handleAddTraining}>
                Edzés hozzáadása
            </button>
        </div>
    )
}