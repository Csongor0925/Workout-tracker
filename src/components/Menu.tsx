import './menu.css'

export type MenuProps = {
    onPageChange: (pageName: string) => void;
}


export function Menu({ onPageChange }: MenuProps) {

    return (
        <div className="menu row">
            <h1>Üdvözöllek a főoldalon. Kérlek válassz egy menüpontot</h1>
            <button className="btn btn-primary col-6" onClick={() => onPageChange("sport")}>
                Új Sportág hozzáadása
            </button>
            <button className="btn btn-primary col-6" onClick={() => onPageChange("workout")}>
                Új workout sablon hozzáadása
            </button>
            <button className="btn btn-secondary col-6" onClick={() => onPageChange("goals")}>
                Új cél hozzáadása 
            </button>
            <button className="btn btn-secondary col-6" onClick={() => onPageChange("training")}>
                Új edzés hozzáadása
            </button>
            <button className="btn btn-primary col-6" onClick={() => onPageChange("statistics")}>
                Statisztikák megnyitása
            </button>
            <button className="btn btn-primary col-6" onClick={() => onPageChange("history")}>
                Edzéstörténet megnyitása
            </button>
             <button className="btn btn-secondary col-6" onClick={() => onPageChange("goalsList")}>
                Célok megtekintése
            </button>
             <button className="btn btn-secondary col-6" onClick={() => onPageChange("deletes")}>
                Meglévő sportok, edzéssablonok, edzések és célok törlése
            </button>
        </div>
    )
}
