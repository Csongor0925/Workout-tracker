export type MenuProps = {
    onPageChange: (pageName: string) => void;
}


export function Menu({ onPageChange }: MenuProps) {

    return (
        <div className="menu">
            <h1>Üdvözöllek a főoldalon. Kérlek válassz egy menüpontot</h1>
            <button onClick={() => onPageChange("sport")}>
                Új Sportág hozzáadása
            </button>
            <button onClick={() => onPageChange("workout")}>
                Új workout sablon hozzáadása
            </button>
            <button onClick={() => onPageChange("training")}>
                Új edzés hozzáadása
            </button>
            <button onClick={() => onPageChange("statistics")}>
                Statisztikák megnyitása
            </button>
            <button onClick={() => onPageChange("history")}>
                Edzéstörténet megnyitása
            </button>
            <button onClick={() => onPageChange("goals")}>
                Cél hozzáadása a rendszerhez
            </button>
             <button onClick={() => onPageChange("goalsList")}>
                Célok megtekintése
            </button>
             <button onClick={() => onPageChange("deletes")}>
                Meglévő sportok, edzéssablonok, edzések és célok törlése
            </button>
        </div>
    )
}
