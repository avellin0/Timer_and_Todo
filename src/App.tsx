""// App.tsx
import { useState } from "react";
import Clock from "./Clock";
import { AcumuladoBox } from "./Sequence";
import "./App.css";

function App() {
  const [acumulado, setAcumulado] = useState(0); // segundos
  const [tempoInicial, setTempoInicial] = useState(0);
  const [running, setRunning] = useState(false);
  const [time, setTime] = useState(0);

  return (
    <div id="personal_dashboard">
      <div id="personal_dashboard_sidebar_scope">
        <div id="personal_dashboard_sidebar_scope_container">
          <div id="personal_dashboard_sidebar_scope_container_items">
            <div className="personal_dashboard_sidebar_scope_container_items_item">Sessões de Estudo</div>
            <div className="personal_dashboard_sidebar_scope_container_items_item">Temporizador</div>
            <div className="personal_dashboard_sidebar_scope_container_items_item">Alarme</div>
            <div className="personal_dashboard_sidebar_scope_container_items_item">Cronômetro</div>
            <div className="personal_dashboard_sidebar_scope_container_items_item">Relógio mundial</div>
          </div>
        </div>
      </div>

      <div id="personal_dashboard_main_scope">
        <div id='personal_dashboard_main_scope_time'>
          <div id='personal_dashboard_main_scope_time_container'>
            <Clock
              time={time}
              setTime={setTime}
              tempoInicial={tempoInicial}
              setTempoInicial={setTempoInicial}
              acumulado={acumulado}
              setAcumulado={setAcumulado}
              running={running}
              setRunning={setRunning}
            />
          </div>

          <div id='personal_dashboard_main_scope_todo'>
            <div id='personal_dashboard_main_scope_todo_item' />
          </div>
        </div>

        <div id='personal_dashboard_main_scope_days'>
          <div id='personal_dashboard_main_scope_days_container'>
            <div id='personal_dashboard_main_scope_days_title'>Days</div>
            <div id='personal_dashboard_main_scope_days_value'>
              <div id='personal_dashboard_main_scope_days_value_text'>0</div>
            </div>
          </div>

          <div id='personal_dashboard_main_scope_sequence'>
            <AcumuladoBox totalEstudado={running ? acumulado + (tempoInicial - time) : acumulado} />
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;
