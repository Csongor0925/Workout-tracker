import { useState } from "react";
import type { Sport } from "../App";
import type { Workout } from "../App";
import type { CountGoal } from "../App";
import type { DeadlineGoal } from "../App";
import { SportAndWorkoutSelector } from "./SportAndWorkoutSelector";
import './trainingForm.css'


/**
 * A TrainingForm komponens számára átadandó tulajdonságokat definiálja.
 * Tartalmazza a sportágak, edzéssablonok és célok listáit,
 * valamint az új edzés hozzáadását kezelő callback függvényt.
 */
export type TrainingFormProps = {
    sports: Sport[];
    workouts: Workout[];
    countGoals: CountGoal[];
    deadlineGoals: DeadlineGoal[];
    onAddTraining: (date: string, duration: number, workoutId: number, title: string, goalId: number, goalType: string, description?: string) => void;
}


/**
 * Megjeleníti az új edzés rögzítésére szolgáló űrlapot.
 * Kezeli az edzés adatainak megadását, a sportág, az edzéssablon
 * és a hozzá tartozó cél kiválasztását.
 * Az adatokat a hozzáadást kezelő callback függvénynek továbbítja.
 *
 * @param sports - A rendszerben tárolt sportágak listája.
 * @param workouts - A rendszerben tárolt edzéssablonok listája.
 * @param countGoals - A gyakoriság alapú célok listája.
 * @param deadlineGoals - A határidő alapú célok listája.
 * @param onAddTraining - Az új edzés hozzáadását kezelő callback függvény.
 */
export function TrainingForm({ sports, workouts, countGoals, deadlineGoals, onAddTraining }: TrainingFormProps) {
    const [date, setDate] = useState("");
    const [duration, setDuration] = useState("");
    const [description, setDescription] = useState("");
    const [title, setTitle] = useState("");
    const [selectedSportId, setSelectedSportId] = useState<number | null>(null);
    const [selectedWorkoutId, setSelectedWorkoutId] = useState<number | null>(null);
    const [selectedGoalType, setSelectedGoalType] = useState("");
    const [selectedGoalId, setSelectedGoalId] = useState<number | null>(null);


    /**
     * Meghatározza az aktuális helyi dátumot és időpontot
     * a datetime-local mező által használt formátumban.
     *
     * @returns Az aktuális helyi dátum és időpont YYYY-MM-DDTHH:mm formátumban.
     */
    function getCurrentDateTime() {
        const now = new Date();
        const localDate = new Date(now.getTime() - now.getTimezoneOffset() * 60000);
        return localDate.toISOString().slice(0, 16);
    }

    // Csak a kiválasztott edzéssablonhoz és céltípushoz tartozó célok meghatározása
    let filteredGoals: (CountGoal | DeadlineGoal)[] = [];

    if (selectedGoalType === "count") {
        filteredGoals = countGoals.filter(countGoal =>
            countGoal.workoutId === selectedWorkoutId
        );
    }

    else if (selectedGoalType === "deadline") {
        filteredGoals = deadlineGoals.filter(deadlineGoal =>
            deadlineGoal.workoutId === selectedWorkoutId
        );
    }


     /**
     * Ellenőrzi a szükséges kiválasztásokat és az edzés időpontját.
     * Érvényes adatok esetén meghívja az edzés hozzáadását kezelő
     * callback függvényt, majd alaphelyzetbe állítja az űrlap mezőit.
     */
    function handleAddTraining() {
        const cleanDate = date.trim();
        const cleanTitle = title.trim();
        const cleanDescription = description.trim();

        if (selectedWorkoutId === null || selectedGoalId === null || date < getCurrentDateTime()) {
            return;
        }

        onAddTraining(cleanDate, Number(duration), selectedWorkoutId, cleanTitle, selectedGoalId, selectedGoalType, cleanDescription);
        setDate("");
        setDuration("");
        setTitle("");
        setDescription("");
        setSelectedSportId(null);
        setSelectedWorkoutId(null);
        setSelectedGoalType("");
        setSelectedGoalId(null);
    }

    return (
        <div className="trainingForm">
            <h1>Új edzés hozzáadása a rendszerhez</h1>

            <div className="trainingInputFirst">
                <label className="form-label">
                    Az edzés ideje
                    <input className="form-control"
                        type="datetime-local"
                        value={date}
                        min={getCurrentDateTime()}
                        onChange={(event) => setDate(event.target.value)}
                    />
                </label>

                <label className="form-label">
                    Az edzés hossza percben
                    <input className="form-control"
                        type="number"
                        min="1"
                        step="1"
                        placeholder="Időtartam (perc)"
                        value={duration}
                        onChange={(event) => setDuration(event.target.value)}
                    />
                </label>
            </div>

            <SportAndWorkoutSelector
                sports={sports}
                workouts={workouts}
                selectedSportId={selectedSportId}
                selectedWorkoutId={selectedWorkoutId}
                onSportChange={setSelectedSportId}
                onWorkoutChange={(workoutId) => {
                    setSelectedWorkoutId(workoutId)
                    setSelectedGoalType("");
                    setSelectedGoalId(null);
                }}
            />

            <div className="trainingInputSecond">
                <label className="form-label">
                    Edzés neve
                    <input className="form-control"
                        type="text"
                        placeholder="Edzés címe..."
                        value={title}
                        onChange={(event) => setTitle(event.target.value)}
                    />
                </label>

                <label className="form-label">
                    Az edzéshez tartozó cél típusa
                    <select className="form-select"
                        value={selectedGoalType}
                        onChange={(event) => {
                            setSelectedGoalType(event.target.value);
                            setSelectedGoalId(null);
                        }}>
                        <option value="">Válassz egy elemet</option>
                        <option value="count">Gyakoriság alapú cél</option>
                        <option value="deadline">Határidő alapú cél</option>
                    </select>
                </label>

                <label className="form-label">
                    Az edzéshez tartozó konkrét cél
                    <select className="form-select"
                        value={selectedGoalId ?? ""}
                        onChange={(event) => setSelectedGoalId(
                            event.target.value === "" ? null : Number(event.target.value)
                        )}
                    >
                        <option value="">Válassz egy célt</option>

                        {filteredGoals.map((goal) => (
                            <option key={goal.id} value={goal.id}>
                                {goal.title}
                            </option>
                        ))}
                    </select>
                </label>
            </div>

            <div className="trainingInputThird">
                <label className="form-label">
                    Edzés leírása (opcionális)
                    <textarea className="form-control"
                        placeholder="Edzés leírása..."
                        value={description}
                        onChange={(event) => setDescription(event.target.value)}
                    />
                </label>

                <button className="btn"
                    disabled={date.trim().length === 0 || title.trim().length === 0 || duration.trim().length === 0 || !Number.isInteger(Number(duration)) || Number(duration) <= 0 || selectedSportId === null || selectedWorkoutId === null || selectedGoalType === "" || selectedGoalId === null || date < getCurrentDateTime()}
                    onClick={handleAddTraining}>
                    Edzés hozzáadása
                </button>
            </div>
        </div>
    )
}