// Selector de curso compartido por las vistas de asistencia y notas.
export default function SelectorCurso({ cursos, valor, onCambiar }) {
  return (
    <label className="block">
      <span className="text-xs font-bold uppercase tracking-wider text-gray-400">Curso</span>
      <select
        value={valor}
        onChange={(e) => onCambiar(Number(e.target.value))}
        className="mt-1 block rounded-full border border-gray-200 bg-white px-4 py-2.5 text-sm font-bold text-unievents-dark outline-none focus:border-unievents-teal focus:ring-4 focus:ring-teal-100"
      >
        {cursos.map((c) => <option key={c.id} value={c.id}>{c.titulo}</option>)}
      </select>
    </label>
  );
}
