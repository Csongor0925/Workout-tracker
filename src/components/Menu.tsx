import './menu.css'

export type MenuProps = {
    onPageChange: (pageName: string) => void;
}


export function Menu({ onPageChange }: MenuProps) {

    function handlePageChange(pageName: string) {
        onPageChange(pageName);
    }

    return (
        <div className="menu row">
            <h1>Üdvözöllek a főoldalon. Kérlek válassz egy menüpontot</h1>
            <button className="btn btn-primary col-6" onClick={() => handlePageChange("sport")}>
                Új Sportág hozzáadása
            </button>
            <button className="btn btn-primary col-6" onClick={() => handlePageChange("workout")}>
                Új workout sablon hozzáadása
            </button>
            <button className="btn btn-secondary col-6" onClick={() => handlePageChange("goals")}>
                Új cél hozzáadása 
            </button>
            <button className="btn btn-secondary col-6" onClick={() => handlePageChange("training")}>
                Új edzés hozzáadása
            </button>
            <button className="btn btn-primary col-6" onClick={() => handlePageChange("statistics")}>
                Statisztikák megnyitása
            </button>
            <button className="btn btn-primary col-6" onClick={() => handlePageChange("history")}>
                Edzéstörténet megnyitása
            </button>
             <button className="btn btn-secondary col-6" onClick={() => handlePageChange("goalsList")}>
                Célok megtekintése
            </button>
             <button className="btn btn-secondary col-6" onClick={() => handlePageChange("deletes")}>
                Meglévő sportok, edzéssablonok, edzések és célok törlése
            </button>
        </div>
    )
}
