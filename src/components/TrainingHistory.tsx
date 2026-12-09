import { useState } from "react";
import type { Training } from "../App";
import type { Workout } from "../App";
import type { Sport } from "../App";
import type { CountGoal } from "../App";
import type { DeadlineGoal } from "../App";
import { TrainingResults } from "./TrainingResults";
import './trainingHistory.css'


/**
 * A SportForm komponens számára átadandó tulajdonságokat definiálja.
 */
export type TrainingHistoryProps = {
    trainings: Training[];
    workouts: Workout[];
    sports: Sport[];
    countGoals: CountGoal[];
    deadlineGoals: DeadlineGoal[];
}

/**
 * Új sportág hozzáadására szolgáló űrlapot jelenít meg.
 * Lehetővé teszi egy új sportág nevének megadását, valamint
 * a rendszerben már szereplő sportágak megtekintését.
 *
 * @param sport - A rendszerben jelenleg tárolt sportágak listája.
 * @param onAddSport - Az új sportág hozzáadását végző callbackfüggvény.
 */
export function TrainingHistory({ trainings, workouts, sports, countGoals, deadlineGoals }: TrainingHistoryProps) {
    const [selectedCategory, setSelectedCategory] = useState("");
    const [selectedDate, setSelectedDate] = useState("");
    const [selectedId, setSelectedId] = useState<number | null>(null);
    const [searchText, setSearchText] = useState("");
    const [filteredTrainings, setFilteredTrainings] = useState<Training[]>(trainings);
    const [hasSearched, setHasSearched] = useState(false);


    /**
     * Ellenőrzi a megadott sportág nevét, majd megfelelő érték
     * esetén továbbítja azt a szülőkomponensnek.
     * A hozzáadás kezdeményezése után kiüríti a beviteli mezőt.
     */
    function handleFilterTrainings() {
        let results: Training[] = [];

        if (selectedCategory === "all") {
            results = trainings;
        }

        else if (selectedCategory === "sport") {
            results = trainings.filter(training => {
                const workout = workouts.find(workout => workout.id === training.workoutId);

                if (workout === undefined) {
                    return false;
                }

                return workout.sportId === selectedId;
            });
        }

        else if (selectedCategory === "workout") {
            results = trainings.filter(training => training.workoutId === selectedId);
        }

        if (searchText !== "") {
            results = results.filter(training => training.title.toLowerCase().includes(searchText.toLowerCase()));
        }

        if (selectedDate !== "") {
            results = results.filter(training => training.date.slice(0, 10) === selectedDate);
        }

        setFilteredTrainings(results);
        setHasSearched(true);
    }

    function resetFilters() {
        setSelectedCategory("");
        setSelectedId(null);
        setSelectedDate("");
        setSearchText("");
        setFilteredTrainings(trainings);
        setHasSearched(false);
    }

    return (
        <div className="trainingHistory">

            <h2>Edzéselőzmények megtekintése</h2>

            <fieldset>
                <legend>Szűrési lehetőségek</legend>

                <label className="form-label">
                    Szűrés kategóriák alapján
                    <select className="form-select"
                        value={selectedCategory}
                        onChange={(event) => {
                            setSelectedCategory(event.currentTarget.value);
                            setSelectedId(null);
                            setHasSearched(false);
                            setFilteredTrainings(trainings);
                        }}
                    >
                        <option value="">Válassz egy elemet</option>
                        <option value="all">Összes edzés</option>
                        <option value="sport">Sportág szerint</option>
                        <option value="workout">Edzéssablon szerint</option>
                    </select>
                </label>

                {selectedCategory !== "" && selectedCategory !== "all" && (
                    <label className="form-label">
                        Szűrési érték kiválasztása
                        <select className="form-select"
                            value={selectedId ?? ""}
                            onChange={(event) => { 
                                setSelectedId(event.target.value === "" ? null : Number(event.currentTarget.value));
                                setHasSearched(false);
                            }}
                        >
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
                    </label>
                )}

                <label className="form-label">
                    Szűrés dátum szerint
                    <input className="form-control"
                        type="date"
                        value={selectedDate}
                        onChange={(event) => setSelectedDate(event.currentTarget.value)}
                    />
                </label>

                <label className="form-label">
                    Szűrés cím alapján
                    <input className="form-control"
                        type="text"
                        placeholder="Keresés..."
                        value={searchText}
                        onChange={(event) => setSearchText(event.currentTarget.value)}
                    />
                </label>

                <div className="trainingHistoryButtons">
                    <button className="btn"
                        disabled={selectedCategory !== "all" && selectedId === null}
                        onClick={handleFilterTrainings}>
                        Szűrés
                    </button>

                    <button className="btn"
                        onClick={resetFilters}>
                        Szűrők törlése
                    </button>
                </div>
            </fieldset>

            {selectedCategory === "" && (
                <p>Válassz egy szűrési lehetőséget</p>
            )}

            {selectedCategory !== "" && (selectedCategory === "all" || hasSearched) && (
                <TrainingResults
                    trainings={hasSearched ? filteredTrainings : trainings}
                    workouts={workouts}
                    sports={sports}
                    countGoals={countGoals}
                    deadlineGoals={deadlineGoals}
                />
            )}
        </div>
    )
}