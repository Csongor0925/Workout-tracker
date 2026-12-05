import { useState } from "react";
import type { Workout } from "../App";
import type { Sport } from "../App";
import type { CountGoal } from "../App";
import type { DeadlineGoal } from "../App";

export type GoalsListProps = {
    sports: Sport[];
    workouts: Workout[];
    countGoals: CountGoal[];
    deadlineGoals: DeadlineGoal[];
}

export function GoalsList({ sports, workouts, countGoals, deadlineGoals}: GoalsListProps) {
    const [selectedCategory, setSelectedCategory] = useState("");
    const [selectedSportId, setSelectedSportId] = useState<number | null>(null);
    const [selectedWorkoutId, setSelectedWorkoutId] = useState<number | null>(null);
    
    
    return (
        <div className="goalsList">

            
        </div>
    )
}
