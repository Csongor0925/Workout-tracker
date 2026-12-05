import { useState } from "react";
import type { Sport } from "../App";
import type { Workout } from "../App";
import type { CountGoal } from "../App";
import type { DeadlineGoal } from "../App";
import { SportAndWorkoutSelector } from "./SportAndWorkoutSelector";

export type TrainingFormProps = {
    sports: Sport[];
    workouts: Workout[];
    countGoals: CountGoal[];
    deadlineGoals: DeadlineGoal[];
    onAddTraining: (date: string, duration: number, workoutId: number, title: string, goalId: number, goalType: string, description?: string) => void;
}

export function TrainingForm({ sports, workouts, countGoals, deadlineGoals, onAddTraining }: TrainingFormProps) {
    const [date, setDate] = useState("");
    const [duration, setDuration] = useState("");
    const [description, setDescription] = useState("");
    const [title, setTitle] = useState("");
    const [selectedSportId, setSelectedSportId] = useState<number | null>(null);
    const [selectedWorkoutId, setSelectedWorkoutId] = useState<number | null>(null);
    const [selectedGoalType, setSelectedGoalType] = useState("");
    const [selectedGoalId, setSelectedGoalId] = useState<number | null>(null);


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

    function getCurrentDateTime() {
        const now = new Date();
        const localDate = new Date(now.getTime() - now.getTimezoneOffset() * 60000);
        return localDate.toISOString().slice(0, 16);
    }

    function handleAddTraining() {
        const cleanDate = date.trim();
        const cleanTitle = title.trim();
        const cleanDescription = description.trim();

        if (selectedWorkoutId === null || selectedGoalId === null || date < getCurrentDateTime()) {
            alert("Múltbeli időpontot nem lehet megadni az edzés kezdetének!");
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
        <div className="trainingForms">

            <label>
                Az edzés ideje
                <input
                    type="datetime-local"
                    value={date}
                    min={getCurrentDateTime()}
                    onChange={(event) => setDate(event.target.value)}
                />
            </label>

            <label>
                Az edzés hossza percben
                <input
                    type="number"
                    min="1"
                    step="1"
                    placeholder="Időtartam (perc)"
                    value={duration}
                    onChange={(event) => setDuration(event.target.value)}
                />
            </label>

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

            <label>
                Edzés neve
                <input
                    type="text"
                    placeholder="Edzés címe..."
                    value={title}
                    onChange={(event) => setTitle(event.target.value)}
                />
            </label>

            <label>
                Az edzéshez tartozó cél típusa
                <select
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

            <label>
                Az edzéshez tartozó konkrét cél (ha üres, akkor ehhez a típushoz nem tartozik konkrét cél a megadott sportág és edzéssablon komninációval)
                <select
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

            <label>
                Edzés leírása (opcionális)
                <textarea
                    placeholder="Edzés leírása..."
                    value={description}
                    onChange={(event) => setDescription(event.target.value)}
                />
            </label>

            <button
                disabled={date.trim().length === 0 || title.trim().length === 0 || duration.trim().length === 0 || !Number.isInteger(Number(duration)) || Number(duration) <= 0 || selectedSportId === null || selectedWorkoutId === null || selectedGoalType === "" || selectedGoalId === null || date < getCurrentDateTime()}
                onClick={handleAddTraining}>
                Edzés hozzáadása
            </button>
        </div>
    )
}