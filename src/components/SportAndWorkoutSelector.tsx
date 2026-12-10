import type { Sport } from "../App";
import type { Workout } from "../App";
import './trainingForm.css'


/**
 * A SportAndWorkoutSelector komponens számára átadandó tulajdonságokat definiálja.
 * Tartalmazza a sportágak és edzéssablonok listáját, a kiválasztott azonosítókat,
 * valamint a választások módosítását kezelő callback függvényeket.
 */
export type SportAndWorkoutSelectorProps = {
    sports: Sport[];
    workouts: Workout[];
    selectedSportId: number | null;
    selectedWorkoutId: number | null;
    onSportChange: (id: number | null) => void;
    onWorkoutChange: (id: number | null) => void;
}


/**
 * Megjeleníti a sportág és az ahhoz tartozó edzéssablon kiválasztására
 * szolgáló legördülő listákat.
 * Sportágváltáskor törli a korábbi edzéssablon-kiválasztást.
 *
 * @param sports - A rendszerben tárolt sportágak listája.
 * @param workouts - A rendszerben tárolt edzéssablonok listája.
 * @param selectedSportId - A kiválasztott sportág azonosítója.
 * @param selectedWorkoutId - A kiválasztott edzéssablon azonosítója.
 * @param onSportChange - A sportágválasztást kezelő callback függvény.
 * @param onWorkoutChange - Az edzéssablon-választást kezelő callback függvény.
 */
export function SportAndWorkoutSelector({ sports, workouts, selectedSportId, selectedWorkoutId, onSportChange, onWorkoutChange }: SportAndWorkoutSelectorProps) {

    const filteredWorkouts = workouts.filter(workout => workout.sportId === selectedSportId);

    return (
        <div className="trainingInputFirst">
            <label className="form-label">
                Sportág választása
                <select className="form-select"
                    value={selectedSportId ?? ""}
                    onChange={(event) => { onSportChange(
                        event.target.value === "" ? null : Number(event.target.value));
                        onWorkoutChange(null);
                    }}
                >
                    <option value="">Válassz sportágat</option>

                    {sports.map(sport => (
                        <option key={sport.id} value={sport.id}>
                            {sport.name}
                        </option>
                    ))}
                </select>
            </label>

            <label className="form-label">
                Edzéssablon választása
                <select className="form-select"
                    value={selectedWorkoutId ?? ""}
                    onChange={(event) => onWorkoutChange(
                        event.target.value === "" ? null : Number(event.target.value)
                    )}
                >
                    <option value="">Válassz edzéssablont</option>

                    {filteredWorkouts.map(workout => (
                        <option key={workout.id} value={workout.id}>
                            {workout.name}
                        </option>
                    ))}
                </select>
            </label>
        </div>
    )
}