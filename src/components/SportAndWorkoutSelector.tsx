import type { Sport } from "../App";
import type { Workout } from "../App";

export type SportAndWorkoutSelectorProps = {
    sports: Sport[];
    workouts: Workout[];
    selectedSportId: number | null;
    selectedWorkoutId: number | null;
    onSportChange: (id: number | null) => void;
    onWorkoutChange: (id: number | null) => void;
}


export function SportAndWorkoutSelector({ sports, workouts, selectedSportId, selectedWorkoutId, onSportChange, onWorkoutChange }: SportAndWorkoutSelectorProps) {

    const filteredWorkouts = workouts.filter(workout => workout.sportId === selectedSportId);

    return (
        <div className="sportAndWorkoutSelector">
            <label>
                Sportág választása
                <select
                    value={selectedSportId ?? ""}
                    onChange={(event) => {
                        onSportChange(
                            event.currentTarget.value === "" ? null : Number(event.currentTarget.value));
                        onWorkoutChange(null);
                    }}
                >
                    <option value="">Válassz sportágat!</option>

                    {sports.map((sport) => (
                        <option key={sport.id} value={sport.id}>
                            {sport.name}
                        </option>
                    ))}
                </select>
            </label>

            <label>
                Edzéssablon választása
                <select
                    value={selectedWorkoutId ?? ""}
                    onChange={(event) => onWorkoutChange(
                        event.currentTarget.value === "" ? null : Number(event.currentTarget.value)
                    )}>
                    <option value="">Válassz edzéssablont!</option>

                    {filteredWorkouts.map((workout) => (
                        <option key={workout.id} value={workout.id}>
                            {workout.name}
                        </option>
                    ))}
                </select>
            </label>
        </div>
    )
}