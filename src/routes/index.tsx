import { createRoute } from "@tanstack/react-router";

import { Route as rootRoute } from "./__root";

const focusAreas = [
  "Biblioteca digital",
  "Lector de libros",
  "Autenticacion",
  "Sistema de puntos",
  "Escritura creativa",
  "Progreso lector",
];

const priorities = [
  "Validar carga de libros, categorias y enlaces internos.",
  "Asegurar que el lector no inicie cronometro hasta completar la carga.",
  "Revisar registro, inicio de sesion, recuperacion y persistencia.",
  "Bloquear recompensas que no correspondan a acciones completadas.",
  "Verificar almacenamiento, borradores y publicacion de historias.",
];

function HomePage() {
  return (
    <main className="app-shell">
      <section className="hero">
        <div>
          <p className="eyebrow">Reading Place</p>
          <h1>Revision tecnica de estabilidad</h1>
          <p className="intro">
            El proyecto recupero una entrada valida para TanStack Start. Esta
            pantalla conserva el foco actual: estabilizar la plataforma antes
            de agregar nuevas funciones.
          </p>
        </div>
      </section>

      <section className="grid-section" aria-label="Areas revisadas">
        {focusAreas.map((area) => (
          <article className="focus-card" key={area}>
            <span>{area}</span>
          </article>
        ))}
      </section>

      <section className="panel" aria-label="Prioridades de correccion">
        <h2>Prioridades criticas</h2>
        <ol>
          {priorities.map((priority) => (
            <li key={priority}>{priority}</li>
          ))}
        </ol>
      </section>
    </main>
  );
}

export const Route = createRoute({
  getParentRoute: () => rootRoute,
  path: "/",
  component: HomePage,
});
