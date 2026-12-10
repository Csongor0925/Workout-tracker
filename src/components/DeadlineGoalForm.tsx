import { useState } from "react";
import type { Sport } from "../App";
import type { Workout } from "../App";
import { SportAndWorkoutSelector } from "./SportAndWorkoutSelector";
import './goalsPanel.css'


/**
 * A DeadlineGoalForm komponens számára átadandó tulajdonságokat definiálja.
 * Tartalmazza a választható sportágakat és edzéssablonokat,
 * valamint a határidő alapú cél hozzáadását kezelő callback függvényt.
 */
export type DeadlineGoalFormProps = {
    sports: Sport[];
    workouts: Workout[];
    onAddDeadlineGoal: (workoutId: number, title: string, targetCount: number, deadline: string, remark?: string) => void;
}


/**
 * Megjeleníti a határidő alapú cél létrehozására szolgáló űrlapot.
 * Kezeli a cél adatainak megadását, a sportág és az edzéssablon
 * kiválasztását, valamint az adatok továbbítását a callback függvénynek.
 *
 * @param sports - A rendszerben tárolt sportágak listája.
 * @param workouts - A rendszerben tárolt edzéssablonok listája.
 * @param onAddDeadlineGoal - Az új határidős cél hozzáadását kezelő callback függvény.
 */
export function DeadlineGoalForm({ sports, workouts, onAddDeadlineGoal }: DeadlineGoalFormProps) {
    const [selectedWorkoutId, setSelectedWorkoutId] = useState<number | null>(null);
    const [selectedSportId, setSelectedSportId] = useState<number | null>(null);
    const [title, setTitle] = useState("");
    const [targetCount, setTargetCount] = useState("");
    const [deadline, setDeadline] = useState("");
    const [remark, setRemark] = useState("");


    /**
     * Meghatározza az aktuális helyi dátumot YYYY-MM-DD formátumban.
     *
     * @returns Az aktuális helyi dátum szöveges formában.
     */
    function getCurrentDate() {
        const now = new Date();
        const localDate = new Date(now.getTime() - now.getTimezoneOffset() * 60000);
        return localDate.toISOString().slice(0, 10);
    }


    /**
     * Ellenőrzi a sportág, az edzéssablon és a határidő érvényességét,
     * majd továbbítja a megtisztított és átalakított adatokat
     * a cél hozzáadását kezelő callback függvénynek.
     * Ezt követően alaphelyzetbe állítja az űrlap mezőit.
     */
    function handleAddDeadlineGoal() {
        const cleanTitle = title.trim();
        const cleanTargetCount = targetCount.trim();
        const cleanDeadline = deadline.trim();
        const cleanRemark = remark.trim();

        if (selectedSportId === null || selectedWorkoutId === null || deadline < getCurrentDate()) {
            return;
        }

        onAddDeadlineGoal(selectedWorkoutId, cleanTitle, Number(cleanTargetCount), cleanDeadline, cleanRemark);
        setTitle("");
        setTargetCount("");
        setDeadline("");
        setRemark("");
        setSelectedSportId(null);
        setSelectedWorkoutId(null);
    }


    return (
        <div className="deadlineGoalForm">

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
                A cél elérésének a határideje (a napja)
                <input className="form-control"
                    type="date"
                    value={deadline}
                    onChange={(event) => setDeadline(event.target.value)}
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
                disabled={title.trim().length === 0 || targetCount.trim().length === 0 || deadline.trim().length === 0 || !Number.isInteger(Number(targetCount)) || Number(targetCount) <= 0 || selectedSportId === null || selectedWorkoutId === null || deadline < getCurrentDate()}
                onClick={handleAddDeadlineGoal}>
                Az új cél hozzáadása a célokhoz
            </button>

        </div>
    )
}
