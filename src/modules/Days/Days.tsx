import "./Days.css"

interface ProgressInterface{
    Yesterday: number,
    Goal: number,
    Sequencie: number
}

export function Days({Yesterday,Goal,Sequencie}: ProgressInterface) {
    return (
            <div id="progress_scope">
                <div id="progress_group">
                    <div className="progress_side_info">
                        <div className="progress_side_group">
                            <h2>Ontem</h2>
                            <h1>{Yesterday}</h1>
                            <h2>Horas</h2>
                        </div>
                    </div>

                    <div id="progress_main_info">
                        <div className="progress_side_group">
                            <h2>Meta</h2>
                            <h1>{Goal}</h1>
                            <h2>Horas</h2>
                        </div>
                    </div>

                    <div className="progress_side_info">
                         <div className="progress_side_group">
                            <h2>Sequencia</h2>
                            <h1>{Sequencie}</h1>
                            <h2>Dias</h2>
                        </div>
                    </div>
                </div>
            </div>
    )
}