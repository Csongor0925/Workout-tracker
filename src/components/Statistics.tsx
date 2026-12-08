import type { Sport } from "../App";
import type { Workout } from "../App";
import type { CountGoal } from "../App";
import type { DeadlineGoal } from "../App";
import type { Training } from "../App";

export type StatisticsProps = {
    sports: Sport[];
    workouts: Workout[];
    trainings: Training[];
    countGoals: CountGoal[];
    deadlineGoals: DeadlineGoal[];
}

export function Statistics({sports, workouts, trainings, countGoals, deadlineGoals}: StatisticsProps) {

    const present = new Date();
    const completedTranings = trainings.filter(training => new Date(training.date) < present).length;
    const goalsInProgress = (countGoals.filter(countGoal => countGoal.status === "inProgress").length) + (deadlineGoals.filter(deadlineGoal => deadlineGoal.status === "inProgress").length);
    const goalsCompleted = (countGoals.filter(countGoal => countGoal.status === "finished").length) + (deadlineGoals.filter(deadlineGoal => deadlineGoal.status === "finished").length);
    const totalTrainingMinutes = trainings.filter(training => new Date(training.date) < present).reduce((sum, training) => sum + training.duration, 0);

    return (
        <div className="statistics">
            <h1> Statisztikák és információk a rendszerben lévő dolgokról</h1>

            <p>A rendszerben lévő sportok száma: {sports.length}</p>
            <p>A rendszerben lévő edzéssablonok száma: {workouts.length}</p>
            <p>A rendszerben lévő edzések száma: {trainings.length}</p>
            <p>Ebből a teljestett edzések száma: {completedTranings}</p>
            <p>A rendszerben lévő gyakoriság alapú célok száma: {countGoals.length}</p>
            <p>A rendszerben lévő határidő alapú célok száma: {deadlineGoals.length}</p>
            <p>Folyamatban lévő összes edzések száma: {goalsInProgress}</p>
            <p>Már befejezett összes edzések száma: {goalsCompleted}</p>
            <p>Összes edzéssel töltött mennyiség: {totalTrainingMinutes} perc</p>
        </div>
    )
}