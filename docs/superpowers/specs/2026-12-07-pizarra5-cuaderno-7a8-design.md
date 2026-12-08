# Diseño — Pizarra 5: "Cuaderno de Vestuario Editorial" + Entrenamiento Real 7–8 Jugadores (F6 2-1-2)

**Fecha:** 2026-12-07  
**Estado:** Pendiente de aprobación del usuario  

## 1. Intención y Porqué
- **Problema actual (UI):** La interfaz actual todavía conserva el patrón típico de app oscura generada por IA (fondo navy oscuro uniforme, tarjetas redondeadas flotantes con gradientes suaves y pills genéricos).
- **Problema actual (Metodología):** Aunque el torneo del fin de semana es **Fútbol 6 (`2-1-2`) con `ZONA DE GOL`**, durante la semana el plantel entrena con **7 a 8 jugadores**. Tener entradas en calor con pelota, pases en bloque de 10 jugadores o ejercicios que exigen `6 vs 6` (12 chicos) no sirve para el día a día real en la cancha.
- **Objetivo:**
  1. Transformar la interfaz en una fusión editorial-táctil única (**A + B + C**: *Cuaderno Técnico del Profe* + *Pizarra de Vestuario* + *Transmisión de Estadio Editorial*), con identidad celeste y blanca de Racing Club y lectura superior bajo el sol en la cancha.
  2. Reestructurar el catálogo de **Fútbol 6 Infantiles** con progresión validada en metodologías internacionales (**FIFA 11+ Kids**, **Ajax / La Masia**, **Coerver / Potrero AFA**, **DFB Funino**) adaptada específicamente a **7–8 jugadores en entrenamiento**, sin perder la transferencia táctica al torneo `6 vs 6 (2-1-2)` ni las reglas de `ZONA DE GOL`.

## 2. Objetivos, No-Objetivos y Anti-Objetivos
- **Objetivos:**
  - Interfaz con identidad visual artesanal (nada de "dark SaaS genérico"), tipografía deportiva condensada + monospace técnico, papel técnico crema con micro-grilla, pizarra mate de vestuario para el escenario táctico/cronómetro y dorsales editoriales (`01`, `02`...).
  - **Entrada en calor 100% SIN PELOTA** (base FIFA 11+ Kids: movilidad, frecuencias, equilibrio, reacción, frenadas/espejo — `pelotas: []`).
  - **Pase y control** y **Conducción** diseñados para **1, 2 o 3 jugadores** en estaciones simultáneas (4 parejas o 2 tríos + 1 pareja = cero filas muertas con 7–8 chicos).
  - **Definición** para **1, 2 o 3 jugadores + AR** (`1+AR`, `2+AR`, `1v1+AR`, `2v1+AR`, `3v1+AR`, `3v2+AR`), siempre terminando adentro de la `ZONA DE GOL`.
  - **Juego por el piso, Transiciones/Táctica y Juegos lúdicos** en formatos reales de **7–8 jugadores** (`3v3 + AR`, `3v3 + 1 comodín M`, `3+AR vs 3+AR`, `Funino 3v3` con 4 arcos, `4v3 + AR`) que transfieren los movimientos del `2-1-2`.
  - **Jugadas preparadas (pelota parada)** practicables con **7–8 jugadores** (`DF1, DF2, M, DL1, DL2` vs `R1, R2 + AR` = 8 jugadores exactos) para ensayar los 5 roles de ataque del `2-1-2` en la semana.
  - Generador **Clase Real 7–8 Jugadores (60 min)** con progresión real: `10' Sin pelota` → `15' Técnica (1–3 jug.)` → `15' Definición (1–3+AR) / Movimientos` → `20' Cancha y Partido (7–8 jug.)`.
- **No-Objetivos:** No cambiar el stack (sigue siendo web estática sin dependencias externas pesadas, con soporte `file://` vía `ejercicios-fallback.js`). No eliminar la Sección 2 de **Futsal Completo (14 ejercicios)**.
- **Anti-Objetivos:** Volver a tarjetas oscuras con sombras difusas genéricas; incluir pelotas en la entrada en calor; exigir 12 jugadores en ejercicios semanales; romper animaciones SVG o `<dialog>` nativos.

## 3. Enfoque Elegido (Fusión A + B + C)
Se descartaron estilos puros por separado (solo claro pierde el impacto táctico de vestuario; solo oscuro dificulta lectura al sol; solo revista puede enfriar la sensación de cancha). Se eligió la **combinación de los 3**:
1. **Base Cuaderno Técnico (A):** Fondo papel crema técnico (`#F3EFE6`) con micro-grilla sutil, franja vertical lateral/superior celeste y blanca tipo lomo de carpeta Racing, tinta azul marino oscuro (`#0B1628`), máxima legibilidad al sol.
2. **Pizarra de Vestuario (B):** Cabecera, marcos de canchas interactivas, modal de pizarra animada y cronómetro en superficie grafito-pizarra mate (`#13202B`) con trazos celeste/blanco y sombras duras desplazadas (`3px–4px solid #0B1628`).
3. **Editorial / Estadio (C):** Tipografía condensada de tablero (*Barlow Condensed* + *DM Sans* + *JetBrains Mono* con fallbacks de sistema), numeración gigante de dorsal (`01`, `02`, `03`...) en cada ficha, esquinas arquitectónicas firmes (`2px–4px`), líneas divisorias editoriales y grilla con tarjeta destacada de portada.

## 4. Reestructuración del Catálogo F6 Infantiles (`51` ejercicios -> `51–54` ejercicios calibrados a 7–8 jugadores)
| Sección | Metodología internacional | Formato semanal (7–8 jug.) | Pelota |
| :--- | :--- | :--- | :--- |
| **Entrada en calor (`6`)** | **FIFA 11+ Kids** (movilidad, frecuencias, equilibrio unilateral, frenadas, reacción, espejo/mancha) | `Individual / Parejas (7–8 jug.)` | **Sin pelota** (`pelotas: []`) |
| **Pase y control (`6`)** | **Ajax / La Masia** (pared individual, parejas entre conos, triángulos de 3er hombre, 2v1 reducido) | `1 jug.`, `2 jug.`, `3 jug.` (estaciones) | Sí |
| **Conducción (`6`)** | **Coerver / Potrero AFA** (ball mastery individual, recortes/suela, 1v1 en pasillo, 1v1 espejo, 2v1) | `1 jug.`, `1 vs 1`, `2 vs 1` | Sí |
| **Definición (`6`)** | **DFB / FIFA Youth** (remate tras recorte, pared en borde de zona, centro raso al 2do palo, 1v1+AR, 2v1+AR, 3v1+AR) | `1 + AR`, `2 + AR`, `2v1 + AR`, `3v1 + AR` | Sí (remate en `ZONA DE GOL`) |
| **Juego por el piso (`8`)** | **Transferencia 2-1-2 en espacio reducido** (salir de sombra, doble punta, 3er hombre, subir defensor, cambio de banda) | `3v3 + AR (7)`, `3v3 + Comodín M (7)`, `3+AR vs 3+AR (8)`, `4v3 + AR (8)` | Sí (con `ZONA DE GOL`) |
| **Transiciones/Táctica (`5`)** | **DFB Funino + Presión/Repliegue** (4 arcos, transición 4 seg, presión alta, repliegue, partido condicionado) | `3v3 (4 arcos)`, `3v3 + Comodín`, `3+AR vs 3+AR` | Sí |
| **Juegos lúdicos (`4`)** | **Partido real + Juegos competitivos** (partido 7–8 jug. con Zona de Gol, 4 arcos, derribar conos, torneo de duelos) | `3+AR vs 3+AR (8)`, `4 vs 4 (8)`, `1v1 / 2v2` | Sí |
| **Jugadas preparadas (`14`)** | **Pelota parada 2-1-2 ensayable en la semana** (`4 Laterales`, `4 Córners`, `4 Tiros libres` en zona, `2 Saques arquero`) | `5 atac. (2-1-2) vs 2 def. + AR (8 jug.)` | Sí (reglas exactas del torneo) |

*Total proyectado:* **55 ejercicios de F6 Infantiles** + **14 de Futsal** = **69 ejercicios**, todos con animación de 4 pasos (sin pelota en Entrada en calor; con pelota y `ZONA DE GOL` en el resto).

## 5. Impacto Técnico y Decisiones del Constructor
- `css/styles.css` + `index.html`: Importar fuentes editoriales (*Barlow Condensed*, *DM Sans*, *JetBrains Mono*) con fallbacks locales instantáneos; rehacer el sistema de tokens CSS y componentes (tarjetas con dorsal `01..55`, borde de 2px + sombra dura desplazada, cabecera pizarra con bastones Racing, papel crema con micro-grilla, botones arquitectónicos).
- `js/catalog.js`: Renderizar el número de dorsal editorial (`01`, `02`...) y etiqueta visible de **Sin pelota** / **1–3 jug.** / **7–8 jug.** según cada ejercicio.
- `js/pitch-svg.js` + `js/pitch-animator.js`: Verificar y asegurar soporte impecable para `pelotas: []` (0 pelotas en Entrada en calor sin pelota) + renderizado limpio de escaleras/conos y movimientos sin balón.
- `js/builder.js`: Actualizar bloques y generador automático de **60 min** a progresión real de **7–8 jugadores** (`10' Sin pelota` → `15' Técnica 1–3 jug.` → `15' Definición 1–3+AR / Juego por el piso` → `20' Cancha y Partido 7–8 jug.`), con default de `8 jugadores` en el selector.
- `data/ejercicios.json` + `data/ejercicios-fallback.js`: Reconstruir las secciones F6 según la tabla anterior y validar automáticamente con script PowerShell (0 errores) antes de verificar en navegador (`390×844` y `1280×800`).
