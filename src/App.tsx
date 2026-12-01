import { useState } from 'react';
import { useEffect } from 'react';
import { Menu } from "./components/Menu";
import { SportForm } from './components/SportForm';
import { WorkoutForm } from './components/WorkoutForm';
import { TrainingForm } from './components/TrainingForm';

export type Sport = {
    id: number;
    name: string;
}

export type Workout = {
    id: number;
    name: string;
    sportId: number;
}

export type Training = {
    id: number;
    date: string;
    duration: number;
    workoutId: number;
    description?: string;
}

export function App() {
    const [sports, setSports] = useState<Sport[]>(() => {
        const savedSports = localStorage.getItem("sports");
        return savedSports ? JSON.parse(savedSports) : [];
    });

    const [workouts, setWorkouts] = useState<Workout[]>(() => {
        const savedWorkouts = localStorage.getItem("workouts");
        return savedWorkouts ? JSON.parse(savedWorkouts) : [];
    });

    const [trainings, setTrainings] = useState<Training[]>(() => {
        const savedTrainings = localStorage.getItem("trainings");
        return savedTrainings ? JSON.parse(savedTrainings) : [];
    });
    //const [goals, setGoals] = useState<Goal[]>([]);
    const [page, setPage] = useState("home");

    useEffect(() => {
        localStorage.setItem("sports", JSON.stringify(sports));
    }, [sports]);

    useEffect(() => {
        localStorage.setItem("workouts", JSON.stringify(workouts));
    }, [workouts]);

    useEffect(() => {
        localStorage.setItem("trainings", JSON.stringify(trainings));
    }, [trainings]);

    function addSport(name: string) {
        const newSport: Sport = {
            id: sports.length + 1,
            name: name
        }

        if (sports.some(sport => sport.name.toLowerCase() === newSport.name.toLowerCase())) {
            alert("Ez a sportág már létezik!");
            return;
        }

        setSports([...sports, newSport]);
    }

    function addWorkout(sportId: number, name: string) {
        const newWorkout: Workout = {
            id: workouts.length + 1,
            name: name,
            sportId: sportId
        }
        
        if (workouts.some(workout => workout.name.toLowerCase() === newWorkout.name.toLowerCase() && workout.sportId === sportId)) {
            alert("Ez az edzés már létezik a kiválasztott sportágban!");
            return;
        }

        setWorkouts([...workouts, newWorkout]);
    }

    function addTraining(date: string, duration: number, workoutId: number, description?: string) {
        const newTraining: Training = {
            id: trainings.length + 1,
            date: date,
            duration: duration,
            workoutId: workoutId,
            description: description
        }

        if (trainings.some(training => training.date === newTraining.date && training.workoutId === workoutId)) {
            alert("Már létezik egy edzés a megadott időpontban és a megadott sablonnal!");
            return;
        }

        setTrainings([...trainings, newTraining]);
    }

    return (
        <>
            {page === "home" && (
                <Menu onPageChange={setPage} />
            )}

            {page !== "home" && (
                <button onClick={() => setPage("home")}>
                    Vissza a főoldalra
                </button>
            )}

            {page === "sport" && (
                <SportForm
                    onAddSport={addSport} />
            )}

            {page === "workout" && (
                <WorkoutForm
                    sports={sports}
                    onAddWorkout={addWorkout} />
            )}

            {page === "training" && (
                <TrainingForm
                    sports={sports}
                    workouts={workouts}
                    onAddTraining={addTraining} />
            )}
        </>
    )
}

