import { useState } from 'react';
import { Menu } from "./components/Menu";
import { SportForm } from './components/SportForm';

export type Sport = {
    id: number;
    name: string;
}

export type Workout = {
    id: number;
    name: string;
    sportId: number;
}

export function App() {
    const [sports, setSports] = useState<Sport[]>([]);
    const [workouts, setWorkouts] = useState<Workout[]>([]);
    //const [trainings, setTrainings] = useState<Training[]>([]);
    //const [goals, setGoals] = useState<Goal[]>([]);
    const [page, setPage] = useState("home");

    function addSport(name: string) {
        const newSport: Sport = {
            id: sports.length + 1,
            name: name.trim()
        }
        if (newSport.name.length === 0) {
            alert("A sportág neve nem lehet üres!");
            return;
        }

        if (sports.some(sport => sport.name.toLowerCase() === newSport.name.toLowerCase())) {
            alert("Ez a sportág már létezik!");
            return;
        }

        setSports([...sports, newSport]);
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
        </>
    )
}

