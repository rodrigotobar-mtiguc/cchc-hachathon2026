import { SCENARIOS } from './engine/seedData';

export default function App() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-[#F5F8FC] text-[#0E162B] px-4 py-10">
      <div className="max-w-2xl w-full bg-white border border-slate-200 rounded-lg p-8 shadow-sm">
        <div className="flex items-center gap-4">
          <img
            src="/assets/aistudio/smartlogo_bf7bb817.jpeg"
            alt="SMART"
            className="w-14 h-14 rounded"
          />
          <div>
            <h1 className="text-xl font-bold">SMART · Coordinación Agéntica</h1>
            <p className="text-sm text-slate-500">
              Proyecto en construcción. Modelo de dominio y escenarios de prueba cargados.
            </p>
          </div>
        </div>

        <h2 className="mt-6 text-xs font-semibold uppercase tracking-wide text-slate-500">
          Escenarios de coordinación
        </h2>
        <ul className="mt-2 space-y-2">
          {SCENARIOS.map((sc) => (
            <li key={sc.id} className="border border-slate-200 rounded p-3">
              <div className="text-xs font-mono text-[#1B5EF2]">{sc.code}</div>
              <div className="text-sm font-semibold">{sc.title}</div>
              <p className="text-xs text-slate-600 mt-1">{sc.description}</p>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
