import { useState } from "react";
import { GoalResult } from "./GoalResults";
import type { Workout } from "../App";
import type { Sport } from "../App";
import type { CountGoal } from "../App";
import type { DeadlineGoal } from "../App";
import './goalResult.css'

export type GoalsListProps = {
    sports: Sport[];
    workouts: Workout[];
    countGoals: CountGoal[];
    deadlineGoals: DeadlineGoal[];
}

export function GoalsList({ sports, workouts, countGoals, deadlineGoals }: GoalsListProps) {
    const [selectedCategory, setSelectedCategory] = useState("");
    const [selectedDate, setSelectedDate] = useState("");
    const [selectedStatus, setSelectedStatus] = useState("");
    const [searchText, setSearchText] = useState("");
    const [hasSearched, setHasSearched] = useState(false);
    const allGoals = [...countGoals, ...deadlineGoals];
    const [filteredGoals, setFilteredGoals] = useState<(CountGoal | DeadlineGoal)[]>(allGoals);

    function handleFilterGoals() {
        let results: (CountGoal | DeadlineGoal)[] = [];

        if (selectedCategory === "all") {
            results = allGoals;
        }

        else if (selectedCategory === "count") {
            results = countGoals;
        }

        else if (selectedCategory === "deadline") {
            results = deadlineGoals
        }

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
