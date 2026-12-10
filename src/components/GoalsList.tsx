import { useState } from "react";
import { GoalResult } from "./GoalResults";
import type { Workout } from "../App";
import type { Sport } from "../App";
import type { CountGoal } from "../App";
import type { DeadlineGoal } from "../App";
import './goalResult.css'


/**
 * A GoalsList komponens számára átadandó tulajdonságokat definiálja.
 * Tartalmazza a sportágak, edzéssablonok és a kétféle cél listáját.
 */
export type GoalsListProps = {
    sports: Sport[];
    workouts: Workout[];
    countGoals: CountGoal[];
    deadlineGoals: DeadlineGoal[];
}


/**
 * Megjeleníti a rendszerben tárolt célok keresésére és szűrésére szolgáló felületet.
 * Lehetővé teszi a célok kategória, státusz, cím és létrehozási dátum
 * szerinti szűrését, majd megjeleníti a megfelelő találatokat.
 *
 * @param sports - A rendszerben tárolt sportágak listája.
 * @param workouts - A rendszerben tárolt edzéssablonok listája.
 * @param countGoals - A gyakoriság alapú célok listája.
 * @param deadlineGoals - A határidő alapú célok listája.
 */
export function GoalsList({ sports, workouts, countGoals, deadlineGoals }: GoalsListProps) {
    const [selectedCategory, setSelectedCategory] = useState("");
    const [selectedDate, setSelectedDate] = useState("");
    const [selectedStatus, setSelectedStatus] = useState("");
    const [searchText, setSearchText] = useState("");
    const [hasSearched, setHasSearched] = useState(false);
    const allGoals = [...countGoals, ...deadlineGoals];
    const [filteredGoals, setFilteredGoals] = useState<(CountGoal | DeadlineGoal)[]>(allGoals);


     /**
     * A kiválasztott kategória alapján meghatározza a vizsgálandó célokat,
     * majd státusz, cím és létrehozási dátum szerint tovább szűri őket.
     * Az eredményt eltárolja, és jelzi a szűrés végrehajtását.
     */
    function handleFilterGoals() {
        let results: (CountGoal | DeadlineGoal)[] = [];

        // A kiinduló céltömb kiválasztása kategória alapján.
        if (selectedCategory === "all") {
            results = allGoals;
        }

        else if (selectedCategory === "count") {
            results = countGoals;
        }

        else if (selectedCategory === "deadline") {
            results = deadlineGoals
        }

        // A kiválasztott céltömb további szűrése a megadott feltételek alapján.
        if (selectedStatus !== "") {
            results = results.filter(result => result.status === selectedStatus);
        }

        if (searchText !== "") {
            results = results.filter(goal => goal.title.toLowerCase().includes(searchText.toLowerCase()));
        }

        if (selectedDate !== "") {
            results = results.filter(goal => goal.timeOfCreation.slice(0, 10) === selectedDate);
        }

        setFilteredGoals(results);
        setHasSearched(true);
    }


     /**
     * Visszaállítja a szűrési feltételeket az alapértelmezett értékekre,
     * törli a korábbi keresés állapotát és visszaállítja a teljes céllistát.
     */
    function resetFilters() {
        setSelectedCategory("");
        setSelectedDate("");
        setSelectedStatus("");
        setSearchText("");
        setFilteredGoals(allGoals);
        setHasSearched(false);
    }

    return (
        <div className="goalsList">

            <h1>Célok és a hozzájuk kapcsolódó részletes információk megtekintése</h1>

            <fieldset>
                <legend>Szűrési lehetőségek</legend>

                <label className="form-label">
                    A cél típusának a kiválasztása
                    <select className="form-select"
                        value={selectedCategory}
                        onChange={(event) => {
                            setSelectedCategory(event.target.value);
                            setSelectedStatus("");
                            setSearchText("");
                            setSelectedDate("");
                            setHasSearched(false);
                        }}
                    >
                        <option value="">Válassz egy elemet</option>
                        <option value="all">Összes cél</option>
                        <option value="count">Gyakoriság alapú célok</option>
                        <option value="deadline">Határidő alapú célok</option>
                    </select>
                </label>

                <label className="form-label">
                    Státusz kiválasztása
                    <select className="form-select"
                        value={selectedStatus}
                        onChange={(event) => {
                            setSelectedStatus(event.target.value);
                            setHasSearched(false);
                        }}
                    >
                        <option value="">Válassz egy státuszt</option>
                        <option value="inProgress">Folyamatban</option>
                        <option value="finished">Teljesített</option>
                    </select>
                </label>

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

                <button className="btn"
                    disabled={selectedCategory === ""}
                    onClick={handleFilterGoals}>
                    Szűrés
                </button>

                <button className="btn"
                    onClick={resetFilters}>
                    Szűrők törlése
                </button>
            </fieldset>

            {selectedCategory === "" && (
                <p>Válassz egy szűrési lehetőséget</p>
            )}

            {selectedCategory !== "" && (selectedCategory === "all" || hasSearched) && (
                <GoalResult
                    goals={hasSearched ? filteredGoals : allGoals}
                    workouts={workouts}
                    sports={sports}
                />
            )}
        </div>
    )
}
