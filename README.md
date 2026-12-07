# Pizarra 5 — Fútbol 5 Infantiles & Futsal

Aplicación web responsive (*mobile-first*) en español para entrenadores de **Fútbol 5 Infantiles Competitivo** y **Futsal**, con estética oscura inspirada en **Racing Club de Avellaneda** (celeste, blanco, azul noche y acentos dorados).

## Características principales

- **2 secciones dedicadas (51 ejercicios en total):**
  - **Fútbol 5 Infantiles Competitivo (30 ejercicios):** adaptado al reglamento de torneo de **5 jugadores (AR + 4)**, **gol válido solo adentro de la zona** y **tiros libres tocando la pelota y definiendo adentro de la zona**. Incluye **10 jugadas preparadas** (3 Laterales, 3 Córners, 3 Tiros Libres, 1 Saque de arquero), **5 juegos de movimiento por el piso** y **3 juegos de dominio 5 vs 5**.
  - **Futsal Completo (21 ejercicios):** táctica 40×20, control orientado con suela, rotaciones 4-0, basculación en rombo, arquero jugador y pelota parada.
- **Animaciones tácticas interactivas en SVG:** todos los ejercicios se animan paso a paso mostrando recorridos, pases por el piso, **ZONA DE GOL** reglamentaria e indicador visual de **perfilamiento corporal**, con controles de Play/Pausa, reinicio, salto por pasos y velocidad (`0.6x Lento`, `1x Normal`, `1.4x Partido`).
- **Buscador y filtros combinables:** búsqueda sin tildes, filtros por objetivo, subfiltros de pelota parada (`Laterales`, `Córners`, `Tiros libres`), categoría, jugadores disponibles y materiales.
- **Armar Entrenamiento + Generador automático de 60 minutos:** incluye el enfoque **Plan Torneo 5v5 (Zona + Pelota Parada)** y **Cronómetro Modo Cancha** a pantalla completa con alertas sonoras (Web Audio API) y pizarra animada en vivo.
- **Persistencia local (`localStorage`):** guardado de sesiones favoritas y formulario simple para crear/editar ejercicios propios.

## Uso rápido

No requiere dependencias ni paso de compilación:
- Abrí `index.html` directamente en cualquier navegador moderno, o
- Publicalo en **GitHub Pages** / Netlify / Vercel para abrirlo desde el celular en la cancha y tocar *"Agregar a pantalla de inicio"*.
