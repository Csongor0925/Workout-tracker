import { useState } from "react";
import type { Sport } from "../App";
import type { Workout } from "../App";
import type { Training } from "../App";
import type { CountGoal } from "../App";
import type { DeadlineGoal } from "../App";
import './deletePanel.css'


/**
 * A DeletePanel komponens számára átadandó tulajdonságokat definiálja.
 * Tartalmazza a törölhető sportágak, edzéssablonok, edzések és célok
 * listáit, valamint az egyes elemtípusok törlését kezelő callback függvényeket.
 */
export type DeletePanelProps = {
    sports: Sport[];
    workouts: Workout[];
    trainings: Training[];
    countGoals: CountGoal[];
    deadlineGoals: DeadlineGoal[];
    onDeleteSport: (id: number) => void;
    onDeleteWorkout: (id: number) => void;
    onDeleteTraining: (id: number) => void;
    onDeleteCountGoal: (id: number) => void;
    onDeleteDeadlineGoal: (id: number) => void;
}


/**
 * Megjeleníti az alkalmazásban tárolt elemek törlésére szolgáló felületet.
 * Lehetővé teszi a törlendő elemtípus és konkrét elem kiválasztását,
 * majd megerősítést kér a törlési művelet végrehajtása előtt.
 *
 * @param sports - A rendszerben tárolt sportágak listája.
 * @param workouts - A rendszerben tárolt edzéssablonok listája.
 * @param trainings - A rendszerben rögzített edzések listája.
 * @param countGoals - A gyakoriság alapú célok listája.
 * @param deadlineGoals - A határidő alapú célok listája.
 * @param onDeleteSport - A sportág törlését kezelő callback függvény.
 * @param onDeleteWorkout - Az edzéssablon törlését kezelő callback függvény.
 * @param onDeleteTraining - Az edzés törlését kezelő callback függvény.
 * @param onDeleteCountGoal - A gyakoriság alapú cél törlését kezelő callback függvény.
 * @param onDeleteDeadlineGoal - A határidő alapú cél törlését kezelő callback függvény.
 */
export function DeletePanel({ sports, workouts, trainings, countGoals, deadlineGoals, onDeleteSport, onDeleteWorkout, onDeleteTraining, onDeleteCountGoal, onDeleteDeadlineGoal }: DeletePanelProps) {
    const [selectedType, setSelectedType] = useState("sport");
    const [selectedId, setSelectedId] = useState<number | null>(null);


    /**
     * Ellenőrzi, hogy a felhasználó kiválasztott-e egy törlendő elemet,
     * majd megerősítést kér a törlés végrehajtásához.
     * Jóváhagyás esetén az elemtípusnak megfelelő callback függvényt
     * hívja meg, végül visszaállítja a kiválasztott elem azonosítóját.
     */
    function handleDelete() {
        if (selectedId === null) {
            return;
        }

        if (!window.confirm("Biztosan törölni szeretnéd?")) {
            return;
        }

        // A kiválasztott elemtípus alapján meghívja a megfelelő törlési műveletet.
        switch (selectedType) {
            case "sport":
                onDeleteSport(selectedId);
                break;

            case "workout":
                onDeleteWorkout(selectedId);
                break;

            case "training":
                onDeleteTraining(selectedId);
                break;

            case "countGoal":
                onDeleteCountGoal(selectedId);
                break;

            case "deadlineGoal":
                onDeleteDeadlineGoal(selectedId);
                break;
        }

        setSelectedId(null);
    }

    return (
        <>
            <h1 className="deleteHeader">Kiválasztott elem törlése</h1>
            <div className="deletePanel">

                <label className="form-label">
                    Sportág törlése
                    <input className="form-check-input"
                        type="radio"
                        name="deletedType"
                        value="sport"
                        checked={selectedType === "sport"}
                        onChange={(event) => {
                            setSelectedType(event.target.value);
                            setSelectedId(null);
                        }} />
                </label>

                <label className="form-label">
                    Edzéssablon törlése
                    <input className="form-check-input"
                        type="radio"
                        name="deletedType"
                        value="workout"
                        checked={selectedType === "workout"}
                        onChange={(event) => {
                            setSelectedType(event.target.value);
                            setSelectedId(null);
                        }} />
                </label>

                <label className="form-label">
                    Edzés törlése
                    <input className="form-check-input"
                        type="radio"
                        name="deletedType"
                        value="training"
                        checked={selectedType === "training"}
                        onChange={(event) => {
                            setSelectedType(event.target.value);
                            setSelectedId(null);
                        }} />
                </label>

                <label className="form-label">
                    Gyakoriság alapú cél törlése
                    <input className="form-check-input"
                        type="radio"
                        name="deletedType"
                        value="countGoal"
                        checked={selectedType === "countGoal"}
                        onChange={(event) => {
                            setSelectedType(event.target.value);
                            setSelectedId(null);
                        }}
                    />
                </label>

                <label className="form-label">
                    Határidő alapú cél törlése
                    <input className="form-check-input"
                        type="radio"
                        name="deletedType"
                        value="deadlineGoal"
                        checked={selectedType === "deadlineGoal"}
                        onChange={(event) => {
                            setSelectedType(event.target.value);
                            setSelectedId(null);
                        }}
                    />
                </label>

                <label className="form-label">
                    Kijelölt elem törlése
                    <select className="form-select"
                        value={selectedId ?? ""}
                        onChange={(event) => {
                            setSelectedId(event.target.value === "" ? null : Number(event.target.value));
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
                                    {training.date} - {training.title}
                                </option>
                            ))
                        }

                        {selectedType === "countGoal" &&
                            countGoals.map(goal => (
                                <option key={goal.id} value={goal.id}>
                                    {goal.title}
                                </option>
                            ))
                        }

                        {selectedType === "deadlineGoal" &&
                            deadlineGoals.map(goal => (
                                <option key={goal.id} value={goal.id}>
                                    {goal.title}
                                </option>
                            ))
                        }

                    </select>
                </label>

                <button className="btn"
                    disabled={selectedId === null}
                    onClick={handleDelete}>
                    Törlés
                </button>
            </div>
        </>
    )
}