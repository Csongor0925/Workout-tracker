import { useState } from "react";
import type { Sport } from "../App";
import type { Workout } from "../App";
import './workoutForm.css'


/**
 * A WorkoutForm komponens számára átadandó tulajdonságokat definiálja.
 * Tartalmazza a sportágak és edzéssablonok listáját, valamint
 * az új edzéssablon hozzáadását kezelő callback függvényt.
 */
export type WorkoutFormProps = {
    sports: Sport[];
    workouts: Workout[];
    onAddWorkout: (sportId: number, name: string) => void;
}


/**
 * Megjeleníti az új edzéssablon hozzáadására szolgáló űrlapot.
 * Lehetővé teszi az edzéssablon nevének és a hozzá tartozó
 * sportágnak a kiválasztását, valamint a meglévő edzéssablonok megtekintését.
 *
 * @param sports - A rendszerben tárolt sportágak listája.
 * @param workouts - A rendszerben tárolt edzéssablonok listája.
 * @param onAddWorkout - Az új edzéssablon hozzáadását kezelő callback függvény.
 */
export function WorkoutForm({ sports, workouts, onAddWorkout }: WorkoutFormProps) {
    const [name, setName] = useState("");
    const [selectedSportId, setSelectedSportId] = useState<number | null>(null);


    /**
     * Ellenőrzi a megadott edzéssablon nevét és a sportág kiválasztását.
     * Érvényes adatok esetén meghívja a hozzáadást kezelő callback függvényt,
     * majd alaphelyzetbe állítja az űrlap mezőit.
     */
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
        <div className="workoutForm">
            <h1>Új edzéssablon hozzáadása a rendszerhez</h1>

            <div className="workoutInput">
                <label className="form-label mb-0">
                    Az új edzéssablon neve
                    <input className="form-control"
                        type="text"
                        placeholder="Edzés neve"
                        value={name}
                        onChange={(event) => setName(event.currentTarget.value)}
                    />
                </label>

                <label className="form-label mb-0">
                    Sportág kiválasztása az edzéssablonhoz
                    <select className="form-select"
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

                <button className="btn"
                    disabled={selectedSportId === null || name.trim().length === 0}
                    onClick={handleAddWorkout}>
                    Edzéssablon hozzáadása
                </button>
            </div>

            <label className="descriptionLabel form-label mb-0">
                Eddig hozzáadott edzéssablonok listája
                <select className="form-select">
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