---
inclusion: always
---

# Estándar de diseño del repositorio

Todo trabajo de interfaz (UI/UX) en este repositorio **debe** seguir la skill
`frontend-designer-senior`, ubicada en
`.kiro/skills/frontend-designer-senior/SKILL.md`.

Reglas obligatorias:

1. **Antes de construir cualquier pantalla o componente**, lee y aplica esa
   skill. No escribas JSX de páginas sin haber definido primero la dirección
   visual y los tokens del sistema de diseño.
2. Construye en este orden: dirección visual → sistema de diseño (tokens) →
   componentes → páginas.
3. Respeta los tokens: ningún valor mágico suelto (colores, espaciados,
   tipografía, radios, sombras, z-index, duraciones).
4. Cumple el checklist de revisión final de la skill antes de considerar
   terminada cualquier pantalla.
5. Evita explícitamente los anti-patrones de la skill (aspecto de plantilla
   genérica, emojis como iconos, degradados morados, lorem ipsum, carruseles
   automáticos, todo centrado, todas las tarjetas iguales).

Esta guía aplica a cualquier agente o colaborador que toque archivos de UI,
estilos, componentes o páginas en este proyecto.
