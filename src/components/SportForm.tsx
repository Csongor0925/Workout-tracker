import { useState } from "react";
import type { Sport } from "../App"


export type SportFormProps = {
    sport: Sport[];
    onAddSport: (name: string) => void;
}

export function SportForm({ sport, onAddSport }: SportFormProps) {
    const [name, setName] = useState("");

    function handleAddSport() {
        const cleanName = name.trim();
        if (cleanName.length === 0) {
            return;
        }

        onAddSport(cleanName);
        setName("");
    }

    return (
        <div className="sportForms">

            <label>
                A hozzáadandó sport neve
                <input
                    type="text"
                    placeholder="Sportág neve"
                    value={name}
                    onChange={(event) => setName(event.currentTarget.value)}
                />
            </label>

            <button
                disabled={name.trim().length === 0}
                onClick={handleAddSport}>
                Sportág hozzáadása
            </button>

            <label>
                Eddig hozzáadott sportágak listája
                <select>
                    <option value="">A rendszerben lévő sportágak</option>

                    {sport.map(sport => (
                        <option key={sport.id} value={sport.id}>
                            {sport.name}
                        </option>
                    ))}
                </select>
            </label>
        </div>
    )
}