import { useState } from "react";
import type { Sport } from "../App";
import type { Workout } from "../App";
import { CountGoalForm } from "./CountGoalForm";
import { DeadlineGoalForm } from "./DeadlineGoalForm";

export type GoalsPanelProps = {
    sports: Sport[];
    workouts: Workout[];
    onAddCountGoal: (workoutId: number, title: string, targetCount: number, weeklyCount: number, remark?: string,) => void;
    onAddDeadlineGoal: (workoutId: number, title: string, targetCount: number, deadline: string, remark?: string) => void;
}

export function GoalsPanel({ sports, workouts, onAddCountGoal, onAddDeadlineGoal }: GoalsPanelProps) {
    const [selectedGoalType, setSelectedGoalType] = useState("count");

    return (
        <div className="goalsPanel">
            <h2>Célok létrehozása</h2>
            <p>Válaszd ki, hogy pontosan milyen célt szeretnél létrehozni:</p>
            <label>
                <input
                    type="radio"
                    name="goalType"
                    value="count"
                    checked={selectedGoalType === "count"}
                    onChange={(event) => setSelectedGoalType(event.target.value)} />
                Darabszám cél. A megadott heti edzésszám alapján kiszámítja, hogy pontosan mikorra várható a kijelölt cél elérése.
            </label>

            <label>
                <input
                    type="radio"
                    name="goalType"
                    value="deadline"
                    checked={selectedGoalType === "deadline"}
                    onChange={(event) => setSelectedGoalType(event.target.value)} />
                Határidős cél. A megadott határidő alapján kiszámítja, hogy pontosan heti hány edzésre van szükség a kijelölt cél eléréséhez.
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
        </div>
    )
}