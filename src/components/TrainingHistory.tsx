import { useState } from "react";
import type { Training } from "../App";
import type { Workout } from "../App";
import type { Sport } from "../App";
import { TrainingResults } from "./TrainingResults";

export type TrainingHistoryProps = {
    trainings: Training[];
    workouts: Workout[];
    sports: Sport[];
}

export function TrainingHistory({ trainings, workouts, sports }: TrainingHistoryProps) {
    const [selectedCategory, setSelectedCategory] = useState("all");
    const [selectedDate, setSelectedDate] = useState("");
    const [selectedId, setSelectedId] = useState<number | null>(null);
    const [searchText, setSearchText] = useState("");
    const [filteredTrainings, setFilteredTrainings] = useState<Training[]>(trainings);

    function filterTrainings() {
        const result = trainings.filter(training => {
            if (!training.title.toLowerCase().includes(searchText.toLowerCase())) {
                return false;
            }
            if (selectedDate !== "" &&
                training.date.slice(0, 10) !== selectedDate) {
                return false;
            }
            if (selectedCategory === "all") {
                return true;
            }

            if (selectedId === null) {
                return false;
            }

            if (selectedCategory === "workout") {
                return training.workoutId === selectedId;
            }

            if (selectedCategory === "sport") {
                const workout = workouts.find(
                    workout => workout.id === training.workoutId
                );

                return workout?.sportId === selectedId;
            }

            return false;
        });

        setFilteredTrainings(result);
    }

    function resetFilters() {
        setSelectedCategory("all");
        setSelectedId(null);
        setSelectedDate("");
        setSearchText("");
        setFilteredTrainings(trainings);
    }

    return (
        <div className="trainingHistory">
            <h2>Edzéselőzmények megtekintése</h2>
            <fieldset>
                <legend>Szűrési lehetőségek</legend>
                <label>Szűrés kategóriák alapján</label>

                <select
                    value={selectedCategory}
                    onChange={(event) => {
                        setSelectedCategory(event.currentTarget.value);
                        setSelectedId(null);
                    }}>
                    <option value="all">Összes edzés</option>
                    <option value="sport">Sportág szerint</option>
                    <option value="workout">Edzéssablon szerint</option>
                </select>

                {selectedCategory !== "all" && (
                    <>
                        <label>Szűrési érték kiválasztása</label>
                        <select
                            value={selectedId ?? ""}
                            onChange={(event) => setSelectedId(Number(event.currentTarget.value) || null)}>
                            <option value="">Válassz egy elemet</option>
                            {selectedCategory === "sport" &&
                                sports.map(sport => (
                                    <option key={sport.id} value={sport.id}>
                                        {sport.name}
                                    </option>
                                ))
                            }

                            {selectedCategory === "workout" &&
                                workouts.map(workout => (
                                    <option key={workout.id} value={workout.id}>
                                        {workout.name}
                                    </option>
                                ))
                            }
                        </select>
                    </>
                )}

                <label>Szűrés dátum szerint</label>
                <input
                    type="date"
                    value={selectedDate}
                    onChange={(event) => setSelectedDate(event.currentTarget.value)}
                />

                <label>Szűrés cím alapján</label>
                <input
                    type="text"
                    placeholder="Keresés..."
                    value={searchText}
                    onChange={(event) => setSearchText(event.currentTarget.value)}
                />

                <button
                    disabled={selectedCategory !== "all" && selectedId === null}
                    onClick={filterTrainings}>
                    Szűrés
                </button>

                <button
                    onClick={resetFilters}>
                    Szűrők törlése
                </button>
            </fieldset>

            <TrainingResults
                trainings={filteredTrainings}
                workouts={workouts}
                sports={sports}
            />
        </div>
    )
}