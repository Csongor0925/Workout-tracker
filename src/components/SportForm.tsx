import { useState } from "react";


export type SportFormProps = {
    onAddSport: (name: string) => void;
}

export function SportForm({ onAddSport }: SportFormProps) {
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
            <input
                type="text"
                placeholder="Sportág neve"
                value={name}
                onChange={(event) => setName(event.currentTarget.value)}>
            </input>
            <button onClick={handleAddSport}>
                Sportág hozzáadása
            </button>
        </div>
    )
}