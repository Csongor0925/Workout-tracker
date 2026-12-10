import { useState } from 'react';
import { useEffect } from 'react';
import { Menu } from "./components/Menu";
import { SportForm } from './components/SportForm';
import { WorkoutForm } from './components/WorkoutForm';
import { TrainingForm } from './components/TrainingForm';
import { DeletePanel } from './components/DeletePanel';
import { TrainingHistory } from './components/TrainingHistory';
import { GoalsPanel } from './components/GoalsPanel';
import { GoalsList } from './components/GoalsList';
import { Statistics } from './components/Statistics';
import './app.css'


/**
 * A rendszerben tárolt sportág adatait írja le.
 * Az azonosító az edzéssablonokhoz való kapcsolódást is biztosítja.
 */
export type Sport = {
    id: number;
    name: string;
}


/**
 * Az edzéssablon adatait és a hozzá tartozó sportág azonosítóját definiálja.
 */
export type Workout = {
    id: number;
    name: string;
    sportId: number;
}


/**
 * A két céltípus közös adatait tartalmazza, beleértve az előrehaladást,
 * az állapotot és a létrehozás időpontját.
 */
export type Goal = {
    id: number;
    workoutId: number;
    title: string;
    remark?: string;
    progress: number;
    status: string;
    timeOfCreation: string;
}


/**
 * A gyakoriság alapú cél adatait definiálja a közös céltulajdonságokon túl.
 * A célhoz elérendő edzésszám és tervezett heti gyakoriság tartozik.
 */

export type CountGoal = Goal & {
    targetCount: number;
    weeklyCount: number;
}


/**
 * A határidős cél adatait definiálja a közös céltulajdonságokon túl.
 * A célhoz elérendő edzésszám és teljesítési határidő tartozik.
 */
export type DeadlineGoal = Goal & {
    targetCount: number;
    deadline: string;
}


/**
 * A rögzített edzés adatait, valamint az edzéssablonhoz és
 * a megfelelő típusú célhoz tartozó kapcsolatát definiálja.
 */
export type Training = {
    id: number;
    date: string;
    duration: number;
    workoutId: number;
    title: string;
    goalId: number;
    goalType: string;
    description?: string;
}


/**
 * Az alkalmazás fő komponense: kezeli a sportágak, edzéssablonok,
 * célok és edzések állapotát, azok helyi tárolását, valamint
 * az oldalak közötti navigációt és a gyermekkomponensek callback függvényeit.
 */

export function App() {

     // Az alkalmazás adatai induláskor a localStorage-ból töltődnek be, ha korábban elmentettük őket.
    const [sports, setSports] = useState<Sport[]>(() => {
        const savedSports = localStorage.getItem("sports");
        return savedSports ? JSON.parse(savedSports) : [];
    });

    const [workouts, setWorkouts] = useState<Workout[]>(() => {
        const savedWorkouts = localStorage.getItem("workouts");
        return savedWorkouts ? JSON.parse(savedWorkouts) : [];
    });

    const [countGoals, setCountGoals] = useState<CountGoal[]>(() => {
        const savedCountGoals = localStorage.getItem("countGoals");
        return savedCountGoals ? JSON.parse(savedCountGoals) : [];
    });

    const [deadlineGoals, setDeadlineGoals] = useState<DeadlineGoal[]>(() => {
        const savedDeadlineGoals = localStorage.getItem("deadlineGoals");
        return savedDeadlineGoals ? JSON.parse(savedDeadlineGoals) : [];
    });

     const [trainings, setTrainings] = useState<Training[]>(() => {
        const savedTrainings = localStorage.getItem("trainings");
        return savedTrainings ? JSON.parse(savedTrainings) : [];
    });

    const [page, setPage] = useState("home");

     // Az állapottömbök változásakor a hozzájuk tartozó adatok mentése a localStorage-ba.
    useEffect(() => {
        localStorage.setItem("sports", JSON.stringify(sports));
    }, [sports]);

    useEffect(() => {
        localStorage.setItem("workouts", JSON.stringify(workouts));
    }, [workouts]);

    useEffect(() => {
        localStorage.setItem("countGoals", JSON.stringify(countGoals));
    }, [countGoals]);

    useEffect(() => {
        localStorage.setItem("deadlineGoals", JSON.stringify(deadlineGoals));
    }, [deadlineGoals]);

    useEffect(() => {
        localStorage.setItem("trainings", JSON.stringify(trainings));
    }, [trainings]);


     /**
     * Új sportágat hoz létre egyedi azonosítóval, ha az adott név még nem szerepel.
     *
     * @param name - A hozzáadandó sportág neve.
     */
    function addSport(name: string) {
        const newSport: Sport = {
            id: Math.max(0, ...sports.map(sport => sport.id)) + 1,
            name: name
        }

        if (sports.some(sport => sport.name.toLowerCase() === newSport.name.toLowerCase())) {
            alert("Ez a sportág már létezik!");
            return;
        }

        setSports([...sports, newSport]); 
        alert("A sportág hozzáadása a rendszerhez sikeresen megtörtént!");
    }


    /**
     * Új edzéssablont hoz létre a megadott sportághoz, ha azon belül még nem létezik azonos nevű sablon.
     *
     * @param sportId - A sportág azonosítója.
     * @param name - Az edzéssablon neve.
     */
    function addWorkout(sportId: number, name: string) {
        const newWorkout: Workout = {
            id: Math.max(0, ...workouts.map(workout => workout.id)) + 1,
            sportId: sportId,
            name: name,
        }

        if (workouts.some(workout => workout.name.toLowerCase() === newWorkout.name.toLowerCase() && workout.sportId === sportId)) {
            alert("Ez az edzéssablon már létezik a kiválasztott sportágban!");
            return;
        }

        setWorkouts([...workouts, newWorkout]);
        alert("Az edzéssablon hozzáadása a rendszerhez sikeresen megtörtént!");
    }


     /**
     * Gyakoriság alapú célt hoz létre kezdő előrehaladással, ha a sablonhoz még nincs azonos című ilyen cél.
     *
     * @param workoutId - A célhoz tartozó edzéssablon azonosítója.
     * @param title - A cél címe.
     * @param targetCount - Az elérendő edzésszám.
     * @param weeklyCount - A tervezett heti edzésszám.
     * @param remark - A cél opcionális megjegyzése.
     */
    function addCountGoal(workoutId: number, title: string, targetCount: number, weeklyCount: number, remark?: string) {
        const newCountGoal: CountGoal = {
            id: Math.max(0, ...countGoals.map(countGoal => countGoal.id)) + 1,
            workoutId: workoutId,
            title: title,
            remark: remark,
            progress: 0,
            status: "inProgress",
            timeOfCreation: new Date().toISOString(),
            targetCount: targetCount,
            weeklyCount: weeklyCount,
        }

        if (countGoals.some(countGoal => countGoal.title.toLowerCase() === newCountGoal.title.toLowerCase() && countGoal.workoutId === newCountGoal.workoutId)) {
            alert("Ez a cél már létezik!");
            return;
        }

        setCountGoals([...countGoals, newCountGoal]);
        alert("Az új cél hozzáadása a rendszerhez sikeresen megtörtént");
    }


     /**
     * Határidős célt hoz létre kezdő előrehaladással, ha a sablonhoz még nincs azonos című ilyen cél.
     *
     * @param workoutId - A célhoz tartozó edzéssablon azonosítója.
     * @param title - A cél címe.
     * @param targetCount - Az elérendő edzésszám.
     * @param deadline - A cél teljesítési határideje.
     * @param remark - A cél opcionális megjegyzése.
     */
    function addDeadlineGoal(workoutId: number, title: string, targetCount: number, deadline: string, remark?: string) {
        const newDeadlineGoal: DeadlineGoal = {
            id: Math.max(0, ...deadlineGoals.map(deadlineGoal => deadlineGoal.id)) + 1,
            workoutId: workoutId,
            title: title,
            progress: 0,
            status: "inProgress",
            remark: remark,
            timeOfCreation: new Date().toISOString(),
            targetCount: targetCount,
            deadline: deadline
        }

         if (deadlineGoals.some(deadlineGoal => deadlineGoal.title.toLowerCase() === newDeadlineGoal.title.toLowerCase() && deadlineGoal.workoutId === newDeadlineGoal.workoutId)) {
            alert("Ez a cél már létezik!");
            return;
        }

        setDeadlineGoals([...deadlineGoals, newDeadlineGoal]);
        alert("Az új cél hozzáadása a rendszerhez sikeresen megtörtént");
    }


      /**
     * Új edzést rögzít az ismétlődő időpont és sablon ellenőrzése után.
     * Ellenőrzi a kapcsolódó cél teljesíthetőségét, majd növeli annak előrehaladását.
     *
     * @param date - Az edzés tervezett időpontja.
     * @param duration - Az edzés időtartama percben.
     * @param workoutId - A kapcsolódó edzéssablon azonosítója.
     * @param title - Az edzés címe.
     * @param goalId - A kapcsolódó cél azonosítója.
     * @param goalType - A kapcsolódó cél típusa.
     * @param description - Az edzés opcionális leírása.
     */
    function addTraining(date: string, duration: number, workoutId: number, title: string, goalId: number, goalType: string, description?: string) {
        const newTraining: Training = {
            id: Math.max(0, ...trainings.map(training => training.id)) + 1,
            date: date,
            duration: duration,
            workoutId: workoutId,
            title: title,
            goalId: goalId,
            goalType: goalType,
            description: description
        }

        if (trainings.some(training => training.date === newTraining.date && training.workoutId === workoutId)) {
            alert("Már létezik egy edzés a megadott időpontban és a megadott sablonnal!");
            return;
        }

        // A két céltípus külön állapottömbben szerepel; a megfelelő cél előrehaladását új objektummal frissítjük.
        if (goalType === "count") {
            const goal = countGoals.find(countGoal => countGoal.id === goalId);

            if (goal === undefined) {
                return;
            }

            if (goal.progress >= goal.targetCount || goal.status === "finished") {
                alert("Gratulálok, ez a cél már sikeresen teljesitve van");
                return;
            }

            setCountGoals(countGoals.map(countGoal => countGoal.id === goalId ?
                {
                    ...countGoal, progress: countGoal.progress + 1,
                    status: countGoal.progress + 1 >= countGoal.targetCount ? "finished" : "inProgress"
                }
                : countGoal
            ));
        }

        else if (goalType === "deadline") {
            const goal = deadlineGoals.find(deadlineGoal => deadlineGoal.id === goalId);

            if (goal === undefined) {
                return;
            }

            if (date.slice(0, 10) > goal.deadline) {
                alert("Az edzés időpontja nem lehet későbbi a cél határidejénél!");
                return;
            }

            if (goal.progress >= goal.targetCount || goal.status === "finished") {
                alert("Gratulálok, ez a cél már sikeresen teljesitve van");
                return;
            }

            setDeadlineGoals(deadlineGoals.map(deadlineGoal => deadlineGoal.id === goalId ?
                {
                    ...deadlineGoal, progress: deadlineGoal.progress + 1,
                    status: deadlineGoal.progress + 1 >= deadlineGoal.targetCount ? "finished" : "inProgress"
                }
                : deadlineGoal
            ));
        }

        setTrainings([...trainings, newTraining]);
        alert("Az edzés hozzáadása a rendszerhez sikeresen megtörtént!");
    }


      /**
     * Törli a sportágat, ha nem tartozik hozzá edzéssablon.
     *
     * @param sportId - A törlendő sportág azonosítója.
     */
    function deleteSports(sportId: number) {
        const hasWorkouts = workouts.some(workout => workout.sportId === sportId);

        if (hasWorkouts) {
            alert("Nem lehet törölni a sportágat, mert tartozik hozzá edzéssablon!");
            return;
        }

        setSports(sports.filter(sport => sport.id !== sportId));
        alert("A sportág sikeresen törölve lett!");
    }


     /**
     * Törli az edzéssablont, ha nem kapcsolódik hozzá edzés vagy cél.
     *
     * @param workoutId - A törlendő edzéssablon azonosítója.
     */
    function deleteWorkouts(workoutId: number) {
        const hasTrainigs = trainings.some(training => training.workoutId === workoutId);
        const hasCoutGoals = countGoals.some(countGoal => countGoal.workoutId === workoutId);
        const hasDeadlineGoal = deadlineGoals.some(deadlineGoal => deadlineGoal.workoutId === workoutId);

        if (hasTrainigs || hasCoutGoals || hasDeadlineGoal) {
            alert("Nem lehet törölni az edzéssablont, mert vagy edzés, vagy cél tartozik hozzá!");
            return;
        }

        setWorkouts(workouts.filter(workout => workout.id !== workoutId));
        alert("Az edzéssablon sikeresen törölve lett!");
    }


     /**
     * Törli a gyakoriság alapú célt, ha nem tartozik hozzá rögzített edzés.
     *
     * @param countGoalId - A törlendő cél azonosítója.
     */
    function deleteCountGoals(countGoalId: number) {
        const hasTraining = trainings.some(training =>
            training.goalId === countGoalId && training.goalType === "count");

        if (hasTraining) {
            alert("A célt nem lehet törölni, mert tartozik hozzá edzés");
            return
        }

        setCountGoals(countGoals.filter(countGoal => countGoal.id !== countGoalId));
        alert("A cél törlése sikeresen megtörtént")
    }


      /**
     * Törli a határidős célt, ha nem tartozik hozzá rögzített edzés.
     *
     * @param deadlineGoalId - A törlendő cél azonosítója.
     */
    function deleteDeadlineGoals(deadlineGoalId: number) {
        const hasTraining = trainings.some(training =>
            training.goalId === deadlineGoalId && training.goalType === "deadline");

        if (hasTraining) {
            alert("A célt nem lehet törölni, mert tartozik hozzá edzés");
            return
        }

        setDeadlineGoals(deadlineGoals.filter(deadlineGoal => deadlineGoal.id !== deadlineGoalId));
        alert("A cél törlése sikeresen megtörtént")
    }


     /**
     * Törli a kiválasztott edzést, és csökkenti a hozzá tartozó cél előrehaladását.
     * A módosított célt ismét folyamatban lévő állapotúra állítja.
     *
     * @param trainingId - A törlendő edzés azonosítója.
     */
    function deleteTrainings(trainingId: number) {
        const deletedTraining = trainings.find(training => training.id === trainingId);

        if (deletedTraining === undefined) {
            return;
        }

        if (deletedTraining.goalType === "count") {
            setCountGoals(countGoals.map(countGoal => countGoal.id === deletedTraining.goalId ?
                {
                    ...countGoal, progress: countGoal.progress - 1,
                    status: "inProgress"

                }
                : countGoal
            ))
        }

        if (deletedTraining.goalType === "deadline") {
            setDeadlineGoals(deadlineGoals.map(deadlineGoal => deadlineGoal.id === deletedTraining.goalId ?
                {
                    ...deadlineGoal, progress: deadlineGoal.progress - 1,
                    status: "inProgress"
                }
                : deadlineGoal
            ))
        }

        setTrainings(trainings.filter(training => training.id !== trainingId));
        alert("Az edzés sikeresen törölve lett!");
    }


    // A kiválasztott oldalhoz tartozó komponens jelenik meg, a szükséges adatok és callback függvények átadásával.
    return (
        <>
            {page === "home" && (
                <Menu onPageChange={setPage} />
            )}

            {page !== "home" && (
                <button className="app btn btn-secondary back-button" onClick={() => setPage("home")}>
                    Vissza a főoldalra
                </button>
            )}

            {page === "sport" && (
                <div>
                    <SportForm
                        sport={sports}
                        onAddSport={addSport} />

                    <button className="sportButton btn btn-secondary"
                        onClick={() => setPage("workout")}>
                        Ugrás az edzéssablonokhoz
                    </button>

                    <button className="btn btn-secondary"
                        onClick={() => setPage("training")}>
                        Ugrás az edzésekhez
                    </button>
                </div>
            )}

            {page === "workout" && (
                <div>
                    <WorkoutForm
                        sports={sports}
                        workouts={workouts}
                        onAddWorkout={addWorkout} />

                    <button className="workoutButton btn btn-secondary"
                        onClick={() => setPage("sport")}>
                        Vissza a sportágakhoz
                    </button>

                    <button className="workoutButton btn btn-secondary"
                        onClick={() => setPage("training")}>
                        Ugrás az edzésekhez
                    </button>
                </div>
            )}

            {page === "goals" && (
                <div>
                    <GoalsPanel
                        sports={sports}
                        workouts={workouts}
                        countGoals={countGoals}
                        deadlineGoals={deadlineGoals}
                        onAddCountGoal={addCountGoal}
                        onAddDeadlineGoal={addDeadlineGoal}
                    />

                    <button className='btn btn-secondary'
                        onClick={() => setPage("goalsList")}>
                        Célok megtekintése
                    </button>
                </div>
            )}

            {page === "training" && (
                <div>
                    <TrainingForm
                        sports={sports}
                        workouts={workouts}
                        countGoals={countGoals}
                        deadlineGoals={deadlineGoals}
                        onAddTraining={addTraining} />

                    <button className="trainingButton btn btn-secondary"
                        onClick={() => setPage("sport")}>
                        Vissza a sportágakhoz
                    </button>

                    <button className="btn btn-secondary"
                        onClick={() => setPage("workout")}>
                        Vissza az edzéssablonokhoz
                    </button>
                </div>
            )}

            {page === "statistics" && (
                <Statistics 
                    sports={sports}
                    workouts={workouts}
                    trainings={trainings}
                    countGoals={countGoals}
                    deadlineGoals={deadlineGoals}
                />
            )}

             {page === "history" && (
                <TrainingHistory
                    trainings={trainings}
                    workouts={workouts}
                    sports={sports}
                    countGoals={countGoals}
                    deadlineGoals={deadlineGoals}
                />
            )}

            {page === "goalsList" && (
                <GoalsList
                    sports={sports}
                    workouts={workouts}
                    countGoals={countGoals}
                    deadlineGoals={deadlineGoals}
                />
            )}

            {page === "deletes" && (
                <DeletePanel
                    sports={sports}
                    workouts={workouts}
                    trainings={trainings}
                    countGoals={countGoals}
                    deadlineGoals={deadlineGoals}
                    onDeleteSport={deleteSports}
                    onDeleteWorkout={deleteWorkouts}
                    onDeleteTraining={deleteTrainings}
                    onDeleteCountGoal={deleteCountGoals}
                    onDeleteDeadlineGoal={deleteDeadlineGoals}
                />
            )}

        </>
    )
}