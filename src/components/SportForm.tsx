import { useState } from "react";
import type { Sport } from "../App"
import './sportForm.css'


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
        <div className="sportForm">
            <h1>Új sportág hozzáadása a rendszerhez</h1>

            <div className="sportInput">
                <label className="form-label mb-0">
                    A hozzáadandó sport neve:
                    <input className="form-control"
                        type="text"
                        title="Az új sportágnak egyedinek kell lennie"
                        placeholder="Sportág neve"
                        value={name}
                        onChange={(event) => setName(event.currentTarget.value)}
                    />
                </label>

                <button className="btn"
                    disabled={name.trim().length === 0}
                    onClick={handleAddSport}>
                    Sportág hozzáadása
                </button>

                <label className="seconLabel form-label mb-0">
                    Eddig hozzáadott sportágak listája
                    <select className="form-select">
                        <option value="">A rendszerben lévő sportágak</option>

                        {sport.map(sport => (
                            <option key={sport.id} value={sport.id}>
                                {sport.name}
                            </option>
                        ))}
                    </select>
                </label>
            </div>
        </div>
    )
}