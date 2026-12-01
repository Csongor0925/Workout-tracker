import { useState } from "react";
import type { Sport } from "../App";
import type { Workout } from "../App";
import type { Training } from "../App";

export type DeletePanelProps = {
    sports: Sport[];
    workouts: Workout[];
    trainings: Training[];
    onDeleteSport: (id: number) => void;
    onDeleteWorkout: (id: number) => void;
    onDeleteTraining: (id: number) => void;
}

export function DeletePanel({ sports, workouts, trainings, onDeleteSport, onDeleteWorkout, onDeleteTraining }: DeletePanelProps) {
    const [selectedType, setSelectedType] = useState("sport");
    const [selectedId, setSelectedId] = useState<number | null>(null);

    function handleDelete() {
        if (selectedId === null) {
            return;
        }

        if (!window.confirm("Biztosan törölni szeretnéd?")) {
            return;
        }

        if (selectedType === "sport") {
            onDeleteSport(selectedId);
        } else if (selectedType === "workout") {
            onDeleteWorkout(selectedId);
        } else if (selectedType === "training") {
            onDeleteTraining(selectedId);
        }

        setSelectedId(null);
    }

    return (
        <div className="deletePanel">
            <h2>Válaszd ki, hogy mit szeretnél törölni</h2>
            <label>
                <input
                    type="radio"
                    name="deletedType"
                    value="sport"
                    checked={selectedType === "sport"}
                    onChange={() => {
                        setSelectedType("sport");
                        setSelectedId(null);
                    }} />
                Sportág
            </label>
            <label>
                <input
                    type="radio"
                    name="deletedType"
                    value="workout"
                    checked={selectedType === "workout"}
                    onChange={() => {
                        setSelectedType("workout");
                        setSelectedId(null);
                    }} />
                Workout sablon
            </label>
            <label>
                <input
                    type="radio"
                    name="deletedType"
                    value="training"
                    checked={selectedType === "training"}
                    onChange={() => {
                        setSelectedType("training");
                        setSelectedId(null);
                    }} />
                Edzés
            </label>
            <select
                value={selectedId ?? ""}
                onChange={(event) => {
                    setSelectedId(
                        event.target.value === "" ? null : Number(event.target.value)
                    );
                }}
            >
                <option value="">Válassz egy elemet!</option>

                {selectedType === "sport" &&
                    sports.map(sport => (
                        <option key={sport.id} value={sport.id}>
                            {sport.name}
                        </option>
                    ))
                }

                {selectedType === "workout" &&
                    workouts.map(workout => (
                        <option key={workout.id} value={workout.id}>
                            {workout.name}
                        </option>
                    ))
                }

                {selectedType === "training" &&
                    trainings.map(training => (
                        <option key={training.id} value={training.id}>
                            {training.date} - {training.duration} perc
                        </option>
                    ))
                }
            </select>
            <button 
                disabled={selectedId === null}
                onClick={handleDelete}>
                Törlés  
            </button>
        </div>
    )
}