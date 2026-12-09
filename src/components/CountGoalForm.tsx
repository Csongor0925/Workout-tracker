import { useState } from "react";
import type { Sport } from "../App";
import type { Workout } from "../App";
import { SportAndWorkoutSelector } from "./SportAndWorkoutSelector";
import './goalsPanel.css'

export type CountGoalFormProps = {
    sports: Sport[];
    workouts: Workout[];
    onAddCountGoal: (workoutId: number, title: string, targetCount: number, weeklyCount: number, remark?: string,) => void;
}

export function CountGoalForm({ sports, workouts, onAddCountGoal }: CountGoalFormProps) {
    const [selectedWorkoutId, setSelectedWorkoutId] = useState<number | null>(null);
    const [selectedSportId, setSelectedSportId] = useState<number | null>(null);
    const [title, setTitle] = useState("");
    const [targetCount, setTargetCount] = useState("");
    const [weeklyCount, setWeeklyCount] = useState("");
    const [remark, setRemark] = useState("");


    function handleAddCountGoal() {
        const cleanTitle = title.trim();
        const cleanTargetCount = targetCount.trim();
        const cleanWeeklyCount = weeklyCount.trim();
        const cleanRemark = remark.trim();

        if (selectedSportId === null || selectedWorkoutId === null) {
            return;
        }

        onAddCountGoal(selectedWorkoutId, cleanTitle, Number(cleanTargetCount), Number(cleanWeeklyCount), cleanRemark);
        setTitle("");
        setTargetCount("");
        setWeeklyCount("");
        setRemark("");
        setSelectedSportId(null);
        setSelectedWorkoutId(null);
    }


    return (
        <div className="countGoalForm">

            <label className="form-label">
                A cél neve
                <input className="form-control"
                    type="text"
                    placeholder="A cél neve..."
                    value={title}
                    onChange={(event) => setTitle(event.target.value)}
                />
            </label>

            <label className="form-label">
                Elérendő edzésmennyiség száma 
                <input className="form-control"
                    type="number"
                    min="1"
                    step="1"
                    placeholder="Összes edzés száma..."
                    value={targetCount}
                    onChange={(event) => setTargetCount(event.target.value)}
                />
            </label>

            <label className="form-label">
                Tervezett heti edzések száma (a rendszer feltételezi, hogy 1 edzés időtartama 60 perc)
                <input className="form-control"
                    type="number"
                    min="1"
                    step="1"
                    placeholder="Heti edzések száma..."
                    value={weeklyCount}
                    onChange={(event) => setWeeklyCount(event.target.value)}
                />
            </label>

            <SportAndWorkoutSelector
                sports={sports}
                workouts={workouts}
                selectedSportId={selectedSportId}
                selectedWorkoutId={selectedWorkoutId}
                onSportChange={setSelectedSportId}
                onWorkoutChange={setSelectedWorkoutId}
            />

            <label className="form-label">
                A cél leírása (opcionális)
                <textarea className="form-control"
                    placeholder="Az edzés leírása..."
                    value={remark}
                    onChange={(event) => setRemark(event.target.value)}
                />
            </label>

            <button className="btn"
                disabled={title.trim().length === 0 || targetCount.trim().length === 0 || weeklyCount.trim().length === 0 || !Number.isInteger(Number(targetCount)) || Number(targetCount) <=0 || !Number.isInteger(Number(weeklyCount)) || Number(weeklyCount) <= 0 || selectedSportId === null || selectedWorkoutId === null}
                onClick={handleAddCountGoal}>
                Az új cél hozzáadása a célokhoz
            </button>

            
        </div>

    )

}