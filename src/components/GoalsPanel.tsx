import { useState } from "react";
import type { Sport } from "../App";
import type { Workout } from "../App";
import type { CountGoal } from "../App";
import type { DeadlineGoal } from "../App";
import { CountGoalForm } from "./CountGoalForm";
import { DeadlineGoalForm } from "./DeadlineGoalForm";
import './goalsPanel.css'


/**
 * A GoalsPanel komponens számára átadandó tulajdonságokat definiálja.
 * Tartalmazza a sportágak, edzéssablonok és célok listáit,
 * valamint a kétféle cél hozzáadását kezelő callback függvényeket.
 */
export type GoalsPanelProps = {
    sports: Sport[];
    workouts: Workout[];
    countGoals: CountGoal[];
    deadlineGoals: DeadlineGoal[];
    onAddCountGoal: (workoutId: number, title: string, targetCount: number, weeklyCount: number, remark?: string,) => void;
    onAddDeadlineGoal: (workoutId: number, title: string, targetCount: number, deadline: string, remark?: string) => void;
}

/**
 * Megjeleníti az új célok létrehozására szolgáló felületet.
 * Lehetővé teszi a gyakoriság alapú és a határidő alapú célok közötti
 * választást, valamint a megfelelő cél létrehozására szolgáló
 * űrlap megjelenítését.
 * Emellett felsorolja a rendszerben már szereplő célokat.
 *
 * @param sports - A rendszerben tárolt sportágak listája.
 * @param workouts - A rendszerben tárolt edzéssablonok listája.
 * @param countGoals - A gyakoriság alapú célok listája.
 * @param deadlineGoals - A határidős célok listája.
 * @param onAddCountGoal - A gyakoriság alapú célok hozzáadását kezelő callback függvény.
 * @param onAddDeadlineGoal - A határidő alapú célok hozzáadását kezelő callback függvény.
 */
export function GoalsPanel({ sports, workouts, countGoals, deadlineGoals, onAddCountGoal, onAddDeadlineGoal }: GoalsPanelProps) {
    const [selectedGoalType, setSelectedGoalType] = useState("count");

    return (
        <div className="goalsPanel">
            <h1>Új cél hozzáadása a rendszerhez</h1>
            <h3>Válaszd ki, hogy pontosan milyen célt szeretnél létrehozni:</h3>
            
            <label className="form-label">
                Darabszám cél. A megadott heti edzésszám alapján kiszámítja, hogy pontosan hány hét van hátra a meghatározott cél eléréséig
                <input className="form-check-input"
                    type="radio"
                    name="goalType"
                    value="count"
                    checked={selectedGoalType === "count"}
                    onChange={(event) => setSelectedGoalType(event.target.value)}
                />
            </label>

            <label className="form-label">
                Határidős cél. A megadott határidő alapján kiszámítja, hogy pontosan heti hány edzésre van szükség a kijelölt cél eléréséhez
                <input className="form-check-input"
                    type="radio"
                    name="goalType"
                    value="deadline"
                    checked={selectedGoalType === "deadline"}
                    onChange={(event) => setSelectedGoalType(event.target.value)}
                />
            </label>

            {selectedGoalType === "count" && (
                <CountGoalForm
                    sports={sports}
                    workouts={workouts}
                    onAddCountGoal={onAddCountGoal}
                />
            )}

            {selectedGoalType === "deadline" && (
                <DeadlineGoalForm
                    sports={sports}
                    workouts={workouts}
                    onAddDeadlineGoal={onAddDeadlineGoal}
                />
            )}

            <label className="form-label">
                Eddig hozzáadott darabszám célok listája
                <select className="form-select">
                    <option>A rendszerben lévő darabszám célok</option>

                    {countGoals.map(countGoal => (
                        <option key={countGoal.id} value={countGoal.id}>
                            {countGoal.title}
                        </option>
                    ))}
                    </select>
            </label>

            <label className="form-label">
                Eddig hozzáadott határidős célok listája
                <select className="form-select">
                    <option>A rendszerben lévő határidős célok</option>

                    {deadlineGoals.map(deadlineGoal => (
                        <option key={deadlineGoal.id} value={deadlineGoal.id}>
                            {deadlineGoal.title}
                        </option>
                    ))}
                    </select>
            </label>
        </div>
    )
}