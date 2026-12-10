import { useState } from "react";
import type { Training } from "../App";
import type { Workout } from "../App";
import type { Sport } from "../App";
import type { CountGoal } from "../App";
import type { DeadlineGoal } from "../App";
import { TrainingResults } from "./TrainingResults";
import './trainingHistory.css'


/**
 * A TrainingHistory komponens számára átadandó tulajdonságokat definiálja.
 * Tartalmazza a rögzített edzéseket, edzéssablonokat, sportágakat
 * és a hozzájuk kapcsolódó célok listáit.
 */
export type TrainingHistoryProps = {
    trainings: Training[];
    workouts: Workout[];
    sports: Sport[];
    countGoals: CountGoal[];
    deadlineGoals: DeadlineGoal[];
}


/**
 * Megjeleníti az edzéselőzmények keresésére és szűrésére szolgáló felületet.
 * Lehetővé teszi az edzések sportág, edzéssablon, cím és dátum
 * szerinti szűrését, majd megjeleníti a megfelelő találatokat.
 *
 * @param trainings - A rendszerben rögzített edzések listája.
 * @param workouts - A rendszerben tárolt edzéssablonok listája.
 * @param sports - A rendszerben tárolt sportágak listája.
 * @param countGoals - A gyakoriság alapú célok listája.
 * @param deadlineGoals - A határidő alapú célok listája.
 */
export function TrainingHistory({ trainings, workouts, sports, countGoals, deadlineGoals }: TrainingHistoryProps) {
    const [selectedCategory, setSelectedCategory] = useState("");
    const [selectedDate, setSelectedDate] = useState("");
    const [selectedId, setSelectedId] = useState<number | null>(null);
    const [searchText, setSearchText] = useState("");
    const [filteredTrainings, setFilteredTrainings] = useState<Training[]>(trainings);
    const [hasSearched, setHasSearched] = useState(false);


      /**
     * A kiválasztott kategória alapján meghatározza a vizsgálandó edzéseket,
     * majd cím és dátum szerint tovább szűri őket.
     * Az eredményt eltárolja, és jelzi a szűrés végrehajtását.
     */
    function handleFilterTrainings() {
        let results: Training[] = [];

         // A kiinduló edzéslista meghatározása a kiválasztott kategória alapján.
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

        // A kiválasztott edzések további szűrése cím és dátum alapján.
        if (searchText !== "") {
            results = results.filter(training => training.title.toLowerCase().includes(searchText.toLowerCase()));
        }

        if (selectedDate !== "") {
            results = results.filter(training => training.date.slice(0, 10) === selectedDate);
        }

        setFilteredTrainings(results);
        setHasSearched(true);
    }

    
    /**
     * Visszaállítja a szűrési feltételeket az alapértelmezett értékekre,
     * törli a korábbi keresés állapotát és visszaállítja a teljes edzéslistát.
     */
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
                            setSearchText("");
                            setSelectedDate("");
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