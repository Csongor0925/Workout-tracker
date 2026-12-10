import { useMemo } from "react";
import type { Sport } from "../App";
import type { Workout } from "../App";
import type { CountGoal } from "../App";
import type { DeadlineGoal } from "../App";
import './goalResult.css'


/**
 * A GoalResult komponens számára átadandó tulajdonságokat definiálja.
 * Tartalmazza a megjelenítendő gyakoriság alapú és határidős célokat,
 * valamint a hozzájuk tartozó sportágak és edzéssablonok listáját.
 */
export type GoalResultsProps = {
    goals: (CountGoal | DeadlineGoal)[];
    sports: Sport[];
    workouts: Workout[];
}


/**
 * Megjeleníti a célok keresési és szűrési eredményeit.
 * Kiszámítja az egyes célok százalékos előrehaladását,
 * a hátralévő edzések számát, valamint a céltípustól függően
 * a szükséges hetek vagy a heti edzések számát.
 *
 * @param sports - A rendszerben tárolt sportágak listája.
 * @param workouts - A rendszerben tárolt edzéssablonok listája.
 * @param goals - A megjelenítendő gyakoriság alapú és határidős célok listája.
 */
export function GoalResult({ sports, workouts, goals }: GoalResultsProps) {

     // A célok százalékos előrehaladásának kiszámítása és az eredmény megőrzése a goals tömb változásáig.
    const percentages = useMemo(() => {
        return goals.map(goal => goal.targetCount > 0 ? Math.round((goal.progress / goal.targetCount) * 100) : 0);
    }, [goals]);

    return (
        <div className="goalResults">
            <h3>Találatok száma: ({goals.length})</h3>
            {goals.length === 0 && (
                <p>Nincs a feltételeknek megfelelő cél.</p>
            )}

            {goals.map((goal, index) => {
                const workout = workouts.find(workout => workout.id === goal.workoutId);
                const sport = sports.find(sport => sport.id === workout?.sportId);

                if (workout === undefined || sport === undefined) {
                    return;
                }

                // A céltípustól függő előrehaladási és időbecslési adatok kiszámítása.
                const isCountGoal = "weeklyCount" in goal;
                const goalKey = (isCountGoal ? "count-" : "deadline-") + goal.id;
                const remainingTrainings = Math.max(0, goal.targetCount - goal.progress);
                const weeksNeeded = isCountGoal ? Math.ceil(remainingTrainings / goal.weeklyCount) : 0;
                const weeksLeft = "deadline" in goal ? Math.max(0, (new Date(goal.deadline).getTime() - Date.now()) / (7 * 24 * 60 * 60 * 1000)) : 0;
                const weeklyNeeded = weeksLeft > 0 ? Math.ceil(remainingTrainings / weeksLeft) : 0;

                return (
                    <div key={goalKey} className=" card goalCard">
                        <h4>{index + 1}. találat</h4>
                        <p>Cím: {goal.title}</p>
                        <p>Sportág: {sport.name}</p>
                        <p>Edzéssablon: {workout.name}</p>
                        <p>Cél típusa: {isCountGoal ? "Gyakoriságalapú" : "Határidő alapú"}</p>
                        <p>Státusz: {goal.status === "finished" ? "Teljesített" : "Folyamatban"}</p>
                        <p>Előrehaladás: {goal.progress} / {goal.targetCount}</p>
                        <p>Rögzített edzések aránya a célhoz: {percentages[index]}%</p>
                        <p>Létrehozás dátuma: {goal.timeOfCreation.slice(0, 10)}</p>
                        <p>Megjegyzés: {goal.remark || "Nincs megjegyzés"}</p>

                        {isCountGoal && (
                            <div>
                                <p>Tervezett heti edzésszám: {goal.weeklyCount}</p>
                                <p className="targetField">Hátralévő hetek száma: {remainingTrainings === 0 ? "Cél teljesítve" : weeksNeeded}</p>
                            </div>
                        )}

                        {"deadline" in goal && (
                            <div>
                                <p>Határidő: {goal.deadline}</p>
                                <p className="targetField">Szükséges heti edzésszám: {remainingTrainings === 0 ? "Cél teljesítve" : weeksLeft <= 0 ? "A határidő lejárt" : weeklyNeeded}</p>
                            </div>
                        )}
                    </div>
                );
            })}
        </div>
    )
}