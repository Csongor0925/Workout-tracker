import type { Sport } from "../App";
import type { Workout } from "../App";
import type { CountGoal } from "../App";
import type { DeadlineGoal } from "../App";
import type { Training } from "../App";
import './statistics.css'


/**
 * A Statistics komponens számára átadandó adatokat definiálja.
 * Az alkalmazásban tárolt sportágak, edzéssablonok, edzések
 * és a kétféle cél listáját tartalmazza.
 */
export type StatisticsProps = {
    sports: Sport[];
    workouts: Workout[];
    trainings: Training[];
    countGoals: CountGoal[];
    deadlineGoals: DeadlineGoal[];
}

/**
 * Megjeleníti az alkalmazásban tárolt adatokból számított statisztikákat.
 * Összesíti a sportágak, edzéssablonok, edzések és célok számát,
 * valamint a már elmúlt edzések számát és az összes edzéssel töltött időt percben.
 *
 * @param sports - A rendszerben tárolt sportágak listája.
 * @param workouts - A rendszerben tárolt edzéssablonok listája.
 * @param trainings - A rendszerben rögzített edzések listája.
 * @param countGoals - A gyakoriság alapú célok listája.
 * @param deadlineGoals - A határidő alapú célok listája.
 */
export function Statistics({ sports, workouts, trainings, countGoals, deadlineGoals }: StatisticsProps) {

     // Az aktuális időpont alapján meghatározza a már elmúlt edzések számát.
    const present = new Date();
    const completedTranings = trainings.filter(training => new Date(training.date) < present).length;

    // Összesíti a folyamatban lévő és a befejezett célokat mindkét céltípusból.
    const goalsInProgress = (countGoals.filter(countGoal => countGoal.status === "inProgress").length) + (deadlineGoals.filter(deadlineGoal => deadlineGoal.status === "inProgress").length);
    const goalsCompleted = (countGoals.filter(countGoal => countGoal.status === "finished").length) + (deadlineGoals.filter(deadlineGoal => deadlineGoal.status === "finished").length);

     // Kiszámítja a már elmúlt edzések időtartamának összegét percben.
    const totalTrainingMinutes = trainings.filter(training => new Date(training.date) < present).reduce((sum, training) => sum + training.duration, 0);

    return (
        <div className="statistics">
            <h1>Statisztikák és információk a rendszerben lévő dolgokról</h1>

            <div className="card statisticsCard">
                <h3>{sports.length}</h3>
                <p>A rendszerben lévő sportok száma</p>
            </div>

            <div className="card statisticsCard">
                <h3>{workouts.length}</h3>
                <p>A rendszerben lévő edzéssablonok száma</p>
            </div>

            <div className="card statisticsCard">
                <h3>{trainings.length}</h3>
                <p>A rendszerben lévő edzések száma</p>
            </div>

            <div className="card statisticsCard">
                <h3>{completedTranings}</h3>
                <p>Teljesített edzések száma</p>
            </div>

            <div className="card statisticsCard">
                <h3>{countGoals.length}</h3>
                <p>Gyakoriság alapú célok száma</p>
            </div>

            <div className="card statisticsCard">
                <h3>{deadlineGoals.length}</h3>
                <p>Határidő alapú célok száma</p>
            </div>

            <div className="card statisticsCard">
                <h3>{goalsInProgress}</h3>
                <p>Folyamatban lévő célok száma</p>
            </div>

            <div className="card statisticsCard">
                <h3>{goalsCompleted}</h3>
                <p>Befejezett célok száma</p>
            </div>

            <div className="card statisticsCard">
                <h3>{totalTrainingMinutes} perc</h3>
                <p>Összes edzéssel töltött idő</p>
            </div>
        </div>
    )
}