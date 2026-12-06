import { useState } from "react";
import type { Sport } from "../App";
import type { Workout } from "../App";

export type WorkoutFormProps = {
    sports: Sport[];
    workouts: Workout[];
    onAddWorkout: (sportId: number, name: string) => void;
}

export function WorkoutForm({ sports, workouts, onAddWorkout }: WorkoutFormProps) {
    const [name, setName] = useState("");
    const [selectedSportId, setSelectedSportId] = useState<number | null>(null);

    function handleAddWorkout() {
        const cleanName = name.trim();
        if (cleanName.length === 0 || selectedSportId === null) {
            return;
        }

        onAddWorkout(selectedSportId, cleanName);
        setName("");
        setSelectedSportId(null);
    }

    return (
        <div className="workoutForms">

            <label>
                Az új edzéssablon neve
                <input
                    type="text"
                    placeholder="Edzés neve"
                    value={name}
                    onChange={(event) => setName(event.currentTarget.value)}
                />
            </label>

            <label>
                Sportág kiválasztása az edzéssablonhoz
                <select
                    value={selectedSportId ?? ""}
                    onChange={(event) => setSelectedSportId(
                        event.target.value === "" ? null : Number(event.target.value)
                    )}
                >
                    <option value="">Válasszon sportágot</option>
                    
                    {sports.map((sport) => (
                        <option key={sport.id} value={sport.id}>
                            {sport.name}
                        </option>
                    ))}
                </select>
            </label>

            <button
                disabled={selectedSportId === null || name.trim().length === 0}
                onClick={handleAddWorkout}>
                Edzéssablon hozzáadása
            </button>

            <label>
                Eddig hozzáadott edzéssablonok listája
                <select>
                    <option>A rendszerben lévő edzéssablonok</option>

                    {workouts.map(workout => (
                        <option key={workout.id} value={workout.id}>
                            {workout.name}
                        </option>
                    ))}
                </select>
            </label>
        </div>
    )
}