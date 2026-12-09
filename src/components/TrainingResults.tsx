import type { Sport } from "../App";
import type { Workout } from "../App";
import type { Training } from "../App";
import type { CountGoal } from "../App";
import type { DeadlineGoal } from "../App";
import './trainingHistory.css'

export type TrainingResultsProps = {
    trainings: Training[];
    workouts: Workout[];
    sports: Sport[];
    countGoals: CountGoal[];
    deadlineGoals: DeadlineGoal[];
};

export function TrainingResults({ trainings, workouts, sports, countGoals, deadlineGoals }: TrainingResultsProps) {

    return (
        <div className="trainingResults">
            <h3>Találatok száma: ({trainings.length})</h3>
            {trainings.length === 0 && (
                <p>Nincs a feltételeknek megfelelő edzés.</p>
            )}

            {trainings.map((training, index) => {
                const workout = workouts.find(workout => workout.id === training.workoutId);
                const sport = sports.find(sport => sport.id === workout?.sportId);
                const goal = training.goalType === "count"
                    ? countGoals.find(countGoal => countGoal.id === training.goalId)
                    : deadlineGoals.find(deadlineGoal => deadlineGoal.id === training.goalId);

                if (workout === undefined || sport === undefined || goal === undefined) {
                    return;
                }

                return (
                    <div key={training.id} className="card trainingCard">
                        <h4> {index + 1}. találat</h4>
                        <p>Cím: {training.title}</p>
                        <p>Sportág: {sport.name}</p>
                        <p>Edzéssablon: {workout.name}</p>
                        <p>Dátum: {training.date.replace("T", " ")}</p>
                        <p>Időtartam: {training.duration} perc</p>
                        <p>Leírás: {training.description || "Nincs leírás"}</p>
                        <p>Az edzéshez tartozó cél típusa: {training.goalType === "deadline" ? "határidő alapú" : "gyakoriság alapú"}</p>
                        <p>Az edzéshez tartozó cél neve: {goal.title}</p>
                    </div>
                );
            })}
        </div>
    );
}