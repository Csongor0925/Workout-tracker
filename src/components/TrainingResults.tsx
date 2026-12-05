import type { Sport } from "../App";
import type { Workout } from "../App";
import type { Training } from "../App";

export type TrainingResultsProps = {
    trainings: Training[];
    workouts: Workout[];
    sports: Sport[];
};

export function TrainingResults({ trainings, workouts, sports }: TrainingResultsProps) {

    return (
        <div className="trainingResults">
            <h3>Találatok száma: ({trainings.length})</h3>
            {trainings.length === 0 && (
                <p>Nincs a feltételeknek megfelelő edzés.</p>
            )}

            {trainings.map((training, index) => {
                const workout = workouts.find(
                    workout => workout.id === training.workoutId
                );

                const sport = sports.find(
                    sport => sport.id === workout?.sportId
                );

                if ( workout === undefined || sport === undefined) {
                    return;
                }

                return (
                    <div key={training.id}>
                        <h4> {index + 1}. találat</h4>
                        <p>Cím: {training.title}</p>
                        <p>Sportág: {sport.name}</p>
                        <p>Edzéssablon: {workout.name}</p>
                        <p>Dátum: {training.date.replace("T", " ")}</p>
                        <p>Időtartam: {training.duration} perc</p>
                        <p>Leírás: {training.description || "Nincs leírás"}</p>
                    </div>
                );
            })}
        </div>
    );
}