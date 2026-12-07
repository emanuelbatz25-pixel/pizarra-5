// Respaldo automático sincronizado con data/ejercicios.json para apertura directa vía file://
window.PIZARRA5_DEFAULT_DRILLS = [
  {
    "id": "f5i-ec-rondo-competitivo",
    "seccion": "f5-infantiles",
    "titulo": "Rondo 3 vs 1 competitivo con cambio de zona",
    "modalidades": ["Fútbol 5"],
    "categorias": ["Infantiles"],
    "objetivo": "Entrada en calor",
    "duracionMin": 10,
    "jugadoresMin": 5,
    "jugadoresMax": 12,
    "materiales": ["Pelotas", "Conos", "Pecheras"],
    "descripcion": "Dos cuadrados pegados de 6x6 m. Tres chicos atacan contra 1 defensor buscando completar 5 pases seguidos. Al llegar a 5 pases, deben trasladar rápido la pelota al cuadrado vecino mientras entra otro defensor fresco. Gana el trío que más cambios de zona logra en 2 minutos.",
    "claves": [
      "Perfilarse antes de recibir para jugar rápido a 2 toques",
      "Pedir la pelota en voz alta y mostrar líneas de pase abiertas",
      "Actitud intensa al recuperar: festejar el robo y cambiar rápido"
    ],
    "varianteFacil": "Agrandar cada cuadrado a 8x8 m y pedir 4 pases antes de cambiar.",
    "varianteDificil": "Sumar un segundo recuperador (3 vs 2) o exigir máximo 2 toques obligatorios.",
    "diagrama": {
      "tipoCancha": "completa",
      "zonas": [
        { "x": 16, "y": 22, "w": 32, "h": 56 },
        { "x": 52, "y": 22, "w": 32, "h": 56 }
      ],
      "conos": [
        { "x": 16, "y": 22 }, { "x": 48, "y": 22 }, { "x": 84, "y": 22 },
        { "x": 16, "y": 78 }, { "x": 48, "y": 78 }, { "x": 84, "y": 78 }
      ],
      "jugadores": [
        { "x": 22, "y": 28, "equipo": "A", "etiqueta": "1" },
        { "x": 42, "y": 28, "equipo": "A", "etiqueta": "2" },
        { "x": 32, "y": 72, "equipo": "A", "etiqueta": "3" },
        { "x": 32, "y": 48, "equipo": "B", "etiqueta": "D" },
        { "x": 68, "y": 50, "equipo": "B", "etiqueta": "D2" }
      ],
      "pelotas": [{ "x": 26, "y": 31 }],
      "flechas": [
        { "x1": 27, "y1": 31, "x2": 39, "y2": 30, "tipo": "pase" },
        { "x1": 42, "y1": 31, "x2": 60, "y2": 36, "tipo": "pase" },
        { "x1": 35, "y1": 72, "x2": 64, "y2": 70, "tipo": "movimiento" }
      ]
    }
  },
  {
    "id": "f5i-ec-reaccion-posta",
    "seccion": "f5-infantiles",
    "titulo": "Activación competitiva por colores y velocidad",
    "modalidades": ["Fútbol 5"],
    "categorias": ["Infantiles"],
    "objetivo": "Entrada en calor",
    "duracionMin": 10,
    "jugadoresMin": 4,
    "jugadoresMax": 14,
    "materiales": ["Pelotas", "Conos", "Aros"],
    "descripcion": "Cada jugador conduce su pelota en la zona central. En las esquinas hay 4 bases con conos de distintos colores. El entrenador grita un color y un gesto (ej. '¡Celeste, pisada y giro!'): los chicos deben llegar conduciendo, frenar la pelota con la suela dentro de la base y volver. Los primeros 2 suman punto.",
    "claves": [
      "Conducir con la cabeza levantada para no chocarse",
      "Frenada seca con la suela sin que la pelota se escape del aro",
      "Reacción explosiva en los primeros 3 pasos"
    ],
    "varianteFacil": "Trabajar solo con dos colores y a velocidad controlada.",
    "varianteDificil": "Mostrar el color en silencio (estímulo visual) o exigir conducción solo con pierna inhábil.",
    "diagrama": {
      "tipoCancha": "completa",
      "zonas": [{ "x": 34, "y": 34, "w": 32, "h": 32 }],
      "conos": [
        { "x": 16, "y": 20 }, { "x": 84, "y": 20 },
        { "x": 16, "y": 80 }, { "x": 84, "y": 80 }
      ],
      "jugadores": [
        { "x": 42, "y": 44, "equipo": "A", "etiqueta": "1" },
        { "x": 58, "y": 46, "equipo": "A", "etiqueta": "2" },
        { "x": 48, "y": 58, "equipo": "A", "etiqueta": "3" }
      ],
      "pelotas": [
        { "x": 45, "y": 46 }, { "x": 55, "y": 48 }, { "x": 51, "y": 56 }
      ],
      "flechas": [
        { "x1": 42, "y1": 42, "x2": 20, "y2": 24, "tipo": "conduccion" },
        { "x1": 58, "y1": 44, "x2": 80, "y2": 24, "tipo": "conduccion" }
      ]
    }
  },
  {
    "id": "f5i-jp-lateral-segundo-palo",
    "seccion": "f5-infantiles",
    "subtipo": "Lateral",
    "titulo": "Lateral #1: Amague corto y diagonal adentro de la zona",
    "modalidades": ["Fútbol 5"],
    "categorias": ["Infantiles"],
    "objetivo": "Jugadas preparadas",
    "duracionMin": 15,
    "jugadoresMin": 5,
    "jugadoresMax": 12,
    "materiales": ["Pelotas", "Conos", "Arcos", "Pecheras"],
    "descripcion": "Saque lateral ofensivo con equipo completo de 5 jugadores (AR + 4 de campo). El cierre (4) cuida atrás contra la contra; el 2 amaga corto hacia el ejecutante (S) arrastrando marca afuera de la zona. En ese instante, el 3 rompe desde atrás entrando ADENTRO DE LA ZONA al segundo palo para recibir raso y definir gol válido de primera.",
    "claves": [
      "El definidor (3) DEBE pisar adentro de la zona antes de tocar la pelota para que valga el gol",
      "Seña clara del ejecutante (mano levantada = sale la jugada)",
      "El cierre (4) queda siempre perfilado atrás protegiendo contraataques"
    ],
    "varianteFacil": "Practicar primero con 2 conos marcando la defensa hasta sincronizar el ingreso a la zona.",
    "varianteDificil": "Defensa real 5 vs 5 con segunda opción de pase atrás si tapan la diagonal.",
    "diagrama": {
      "tipoCancha": "media",
      "zonaGol": true,
      "conos": [{ "x": 64, "y": 76 }],
      "jugadores": [
        { "x": 28, "y": 54, "equipo": "A", "etiqueta": "4", "perfil": 0 },
        { "x": 58, "y": 90, "equipo": "A", "etiqueta": "S" },
        { "x": 68, "y": 56, "equipo": "A", "etiqueta": "2" },
        { "x": 46, "y": 30, "equipo": "A", "etiqueta": "3", "perfil": 20 },
        { "x": 74, "y": 52, "equipo": "B", "etiqueta": "D1" },
        { "x": 64, "y": 36, "equipo": "B", "etiqueta": "D2" },
        { "x": 92, "y": 50, "equipo": "arquero", "etiqueta": "AR" }
      ],
      "pelotas": [{ "x": 58, "y": 84 }],
      "flechas": [
        { "x1": 68, "y1": 56, "x2": 58, "y2": 68, "tipo": "movimiento" },
        { "x1": 48, "y1": 32, "x2": 82, "y2": 36, "tipo": "movimiento" },
        { "x1": 59, "y1": 83, "x2": 81, "y2": 39, "tipo": "pase" },
        { "x1": 83, "y1": 37, "x2": 93, "y2": 46, "tipo": "remate" }
      ]
    },
    "animacion": {
      "pasos": [
        {
          "titulo": "1. 4 cuida atrás; el 2 amaga hacia la banda arrastrando a D1 fuera de la zona",
          "duracionMs": 1400,
          "jugadores": { "2": { "x": 58, "y": 68, "perfil": 120 }, "D1": { "x": 65, "y": 64 } },
          "pelota": { "x": 58, "y": 84 }
        },
        {
          "titulo": "2. El 3 rompe en diagonal entrando ADENTRO DE LA ZONA al segundo palo",
          "duracionMs": 1400,
          "jugadores": { "3": { "x": 82, "y": 36, "perfil": 30 }, "D2": { "x": 73, "y": 42 } },
          "pelota": { "x": 58, "y": 84 }
        },
        {
          "titulo": "3. Pase raso firme por el piso al pie alejado del 3 ya dentro de la zona",
          "duracionMs": 1200,
          "jugadores": { "3": { "x": 84, "y": 37, "perfil": 25 } },
          "pelota": { "x": 84, "y": 38 }
        },
        {
          "titulo": "4. Definición de primera adentro de la zona: gol 100% válido",
          "duracionMs": 1100,
          "jugadores": { "AR": { "x": 91, "y": 46 } },
          "pelota": { "x": 96, "y": 44 }
        }
      ]
    }
  },
  {
    "id": "f5i-jp-corner-bloqueo",
    "seccion": "f5-infantiles",
    "subtipo": "Córner",
    "titulo": "Córner #1: Bloqueo en primer palo y entrada adentro de la zona",
    "modalidades": ["Fútbol 5"],
    "categorias": ["Infantiles"],
    "objetivo": "Jugadas preparadas",
    "duracionMin": 15,
    "jugadoresMin": 5,
    "jugadoresMax": 12,
    "materiales": ["Pelotas", "Conos", "Arcos", "Pecheras"],
    "descripcion": "Córner reglamentario de 5 jugadores adaptado a la regla de gol solo adentro de la zona. El ejecutor (C) coordina la seña: B hace bloqueo posicional en el borde de la zona frenando a D1, mientras el rematador (R) acelera y pisa ADENTRO DE LA ZONA para recibir raso y rematar de primera. El jugador 3 cierra el segundo palo y cubre rebote.",
    "claves": [
      "Fundamental: R NO patea desde afuera; da dos zancadas largas para definir adentro de la zona",
      "Bloqueo limpio de B con pies firmes sin empujar con los brazos",
      "El 3 siempre ataca el rebote adentro de la zona"
    ],
    "varianteFacil": "Practicar sin rivales repitiendo 5 veces desde cada esquina remarcando pisar la zona.",
    "varianteDificil": "Defensa real 5 vs 5: si D1 cambia de marca, C filtra directo al 3 en segundo palo.",
    "diagrama": {
      "tipoCancha": "media",
      "zonaGol": true,
      "jugadores": [
        { "x": 93, "y": 88, "equipo": "A", "etiqueta": "C" },
        { "x": 76, "y": 62, "equipo": "A", "etiqueta": "B" },
        { "x": 52, "y": 50, "equipo": "A", "etiqueta": "R", "perfil": 0 },
        { "x": 76, "y": 26, "equipo": "A", "etiqueta": "3", "perfil": 40 },
        { "x": 70, "y": 58, "equipo": "B", "etiqueta": "D1" },
        { "x": 80, "y": 36, "equipo": "B", "etiqueta": "D2" },
        { "x": 92, "y": 50, "equipo": "arquero", "etiqueta": "AR" }
      ],
      "pelotas": [{ "x": 90, "y": 85 }],
      "flechas": [
        { "x1": 54, "y1": 50, "x2": 76, "y2": 52, "tipo": "movimiento" },
        { "x1": 89, "y1": 83, "x2": 77, "y2": 54, "tipo": "pase" },
        { "x1": 78, "y1": 52, "x2": 93, "y2": 48, "tipo": "remate" },
        { "x1": 78, "y1": 28, "x2": 86, "y2": 38, "tipo": "movimiento" }
      ]
    },
    "animacion": {
      "pasos": [
        {
          "titulo": "1. El bloqueador B fija posición firme frenando la salida de D1",
          "duracionMs": 1200,
          "jugadores": { "B": { "x": 73, "y": 60, "perfil": 180 }, "D1": { "x": 69, "y": 59 } },
          "pelota": { "x": 90, "y": 85 }
        },
        {
          "titulo": "2. R acelera y entra pisando ADENTRO DE LA ZONA; 3 cierra el segundo palo",
          "duracionMs": 1400,
          "jugadores": { "R": { "x": 76, "y": 51, "perfil": 0 }, "3": { "x": 85, "y": 36, "perfil": 45 }, "D2": { "x": 82, "y": 40 } },
          "pelota": { "x": 90, "y": 85 }
        },
        {
          "titulo": "3. Pase raso firme desde el córner al pie hábil de R dentro de la zona",
          "duracionMs": 1100,
          "jugadores": { "R": { "x": 78, "y": 51, "perfil": -5 } },
          "pelota": { "x": 79, "y": 51 }
        },
        {
          "titulo": "4. Definición seca adentro de la zona y 3 listo para cazar el rebote",
          "duracionMs": 1100,
          "jugadores": { "3": { "x": 88, "y": 42 } },
          "pelota": { "x": 96, "y": 47 }
        }
      ]
    }
  },
  {
    "id": "f5i-jp-tiro-libre-pisa-pega",
    "seccion": "f5-infantiles",
    "subtipo": "Tiro libre",
    "titulo": "Tiro libre #1: Toco hacia adentro de la zona y pega",
    "modalidades": ["Fútbol 5"],
    "categorias": ["Infantiles"],
    "objetivo": "Jugadas preparadas",
    "duracionMin": 15,
    "jugadoresMin": 5,
    "jugadoresMax": 12,
    "materiales": ["Pelotas", "Conos", "Arcos", "Pecheras"],
    "descripcion": "Jugada 100% diseñada para la regla del torneo: el tiro libre solo vale TOCANDO la pelota y definiendo ADENTRO DE LA ZONA. El jugador 2 pasa por encima abriendo la barrera; el 1 toca raso metiendo la pelota ADENTRO DE LA ZONA; el 3 entra lanzado pisando la zona y define de primera al palo descubierto mientras el 4 cuida atrás.",
    "claves": [
      "Cumple la regla al 100%: hay toque previo del 1 y definición adentro de la zona del 3",
      "El toque del 1 debe ser suave y preciso hacia adentro de la zona, nunca largo al arquero",
      "Si la barrera sigue al 3, el 1 toca hacia el 2 que rompió libre por el otro costado"
    ],
    "varianteFacil": "Colocar 2 conos como barrera y practicar el timing entre el toque a la zona y la entrada del 3.",
    "varianteDificil": "Barrera real de 2 chicos que achica apenas el 1 toca el balón: leer opción 3 o 2.",
    "diagrama": {
      "tipoCancha": "media",
      "zonaGol": true,
      "jugadores": [
        { "x": 28, "y": 52, "equipo": "A", "etiqueta": "4", "perfil": 0 },
        { "x": 62, "y": 52, "equipo": "A", "etiqueta": "1" },
        { "x": 62, "y": 42, "equipo": "A", "etiqueta": "2" },
        { "x": 50, "y": 68, "equipo": "A", "etiqueta": "3", "perfil": -10 },
        { "x": 74, "y": 46, "equipo": "B", "etiqueta": "B1" },
        { "x": 74, "y": 54, "equipo": "B", "etiqueta": "B2" },
        { "x": 92, "y": 50, "equipo": "arquero", "etiqueta": "AR" }
      ],
      "pelotas": [{ "x": 65, "y": 50 }],
      "flechas": [
        { "x1": 63, "y1": 42, "x2": 82, "y2": 28, "tipo": "movimiento" },
        { "x1": 66, "y1": 51, "x2": 76, "y2": 64, "tipo": "pase" },
        { "x1": 52, "y1": 68, "x2": 75, "y2": 65, "tipo": "movimiento" },
        { "x1": 78, "y1": 64, "x2": 93, "y2": 56, "tipo": "remate" }
      ]
    },
    "animacion": {
      "pasos": [
        {
          "titulo": "1. El 2 pasa por encima y rompe hacia arriba abriendo la barrera; 4 cuida atrás",
          "duracionMs": 1300,
          "jugadores": { "2": { "x": 82, "y": 28, "perfil": 35 }, "B1": { "x": 75, "y": 42 } },
          "pelota": { "x": 65, "y": 50 }
        },
        {
          "titulo": "2. El 1 toca la pelota raso metiéndola ADENTRO DE LA ZONA al costado libre",
          "duracionMs": 1100,
          "jugadores": { "1": { "x": 64, "y": 54, "perfil": 45 }, "3": { "x": 68, "y": 66, "perfil": -12 } },
          "pelota": { "x": 76, "y": 64 }
        },
        {
          "titulo": "3. El 3 entra lanzado pisando ADENTRO DE LA ZONA fuera del alcance de la barrera",
          "duracionMs": 1000,
          "jugadores": { "3": { "x": 76, "y": 64, "perfil": -15 }, "B2": { "x": 75, "y": 58 } },
          "pelota": { "x": 78, "y": 63 }
        },
        {
          "titulo": "4. Remate raso adentro de la zona al segundo palo: tiro libre legal y letal",
          "duracionMs": 1100,
          "jugadores": { "AR": { "x": 92, "y": 54 } },
          "pelota": { "x": 96, "y": 56 }
        }
      ]
    }
  },
  {
    "id": "f5i-jp-saque-arquero-contra",
    "seccion": "f5-infantiles",
    "subtipo": "Saque de arquero",
    "titulo": "Saque de arquero: Contraataque en 3 toques hasta la zona",
    "modalidades": ["Fútbol 5"],
    "categorias": ["Infantiles"],
    "objetivo": "Jugadas preparadas",
    "duracionMin": 15,
    "jugadoresMin": 5,
    "jugadoresMax": 12,
    "materiales": ["Pelotas", "Conos", "Arcos", "Pecheras"],
    "descripcion": "Salida explosiva de 5 jugadores (AR + 4 de campo). Al recuperar el arquero, los dos alas (L1 y L2) se pegan a las rayas, el 9 se ofrece en el eje y el cierre queda en equilibrio. Pase rápido al ala libre, pared por el piso con el 9 y llegada pisando la ZONA DE GOL rival en 3 toques.",
    "claves": [
      "El arquero escanea la cancha en 1 segundo buscando el ala abierta",
      "Todo por el piso y en velocidad para llegar adentro de la zona antes que vuelva el rival",
      "L2 siempre acompaña entrando al segundo palo adentro de la zona"
    ],
    "varianteFacil": "Trabajar con 2 defensores pasivos que solo cierran el pase central.",
    "varianteDificil": "Presión real de 4 rivales intentando cortar la salida y definir en nuestra zona.",
    "diagrama": {
      "tipoCancha": "completa",
      "zonaGol": true,
      "jugadores": [
        { "x": 8, "y": 50, "equipo": "arquero", "etiqueta": "AR" },
        { "x": 30, "y": 18, "equipo": "A", "etiqueta": "L1" },
        { "x": 30, "y": 82, "equipo": "A", "etiqueta": "L2" },
        { "x": 54, "y": 50, "equipo": "A", "etiqueta": "9" },
        { "x": 20, "y": 54, "equipo": "A", "etiqueta": "C" },
        { "x": 40, "y": 38, "equipo": "B", "etiqueta": "D1" },
        { "x": 44, "y": 64, "equipo": "B", "etiqueta": "D2" },
        { "x": 92, "y": 50, "equipo": "arquero", "etiqueta": "AR" }
      ],
      "pelotas": [{ "x": 13, "y": 50 }],
      "flechas": [
        { "x1": 14, "y1": 48, "x2": 29, "y2": 22, "tipo": "pase" },
        { "x1": 33, "y1": 21, "x2": 52, "y2": 46, "tipo": "pase" },
        { "x1": 32, "y1": 18, "x2": 78, "y2": 28, "tipo": "movimiento" },
        { "x1": 56, "y1": 48, "x2": 79, "y2": 30, "tipo": "pase" }
      ]
    },
    "animacion": {
      "pasos": [
        {
          "titulo": "1. Los alas abren pegados a la raya; el arquero saca rápido por el piso a L1",
          "duracionMs": 1300,
          "jugadores": { "L1": { "x": 31, "y": 18, "perfil": 45 }, "L2": { "x": 32, "y": 82, "perfil": -35 }, "D1": { "x": 36, "y": 30 } },
          "pelota": { "x": 32, "y": 21 }
        },
        {
          "titulo": "2. L1 juega firme por el piso al 9, que se perfila en el eje",
          "duracionMs": 1200,
          "jugadores": { "9": { "x": 52, "y": 47, "perfil": -140 }, "D2": { "x": 49, "y": 56 } },
          "pelota": { "x": 52, "y": 47 }
        },
        {
          "titulo": "3. L1 pica en velocidad entrando a la zona; el 9 le devuelve la pared raso",
          "duracionMs": 1400,
          "jugadores": { "L1": { "x": 79, "y": 30, "perfil": 25 }, "L2": { "x": 78, "y": 68, "perfil": -25 }, "C": { "x": 44, "y": 52 } },
          "pelota": { "x": 80, "y": 32 }
        },
        {
          "titulo": "4. L1 define adentro de la zona con L2 entrando al segundo palo",
          "duracionMs": 1200,
          "jugadores": { "L1": { "x": 83, "y": 34, "perfil": 25 }, "L2": { "x": 82, "y": 64, "perfil": -20 } },
          "pelota": { "x": 96, "y": 46 }
        }
      ]
    }
  },
  {
    "id": "f5i-pc-paredes-desmarque",
    "seccion": "f5-infantiles",
    "titulo": "Paredes y desmarque en triángulo infantil",
    "modalidades": ["Fútbol 5"],
    "categorias": ["Infantiles"],
    "objetivo": "Pase y control",
    "duracionMin": 15,
    "jugadoresMin": 6,
    "jugadoresMax": 12,
    "materiales": ["Pelotas", "Conos"],
    "descripcion": "Se forma un triángulo de conos con un defensor-cono en el medio. El jugador 1 conduce hasta el frente del cono, descarga al compañero 2 en diagonal, pica por detrás del cono gritando '¡voy!' y recibe la devolución adelantada para controlar con suela y habilitar al 3.",
    "claves": [
      "Nunca quedarse parado después de dar un pase: pasar y picar",
      "Acompañar el pase con borde interno firme al pie más alejado del cono",
      "Celebrar las paredes limpias al primer o segundo toque"
    ],
    "varianteFacil": "Permitir control y devolución en dos tiempos al compañero de apoyo.",
    "varianteDificil": "Cambiar el cono central por un defensor real que intenta interceptar la devolución.",
    "diagrama": {
      "tipoCancha": "completa",
      "conos": [
        { "x": 50, "y": 50 }, { "x": 20, "y": 50 }, { "x": 80, "y": 50 }
      ],
      "jugadores": [
        { "x": 16, "y": 50, "equipo": "A", "etiqueta": "1" },
        { "x": 50, "y": 22, "equipo": "comodin", "etiqueta": "2" },
        { "x": 84, "y": 50, "equipo": "A", "etiqueta": "3" }
      ],
      "pelotas": [{ "x": 22, "y": 50 }],
      "flechas": [
        { "x1": 21, "y1": 50, "x2": 38, "y2": 50, "tipo": "conduccion" },
        { "x1": 39, "y1": 48, "x2": 48, "y2": 26, "tipo": "pase" },
        { "x1": 40, "y1": 50, "x2": 62, "y2": 45, "tipo": "movimiento" },
        { "x1": 52, "y1": 26, "x2": 63, "y2": 44, "tipo": "pase" }
      ]
    }
  },
  {
    "id": "f5i-pc-posesion-zona-gol",
    "seccion": "f5-infantiles",
    "titulo": "Posesión 3 vs 2 con zona de gol por conducción",
    "modalidades": ["Fútbol 5"],
    "categorias": ["Infantiles"],
    "objetivo": "Pase y control",
    "duracionMin": 16,
    "jugadoresMin": 5,
    "jugadoresMax": 12,
    "materiales": ["Pelotas", "Conos", "Pecheras"],
    "descripcion": "En un rectángulo de 14x10 m, 3 atacantes enfrentan a 2 defensores. Para sumar punto deben hacer al menos 3 pases y luego cruzar la línea final conduciendo la pelota controlada. Si los 2 defensores roban, tienen 5 segundos para hacer gol en dos arquitos de conos atrás.",
    "claves": [
      "Aprovechar el jugador de más: buscar siempre al compañero libre",
      "No amontonarse los 3 sobre la pelota",
      "Controlar orientado hacia la línea de gol rival"
    ],
    "varianteFacil": "Bajar el requisito a 2 pases antes de atacar la línea.",
    "varianteDificil": "Igualar en 3 vs 3 y exigir que toquen la pelota los 3 integrantes antes de cruzar.",
    "diagrama": {
      "tipoCancha": "completa",
      "zonas": [{ "x": 18, "y": 16, "w": 64, "h": 68 }],
      "conos": [
        { "x": 18, "y": 16 }, { "x": 82, "y": 16 },
        { "x": 18, "y": 84 }, { "x": 82, "y": 84 }
      ],
      "jugadores": [
        { "x": 28, "y": 30, "equipo": "A", "etiqueta": "1" },
        { "x": 28, "y": 70, "equipo": "A", "etiqueta": "2" },
        { "x": 54, "y": 50, "equipo": "A", "etiqueta": "3" },
        { "x": 46, "y": 36, "equipo": "B", "etiqueta": "D1" },
        { "x": 58, "y": 66, "equipo": "B", "etiqueta": "D2" }
      ],
      "pelotas": [{ "x": 32, "y": 32 }],
      "flechas": [
        { "x1": 33, "y1": 33, "x2": 51, "y2": 48, "tipo": "pase" },
        { "x1": 56, "y1": 50, "x2": 80, "y2": 44, "tipo": "conduccion" }
      ]
    }
  },
  {
    "id": "f5i-co-duelo-1v1-remate",
    "seccion": "f5-infantiles",
    "titulo": "Duelo 1 vs 1 competitivo con finta y remate",
    "modalidades": ["Fútbol 5"],
    "categorias": ["Infantiles"],
    "objetivo": "Conducción",
    "duracionMin": 15,
    "jugadoresMin": 6,
    "jugadoresMax": 12,
    "materiales": ["Pelotas", "Conos", "Arcos", "Pecheras"],
    "descripcion": "Dos equipos compiten sumando goles. El entrenador pasa la pelota a un atacante en mitad de cancha mientras un defensor sale desde el poste del arco a enfrentarlo en 1 vs 1. El atacante debe animarse a gambetear con finta de cuerpo o pisada y definir. Si el defensor roba, conduce cruzando la línea media para sumar punto.",
    "claves": [
      "Encarar decidido hacia el arco sin frenarse lejos del rival",
      "Usar amague de cuerpo o bicicleta antes de cambiar de ritmo",
      "Al defender, aguantar perfilado sin tirarse al piso"
    ],
    "varianteFacil": "El defensor da dos pasos de ventaja antes de salir a presionar.",
    "varianteDificil": "Poner límite de 6 segundos para resolver el 1 vs 1 y definir.",
    "diagrama": {
      "tipoCancha": "media",
      "conos": [{ "x": 22, "y": 24 }, { "x": 22, "y": 76 }],
      "jugadores": [
        { "x": 26, "y": 50, "equipo": "A", "etiqueta": "AT" },
        { "x": 64, "y": 50, "equipo": "B", "etiqueta": "DF" },
        { "x": 92, "y": 50, "equipo": "arquero", "etiqueta": "AR" }
      ],
      "pelotas": [{ "x": 31, "y": 50 }],
      "flechas": [
        { "x1": 32, "y1": 50, "x2": 58, "y2": 34, "tipo": "conduccion" },
        { "x1": 64, "y1": 50, "x2": 54, "y2": 46, "tipo": "movimiento" },
        { "x1": 62, "y1": 35, "x2": 90, "y2": 47, "tipo": "remate" }
      ]
    }
  },
  {
    "id": "f5i-co-posta-slalom-gol",
    "seccion": "f5-infantiles",
    "titulo": "Posta competitiva: Slalom veloz + definición",
    "modalidades": ["Fútbol 5"],
    "categorias": ["Infantiles"],
    "objetivo": "Conducción",
    "duracionMin": 12,
    "jugadoresMin": 6,
    "jugadoresMax": 14,
    "materiales": ["Pelotas", "Conos", "Arcos", "Escalera"],
    "descripcion": "Dos equipos en carriles paralelos compiten por puntos. A la señal, salen haciendo coordinación en escalera, toman su pelota, hacen slalom rápido entre 4 conos sin voltearlos y definen al arco (o a un arco pequeño con conos). Si hacen gol suman 2 puntos; si llegan primero, 1 punto extra.",
    "claves": [
      "Mantener la pelota pegada al pie en el slalom para girar más rápido",
      "Levantar la vista un segundo antes de patear al arco",
      "Alentar a los compañeros desde la fila"
    ],
    "varianteFacil": "Separar los conos a 2 metros y ampliar el arco objetivo.",
    "varianteDificil": "Slalom obligado con suela o pierna menos hábil y remate con arquero real.",
    "diagrama": {
      "tipoCancha": "media",
      "conos": [
        { "x": 34, "y": 30 }, { "x": 46, "y": 30 }, { "x": 58, "y": 30 },
        { "x": 34, "y": 70 }, { "x": 46, "y": 70 }, { "x": 58, "y": 70 }
      ],
      "jugadores": [
        { "x": 16, "y": 30, "equipo": "A", "etiqueta": "1" },
        { "x": 16, "y": 70, "equipo": "B", "etiqueta": "2" },
        { "x": 92, "y": 50, "equipo": "arquero", "etiqueta": "AR" }
      ],
      "pelotas": [
        { "x": 24, "y": 30 }, { "x": 24, "y": 70 }
      ],
      "flechas": [
        { "x1": 24, "y1": 30, "x2": 68, "y2": 34, "tipo": "conduccion" },
        { "x1": 70, "y1": 35, "x2": 90, "y2": 46, "tipo": "remate" },
        { "x1": 24, "y1": 70, "x2": 68, "y2": 66, "tipo": "conduccion" }
      ]
    }
  },
  {
    "id": "f5i-de-oleadas-2v1",
    "seccion": "f5-infantiles",
    "titulo": "Oleadas 2 vs 1 entrando a la zona de gol",
    "modalidades": ["Fútbol 5"],
    "categorias": ["Infantiles"],
    "objetivo": "Definición",
    "duracionMin": 18,
    "jugadoresMin": 6,
    "jugadoresMax": 14,
    "materiales": ["Pelotas", "Conos", "Arcos", "Pecheras"],
    "descripcion": "Dos atacantes salen desde mitad de cancha contra 1 defensor y el arquero bajo regla del torneo: el gol solo vale ADENTRO DE LA ZONA. Si el defensor sale sobre la pelota, pase raso al compañero que invade la zona al segundo palo; si el defensor tapa el pase, conducción decidida pisando la zona y definición.",
    "claves": [
      "No apresurarse pateando desde afuera: invadir siempre la zona antes de definir",
      "El compañero sin pelota corre abierto en línea para empujarla adentro de la zona",
      "Acompañar siempre la jugada por si hay rebote del arquero"
    ],
    "varianteFacil": "El defensor espera sobre la línea de la zona dando más tiempo de decisión.",
    "varianteDificil": "Sumar un segundo defensor que corre desde atrás 2 segundos después para obligar a resolver rápido.",
    "diagrama": {
      "tipoCancha": "media",
      "zonaGol": true,
      "conos": [{ "x": 16, "y": 24 }, { "x": 16, "y": 76 }],
      "jugadores": [
        { "x": 22, "y": 30, "equipo": "A", "etiqueta": "A1" },
        { "x": 22, "y": 70, "equipo": "A", "etiqueta": "A2" },
        { "x": 58, "y": 50, "equipo": "B", "etiqueta": "D" },
        { "x": 92, "y": 50, "equipo": "arquero", "etiqueta": "AR" }
      ],
      "pelotas": [{ "x": 27, "y": 32 }],
      "flechas": [
        { "x1": 28, "y1": 33, "x2": 56, "y2": 44, "tipo": "conduccion" },
        { "x1": 25, "y1": 70, "x2": 78, "y2": 66, "tipo": "movimiento" },
        { "x1": 58, "y1": 46, "x2": 78, "y2": 64, "tipo": "pase" },
        { "x1": 80, "y1": 65, "x2": 93, "y2": 54, "tipo": "remate" }
      ]
    }
  },
  {
    "id": "f5i-de-rebote-presion",
    "seccion": "f5-infantiles",
    "titulo": "Control invadiendo la zona + caza del rebote",
    "modalidades": ["Fútbol 5"],
    "categorias": ["Infantiles"],
    "objetivo": "Definición",
    "duracionMin": 15,
    "jugadoresMin": 5,
    "jugadoresMax": 12,
    "materiales": ["Pelotas", "Conos", "Arcos"],
    "descripcion": "El entrenador filtra un pase por el piso hacia el delantero 1 sobre la línea de la zona. El 1 debe orientar su primer control HACIA ADENTRO DE LA ZONA para habilitar el gol y rematar. Al mismo tiempo, el delantero 2 pica adentro de la zona para cazar cualquier rebote del arquero o palo (gol de rebote vale doble).",
    "claves": [
      "El primer control con suela o borde interno te mete adentro de la zona en un solo gesto",
      "Hambre de gol: nunca quedarse mirando el tiro, ir siempre al rebote adentro de la zona",
      "El arquero trabaja desvíos hacia los costados, nunca al medio de la zona"
    ],
    "varianteFacil": "Trabajar sin oposición permitiendo 2 toques adentro de la zona antes de definir.",
    "varianteDificil": "Agregar un defensor central que intenta despejar el rebote antes que el delantero 2.",
    "diagrama": {
      "tipoCancha": "media",
      "zonaGol": true,
      "conos": [{ "x": 62, "y": 34 }, { "x": 62, "y": 66 }],
      "jugadores": [
        { "x": 24, "y": 50, "equipo": "comodin", "etiqueta": "DT" },
        { "x": 60, "y": 50, "equipo": "A", "etiqueta": "1" },
        { "x": 48, "y": 24, "equipo": "A", "etiqueta": "2" },
        { "x": 92, "y": 50, "equipo": "arquero", "etiqueta": "AR" }
      ],
      "pelotas": [{ "x": 29, "y": 50 }],
      "flechas": [
        { "x1": 30, "y1": 50, "x2": 58, "y2": 50, "tipo": "pase" },
        { "x1": 61, "y1": 50, "x2": 76, "y2": 50, "tipo": "conduccion" },
        { "x1": 78, "y1": 50, "x2": 93, "y2": 50, "tipo": "remate" },
        { "x1": 50, "y1": 26, "x2": 82, "y2": 42, "tipo": "movimiento" }
      ]
    }
  },
  {
    "id": "f5i-tt-repliegue-marca",
    "seccion": "f5-infantiles",
    "titulo": "Repliegue veloz y cobertura defensiva en F5",
    "modalidades": ["Fútbol 5"],
    "categorias": ["Infantiles"],
    "objetivo": "Transiciones/Táctica",
    "duracionMin": 18,
    "jugadoresMin": 8,
    "jugadoresMax": 12,
    "materiales": ["Pelotas", "Conos", "Arcos", "Pecheras"],
    "descripcion": "Partido 4 vs 4 + arqueros. Cuando un equipo remata o pierde la pelota en campo rival, el entrenador grita '¡Atras!' y todos deben cruzar la línea de mitad de cancha en menos de 4 segundos para ordenar el rombo defensivo (uno presiona la pelota y los demás cubren su espalda).",
    "claves": [
      "Mirar pelota y rival al mismo tiempo (nunca dar la espalda a la jugada)",
      "El que está más cerca frena al rival; el compañero cierra el centro",
      "Hablarse entre defensores: '¡salgo yo!', '¡te cubro!'"
    ],
    "varianteFacil": "Dar 6 segundos para armar el bloque defensivo antes de permitir remates.",
    "varianteDificil": "Si un jugador queda colgado en ataque y su equipo recibe gol, el gol rival vale doble.",
    "diagrama": {
      "tipoCancha": "completa",
      "zonas": [{ "x": 6, "y": 10, "w": 44, "h": 80 }],
      "jugadores": [
        { "x": 8, "y": 50, "equipo": "arquero", "etiqueta": "AR" },
        { "x": 92, "y": 50, "equipo": "arquero", "etiqueta": "AR" },
        { "x": 38, "y": 30, "equipo": "A", "etiqueta": "A1" },
        { "x": 28, "y": 50, "equipo": "A", "etiqueta": "A2" },
        { "x": 40, "y": 72, "equipo": "A", "etiqueta": "A3" },
        { "x": 54, "y": 32, "equipo": "B", "etiqueta": "B1" },
        { "x": 58, "y": 64, "equipo": "B", "etiqueta": "B2" },
        { "x": 48, "y": 50, "equipo": "B", "etiqueta": "B3" }
      ],
      "pelotas": [{ "x": 51, "y": 32 }],
      "flechas": [
        { "x1": 38, "y1": 30, "x2": 47, "y2": 32, "tipo": "movimiento" },
        { "x1": 28, "y1": 50, "x2": 34, "y2": 42, "tipo": "movimiento" },
        { "x1": 40, "y1": 72, "x2": 34, "y2": 60, "tipo": "movimiento" }
      ]
    }
  },
  {
    "id": "f5i-tt-salida-3v2",
    "seccion": "f5-infantiles",
    "titulo": "Salida desde el fondo 3 vs 2 sin rifarla",
    "modalidades": ["Fútbol 5"],
    "categorias": ["Infantiles"],
    "objetivo": "Transiciones/Táctica",
    "duracionMin": 16,
    "jugadoresMin": 6,
    "jugadoresMax": 12,
    "materiales": ["Pelotas", "Conos", "Arcos", "Pecheras"],
    "descripcion": "En media cancha, el arquero + 3 jugadores (1 cierre y 2 abiertos por banda) deben sacar la pelota jugada superando a 2 delanteros rivales que presionan arriba. Cruzan la línea media con pase raso o conducción para sumar 1 punto. Enseña calma bajo presión y uso del arquero como apoyo.",
    "claves": [
      "Abrir bien la cancha pisando las líneas laterales",
      "Si un lado está tapado, volver al arquero y cambiar de banda",
      "Valentía para pedir la pelota y jugar por el piso"
    ],
    "varianteFacil": "Los 2 rivales solo pueden presionar a partir de un cono ubicado a 7 metros del área.",
    "varianteDificil": "Agregar un tercer presionador (4 vs 3 contando al arquero) y arco libre si roban.",
    "diagrama": {
      "tipoCancha": "completa",
      "zonas": [{ "x": 6, "y": 10, "w": 44, "h": 80 }],
      "jugadores": [
        { "x": 10, "y": 50, "equipo": "arquero", "etiqueta": "AR" },
        { "x": 24, "y": 50, "equipo": "A", "etiqueta": "C" },
        { "x": 34, "y": 18, "equipo": "A", "etiqueta": "A1" },
        { "x": 34, "y": 82, "equipo": "A", "etiqueta": "A2" },
        { "x": 36, "y": 36, "equipo": "B", "etiqueta": "P1" },
        { "x": 36, "y": 64, "equipo": "B", "etiqueta": "P2" }
      ],
      "pelotas": [{ "x": 15, "y": 50 }],
      "flechas": [
        { "x1": 16, "y1": 49, "x2": 32, "y2": 22, "tipo": "pase" },
        { "x1": 36, "y1": 20, "x2": 56, "y2": 24, "tipo": "conduccion" }
      ]
    }
  },
  {
    "id": "f5i-jl-rey-cancha-infantil",
    "seccion": "f5-infantiles",
    "titulo": "Rey de la cancha infantil (a 2 min o 1 gol)",
    "modalidades": ["Fútbol 5"],
    "categorias": ["Infantiles"],
    "objetivo": "Juegos lúdicos",
    "duracionMin": 12,
    "jugadoresMin": 8,
    "jugadoresMax": 15,
    "materiales": ["Pelotas", "Arcos", "Pecheras"],
    "descripcion": "Tres equipos de 3 o 4 chicos. Dos equipos juegan partiditos súper intensos a 2 minutos o 1 gol; el ganador se queda como 'Rey' y el equipo que esperaba entra en velocidad desde su arco. Ideal como cierre competitivo donde aplican lo entrenado en jugadas preparadas y transiciones.",
    "claves": [
      "Entrar concentrados desde el segundo 1 para no regalar goles",
      "Aplicar una jugada preparada en el primer lateral o córner que tengan",
      "Juego limpio, compañerismo y festejo sano"
    ],
    "varianteFacil": "Jugar a 3 minutos fijos para que todos toquen más la pelota.",
    "varianteDificil": "Si un equipo convierte tras una pared o jugada preparada, suma doble victoria.",
    "diagrama": {
      "tipoCancha": "completa",
      "jugadores": [
        { "x": 8, "y": 50, "equipo": "arquero", "etiqueta": "AR" },
        { "x": 92, "y": 50, "equipo": "arquero", "etiqueta": "AR" },
        { "x": 34, "y": 30, "equipo": "A", "etiqueta": "A1" },
        { "x": 42, "y": 68, "equipo": "A", "etiqueta": "A2" },
        { "x": 58, "y": 36, "equipo": "B", "etiqueta": "B1" },
        { "x": 66, "y": 64, "equipo": "B", "etiqueta": "B2" },
        { "x": 46, "y": 92, "equipo": "comodin", "etiqueta": "E1" },
        { "x": 54, "y": 92, "equipo": "comodin", "etiqueta": "E2" }
      ],
      "pelotas": [{ "x": 45, "y": 66 }],
      "flechas": [
        { "x1": 46, "y1": 65, "x2": 36, "y2": 34, "tipo": "pase" },
        { "x1": 50, "y1": 90, "x2": 50, "y2": 76, "tipo": "movimiento" }
      ]
    }
  },
  {
    "id": "f5i-jl-cuatro-arcos-doble",
    "seccion": "f5-infantiles",
    "titulo": "Cuatro arcos con cambio de frente (gol doble)",
    "modalidades": ["Fútbol 5"],
    "categorias": ["Infantiles"],
    "objetivo": "Juegos lúdicos",
    "duracionMin": 10,
    "jugadoresMin": 6,
    "jugadoresMax": 10,
    "materiales": ["Pelotas", "Conos", "Pecheras"],
    "descripcion": "Partido 3 vs 3 o 4 vs 4 sin arqueros donde cada equipo defiende 2 arcos de conos en las esquinas y ataca 2 arcos rivales. Enseña a los chicos a levantar la cabeza y cambiar de lado cuando un arco está tapado. El gol vale doble si se hace tras cambiar de banda.",
    "claves": [
      "Si dos defensores cierran un arco, mirar el arco vacío del otro lado",
      "No perseguir todos la pelota: cuidar ambos arcos al defender",
      "Comunicarse rápido para avisar qué arco está libre"
    ],
    "varianteFacil": "Hacer los arcos de 2,5 metros de ancho.",
    "varianteDificil": "El gol solo vale entrando con la pelota pisada o al primer toque.",
    "diagrama": {
      "tipoCancha": "completa",
      "conos": [
        { "x": 10, "y": 20 }, { "x": 10, "y": 34 },
        { "x": 10, "y": 66 }, { "x": 10, "y": 80 },
        { "x": 90, "y": 20 }, { "x": 90, "y": 34 },
        { "x": 90, "y": 66 }, { "x": 90, "y": 80 }
      ],
      "jugadores": [
        { "x": 36, "y": 28, "equipo": "A", "etiqueta": "A1" },
        { "x": 46, "y": 54, "equipo": "A", "etiqueta": "A2" },
        { "x": 34, "y": 74, "equipo": "A", "etiqueta": "A3" },
        { "x": 62, "y": 30, "equipo": "B", "etiqueta": "B1" },
        { "x": 58, "y": 60, "equipo": "B", "etiqueta": "B2" },
        { "x": 70, "y": 72, "equipo": "B", "etiqueta": "B3" }
      ],
      "pelotas": [{ "x": 49, "y": 54 }],
      "flechas": [
        { "x1": 50, "y1": 54, "x2": 38, "y2": 72, "tipo": "pase" },
        { "x1": 38, "y1": 74, "x2": 86, "y2": 73, "tipo": "pase" }
      ]
    }
  },
  {
    "id": "fut-ec-rondo-4v1-suela",
    "seccion": "futsal",
    "titulo": "Rondo 4 vs 1 de alta intensidad con suela",
    "modalidades": ["Futsal"],
    "categorias": ["Juveniles", "Adultos"],
    "objetivo": "Entrada en calor",
    "duracionMin": 10,
    "jugadoresMin": 5,
    "jugadoresMax": 12,
    "materiales": ["Pelotas", "Conos", "Pecheras"],
    "descripcion": "En un cuadrado de 7x7 m sobre piso rápido, 4 jugadores por fuera mantienen la posesión controlando obligatoriamente con la suela y descargando con borde interno al segundo toque mientras 1 recuperador presiona en el centro. Quien pierde o toca 3 veces pasa al medio.",
    "claves": [
      "Control orientado de suela perfilando la cadera hacia la salida",
      "Deslizarse sobre el lado del cuadrado para ofrecer dos apoyos permanentes",
      "Velocidad mental para anticipar el pase antes de recibir"
    ],
    "varianteFacil": "Ampliar el cuadrado a 9x9 m y permitir toques libres.",
    "varianteDificil": "Reducir a 6x6 m y pasar a rondo 4 vs 2 a un toque obligatorio.",
    "diagrama": {
      "tipoCancha": "completa",
      "zonas": [{ "x": 28, "y": 20, "w": 44, "h": 60 }],
      "conos": [
        { "x": 28, "y": 20 }, { "x": 72, "y": 20 },
        { "x": 28, "y": 80 }, { "x": 72, "y": 80 }
      ],
      "jugadores": [
        { "x": 50, "y": 18, "equipo": "A", "etiqueta": "1" },
        { "x": 74, "y": 50, "equipo": "A", "etiqueta": "2" },
        { "x": 50, "y": 82, "equipo": "A", "etiqueta": "3" },
        { "x": 26, "y": 50, "equipo": "A", "etiqueta": "4" },
        { "x": 50, "y": 50, "equipo": "B", "etiqueta": "D" }
      ],
      "pelotas": [{ "x": 54, "y": 23 }],
      "flechas": [
        { "x1": 54, "y1": 23, "x2": 70, "y2": 45, "tipo": "pase" },
        { "x1": 71, "y1": 55, "x2": 55, "y2": 77, "tipo": "pase" }
      ]
    }
  },
  {
    "id": "fut-ec-pases-movilidad",
    "seccion": "futsal",
    "titulo": "Activación de futsal: pases tensos y movilidad",
    "modalidades": ["Futsal"],
    "categorias": ["Juveniles", "Adultos"],
    "objetivo": "Entrada en calor",
    "duracionMin": 10,
    "jugadoresMin": 4,
    "jugadoresMax": 16,
    "materiales": ["Pelotas"],
    "descripcion": "Parejas enfrentadas a 7 metros con balón de futsal de bajo pique. Ejecutan pases rasos firmes alternando control con suela izquierda/derecha, seguidos de retroceso activo con movilidad articular (aductores, cadera, skipping y desplazamientos defensivos laterales).",
    "claves": [
      "Pelota siempre pegada al piso sin rebotar",
      "Alternar ambos perfiles en cada serie de 45 segundos",
      "Progresar la velocidad de pase en los últimos 3 minutos"
    ],
    "varianteFacil": "Acortar la distancia a 5 metros y permitir dos toques libres.",
    "varianteDificil": "Aumentar a 10 metros exigiendo devolución de primera con pierna inhábil.",
    "diagrama": {
      "tipoCancha": "completa",
      "jugadores": [
        { "x": 28, "y": 28, "equipo": "A", "etiqueta": "1" },
        { "x": 68, "y": 28, "equipo": "A", "etiqueta": "2" },
        { "x": 28, "y": 72, "equipo": "A", "etiqueta": "3" },
        { "x": 68, "y": 72, "equipo": "A", "etiqueta": "4" }
      ],
      "pelotas": [
        { "x": 34, "y": 28 }, { "x": 62, "y": 72 }
      ],
      "flechas": [
        { "x1": 34, "y1": 28, "x2": 63, "y2": 28, "tipo": "pase" },
        { "x1": 28, "y1": 28, "x2": 18, "y2": 28, "tipo": "movimiento" },
        { "x1": 62, "y1": 72, "x2": 33, "y2": 72, "tipo": "pase" }
      ]
    }
  },
  {
    "id": "fut-pc-triangulo-suela",
    "seccion": "futsal",
    "titulo": "Triángulo de pases con control orientado de suela",
    "modalidades": ["Futsal"],
    "categorias": ["Juveniles", "Adultos"],
    "objetivo": "Pase y control",
    "duracionMin": 15,
    "jugadoresMin": 6,
    "jugadoresMax": 12,
    "materiales": ["Pelotas", "Conos"],
    "descripcion": "Triángulo de 9 metros por lado. El jugador A pasa tenso a B; B amortigua con la suela girando la cadera hacia C en un único movimiento y descarga firme hacia C. Todos rotan siguiendo el pase. Invertir sentido cada 3 minutos.",
    "claves": [
      "Escanear el destino antes de que llegue la pelota",
      "Pisar hacia adelante en dirección del siguiente pase",
      "Finta previa de desmarque en cada estación"
    ],
    "varianteFacil": "Permitir control + acomode + pase en tres tiempos.",
    "varianteDificil": "Trabajar con dos pelotas simultáneas o devolución en pared en cada vértice.",
    "diagrama": {
      "tipoCancha": "completa",
      "conos": [
        { "x": 26, "y": 74 }, { "x": 74, "y": 74 }, { "x": 50, "y": 22 }
      ],
      "jugadores": [
        { "x": 22, "y": 78, "equipo": "A", "etiqueta": "A" },
        { "x": 78, "y": 78, "equipo": "A", "etiqueta": "B" },
        { "x": 50, "y": 16, "equipo": "A", "etiqueta": "C" },
        { "x": 16, "y": 82, "equipo": "A", "etiqueta": "A2" }
      ],
      "pelotas": [{ "x": 28, "y": 76 }],
      "flechas": [
        { "x1": 29, "y1": 76, "x2": 72, "y2": 76, "tipo": "pase" },
        { "x1": 75, "y1": 72, "x2": 53, "y2": 22, "tipo": "pase" },
        { "x1": 47, "y1": 22, "x2": 25, "y2": 72, "tipo": "pase" }
      ]
    }
  },
  {
    "id": "fut-pc-circuito-y",
    "seccion": "futsal",
    "titulo": "Circuito en Y: cierre, pívot y descarga a alas",
    "modalidades": ["Futsal"],
    "categorias": ["Juveniles", "Adultos"],
    "objetivo": "Pase y control",
    "duracionMin": 15,
    "jugadoresMin": 6,
    "jugadoresMax": 12,
    "materiales": ["Pelotas", "Conos"],
    "descripcion": "Cuatro estaciones en forma de 'Y'. El cierre pasa firme al pívot central que realiza desmarque previo, gira con control orientado de suela hacia una de las dos alas y descarga profundo. El ala conduce veloz hacia la base para reiniciar la secuencia.",
    "claves": [
      "Desmarque explosivo de ruptura antes de recibir",
      "Girar el cuello mirando por encima del hombro antes del control",
      "Pase adelantado a la carrera del ala"
    ],
    "varianteFacil": "Definir de antemano hacia qué ala se sale durante toda la serie.",
    "varianteDificil": "El cierre canta 'derecha' o 'izquierda' mientras viaja la pelota para forzar lectura en tiempo real.",
    "diagrama": {
      "tipoCancha": "completa",
      "conos": [
        { "x": 18, "y": 50 }, { "x": 48, "y": 50 },
        { "x": 78, "y": 24 }, { "x": 78, "y": 76 }
      ],
      "jugadores": [
        { "x": 14, "y": 50, "equipo": "A", "etiqueta": "C" },
        { "x": 48, "y": 56, "equipo": "A", "etiqueta": "PV" },
        { "x": 80, "y": 22, "equipo": "A", "etiqueta": "A1" },
        { "x": 80, "y": 78, "equipo": "A", "etiqueta": "A2" }
      ],
      "pelotas": [{ "x": 19, "y": 50 }],
      "flechas": [
        { "x1": 20, "y1": 50, "x2": 45, "y2": 53, "tipo": "pase" },
        { "x1": 52, "y1": 52, "x2": 76, "y2": 26, "tipo": "pase" },
        { "x1": 78, "y1": 20, "x2": 20, "y2": 42, "tipo": "conduccion" }
      ]
    }
  },
  {
    "id": "fut-pc-posesion-3v3-comodin",
    "seccion": "futsal",
    "titulo": "Posesión 3 vs 3 + 1 comodín interior (40x20)",
    "modalidades": ["Futsal"],
    "categorias": ["Juveniles", "Adultos"],
    "objetivo": "Pase y control",
    "duracionMin": 18,
    "jugadoresMin": 7,
    "jugadoresMax": 12,
    "materiales": ["Pelotas", "Conos", "Pecheras"],
    "descripcion": "En media cancha de futsal (20x16 m), dos equipos de 3 se enfrentan con 1 comodín central que siempre juega para el equipo poseedor. Se suma 1 punto cada 7 pases consecutivos o al conectar un pase que atraviese al comodín hacia el lado opuesto.",
    "claves": [
      "Ocupar amplitud sobre las bandas y profundidad sobre el eje",
      "El comodín se ubica a espaldas de la primera línea de presión",
      "Acelerar los 2 primeros pases tras recuperar para escapar de la presión"
    ],
    "varianteFacil": "Ampliar el espacio y bajar el objetivo a 5 pases consecutivos.",
    "varianteDificil": "Máximo 2 toques por jugador y prohibido devolver al mismo compañero.",
    "diagrama": {
      "tipoCancha": "completa",
      "zonas": [{ "x": 16, "y": 14, "w": 68, "h": 72 }],
      "conos": [
        { "x": 16, "y": 14 }, { "x": 84, "y": 14 },
        { "x": 16, "y": 86 }, { "x": 84, "y": 86 }
      ],
      "jugadores": [
        { "x": 26, "y": 28, "equipo": "A", "etiqueta": "A1" },
        { "x": 72, "y": 26, "equipo": "A", "etiqueta": "A2" },
        { "x": 32, "y": 74, "equipo": "A", "etiqueta": "A3" },
        { "x": 50, "y": 50, "equipo": "comodin", "etiqueta": "C" },
        { "x": 42, "y": 36, "equipo": "B", "etiqueta": "B1" },
        { "x": 64, "y": 54, "equipo": "B", "etiqueta": "B2" },
        { "x": 46, "y": 70, "equipo": "B", "etiqueta": "B3" }
      ],
      "pelotas": [{ "x": 30, "y": 30 }],
      "flechas": [
        { "x1": 30, "y1": 31, "x2": 47, "y2": 47, "tipo": "pase" },
        { "x1": 53, "y1": 47, "x2": 69, "y2": 29, "tipo": "pase" }
      ]
    }
  },
  {
    "id": "fut-co-pisada-giro-pivot",
    "seccion": "futsal",
    "titulo": "Salida de presión con pisada y giro de pívot",
    "modalidades": ["Futsal"],
    "categorias": ["Juveniles", "Adultos"],
    "objetivo": "Conducción",
    "duracionMin": 15,
    "jugadoresMin": 6,
    "jugadoresMax": 12,
    "materiales": ["Pelotas", "Conos", "Arcos", "Pecheras"],
    "descripcion": "El cierre envía un pase tenso al pívot de espaldas sobre el borde de 6 metros con marca encima. El pívot usa el brazo protector para detectar qué perfil cierra el defensor, arrastra la pelota con la suela hacia el lado libre, gira explosivamente y define al arco.",
    "claves": [
      "Leer la presión corporal del defensor antes de decidir hacia qué lado girar",
      "Arrastre largo de suela alejando el balón del pie rival",
      "Centro de gravedad bajo para sostener el contacto y rematar rápido"
    ],
    "varianteFacil": "Defensor en oposición semi-activa marcando claramente un solo lado.",
    "varianteDificil": "Oposición 100% real y si el cierre marca el pase, descarga de primera al ala entrante.",
    "diagrama": {
      "tipoCancha": "media",
      "conos": [{ "x": 58, "y": 24 }, { "x": 58, "y": 76 }],
      "jugadores": [
        { "x": 20, "y": 50, "equipo": "A", "etiqueta": "C" },
        { "x": 54, "y": 50, "equipo": "A", "etiqueta": "PV" },
        { "x": 62, "y": 50, "equipo": "B", "etiqueta": "D" },
        { "x": 92, "y": 50, "equipo": "arquero", "etiqueta": "AR" }
      ],
      "pelotas": [{ "x": 25, "y": 50 }],
      "flechas": [
        { "x1": 25, "y1": 50, "x2": 50, "y2": 50, "tipo": "pase" },
        { "x1": 55, "y1": 46, "x2": 72, "y2": 32, "tipo": "conduccion" },
        { "x1": 74, "y1": 34, "x2": 90, "y2": 46, "tipo": "remate" }
      ]
    }
  },
  {
    "id": "fut-co-duelo-banda",
    "seccion": "futsal",
    "titulo": "Duelo 1 vs 1 en banda con freno y cambio de ritmo",
    "modalidades": ["Futsal"],
    "categorias": ["Juveniles", "Adultos"],
    "objetivo": "Conducción",
    "duracionMin": 15,
    "jugadoresMin": 4,
    "jugadoresMax": 12,
    "materiales": ["Pelotas", "Conos", "Arcos", "Pecheras"],
    "descripcion": "Pasillo lateral de 14x5 m terminando en zona de remate. El ala conduce sobre la raya buscando desequilibrar al defensor mediante pisada en seco + salida hacia adentro (pierna cambiada para rematar) o hacia línea de fondo (pase atrás).",
    "claves": [
      "Atacar el pie adelantado del marcador para obligarlo a girar la cadera",
      "Freno repentino con suela seguido de aceleración en 2 pasos",
      "Proteger la línea lateral sin pisar afuera"
    ],
    "varianteFacil": "Ampliar el pasillo a 7 metros y limitar al defensor a retroceder.",
    "varianteDificil": "Agregar cobertura de un segundo defensor al superar el primer cono.",
    "diagrama": {
      "tipoCancha": "media",
      "zonas": [{ "x": 16, "y": 60, "w": 66, "h": 30 }],
      "conos": [
        { "x": 16, "y": 60 }, { "x": 82, "y": 60 },
        { "x": 16, "y": 90 }, { "x": 82, "y": 90 }
      ],
      "jugadores": [
        { "x": 22, "y": 76, "equipo": "A", "etiqueta": "AL" },
        { "x": 54, "y": 76, "equipo": "B", "etiqueta": "DF" },
        { "x": 92, "y": 50, "equipo": "arquero", "etiqueta": "AR" }
      ],
      "pelotas": [{ "x": 27, "y": 76 }],
      "flechas": [
        { "x1": 28, "y1": 76, "x2": 58, "y2": 64, "tipo": "conduccion" },
        { "x1": 61, "y1": 63, "x2": 90, "y2": 53, "tipo": "remate" }
      ]
    }
  },
  {
    "id": "fut-de-pivot-segunda-linea",
    "seccion": "futsal",
    "titulo": "Juego con pívot y remate de segunda línea",
    "modalidades": ["Futsal"],
    "categorias": ["Juveniles", "Adultos"],
    "objetivo": "Definición",
    "duracionMin": 18,
    "jugadoresMin": 6,
    "jugadoresMax": 12,
    "materiales": ["Pelotas", "Conos", "Arcos"],
    "descripcion": "El ala o cierre filtra un pase firme al pívot que aguanta de espaldas sobre los 6 metros y llega lanzado de frente para recibir la descarga de cara y definir de primera con empeine o puntín raso.",
    "claves": [
      "Pase tenso al pie alejado de la marca",
      "El pívot amortigua dejando la pelota muerta hacia adelante",
      "Llegar perfilado para rematar sin frenar la carrera"
    ],
    "varianteFacil": "Permitir control orientado y remate al segundo toque.",
    "varianteDificil": "Agregar marcador real al pívot y un segundo ala cerrando el segundo palo.",
    "diagrama": {
      "tipoCancha": "media",
      "conos": [{ "x": 36, "y": 28 }, { "x": 36, "y": 72 }],
      "jugadores": [
        { "x": 24, "y": 68, "equipo": "A", "etiqueta": "1" },
        { "x": 68, "y": 46, "equipo": "A", "etiqueta": "PV" },
        { "x": 74, "y": 46, "equipo": "B", "etiqueta": "D" },
        { "x": 92, "y": 50, "equipo": "arquero", "etiqueta": "AR" }
      ],
      "pelotas": [{ "x": 29, "y": 65 }],
      "flechas": [
        { "x1": 29, "y1": 65, "x2": 64, "y2": 48, "tipo": "pase" },
        { "x1": 28, "y1": 68, "x2": 56, "y2": 62, "tipo": "movimiento" },
        { "x1": 66, "y1": 49, "x2": 58, "y2": 60, "tipo": "pase" },
        { "x1": 59, "y1": 61, "x2": 90, "y2": 52, "tipo": "remate" }
      ]
    }
  },
  {
    "id": "fut-de-diagonal-segundo-palo",
    "seccion": "futsal",
    "titulo": "Diagonal y definición al segundo palo",
    "modalidades": ["Futsal"],
    "categorias": ["Juveniles", "Adultos"],
    "objetivo": "Definición",
    "duracionMin": 16,
    "jugadoresMin": 6,
    "jugadoresMax": 12,
    "materiales": ["Pelotas", "Conos", "Arcos"],
    "descripcion": "Dos filas en ambas alas. El jugador de banda derecha desborda un cono en velocidad y tira el pase raso tenso cruzado hacia el segundo palo, donde el ala opuesta entra en diagonal sincronizada para empujar al primer toque. Alternar ambos lados.",
    "claves": [
      "Temporizar la entrada para no pasarse del segundo palo",
      "Pase fuerte por detrás de la línea de achique del arquero",
      "Asegurar el contacto con cara interna hacia el arco"
    ],
    "varianteFacil": "Trabajar sin arquero o con arquero sobre la línea.",
    "varianteDificil": "Sumar defensor que persigue la diagonal para obligar a cambiar de ritmo.",
    "diagrama": {
      "tipoCancha": "media",
      "conos": [{ "x": 54, "y": 76 }],
      "jugadores": [
        { "x": 24, "y": 78, "equipo": "A", "etiqueta": "1" },
        { "x": 24, "y": 22, "equipo": "A", "etiqueta": "2" },
        { "x": 92, "y": 50, "equipo": "arquero", "etiqueta": "AR" }
      ],
      "pelotas": [{ "x": 29, "y": 78 }],
      "flechas": [
        { "x1": 28, "y1": 78, "x2": 70, "y2": 74, "tipo": "conduccion" },
        { "x1": 28, "y1": 24, "x2": 78, "y2": 36, "tipo": "movimiento" },
        { "x1": 72, "y1": 72, "x2": 79, "y2": 40, "tipo": "pase" },
        { "x1": 81, "y1": 38, "x2": 93, "y2": 46, "tipo": "remate" }
      ]
    }
  },
  {
    "id": "fut-de-puntin-borde-6m",
    "seccion": "futsal",
    "titulo": "Control de suela en 6 metros y remate de puntín",
    "modalidades": ["Futsal"],
    "categorias": ["Juveniles", "Adultos"],
    "objetivo": "Definición",
    "duracionMin": 15,
    "jugadoresMin": 5,
    "jugadoresMax": 12,
    "materiales": ["Pelotas", "Conos", "Arcos"],
    "descripcion": "Desde una estación central se filtran pases al atacante que se perfila entre dos conos en el borde del área de 6 metros. Debe orientar el primer control con la suela hacia un costado y sacar un remate rápido de puntín (sin armado largo) antes de que el arquero cierre el ángulo.",
    "claves": [
      "El puntín sorprende porque no avisa al arquero con recorrido de pierna",
      "Primer toque hacia adelante preparando el golpe inmediato",
      "Buscar los ángulos bajos o primer palo"
    ],
    "varianteFacil": "Permitir tres toques y remate con cualquier superficie.",
    "varianteDificil": "El pasador señala con la mano derecha/izquierda el palo obligado mientras viaja el balón.",
    "diagrama": {
      "tipoCancha": "media",
      "conos": [{ "x": 60, "y": 40 }, { "x": 60, "y": 60 }],
      "jugadores": [
        { "x": 22, "y": 50, "equipo": "A", "etiqueta": "P" },
        { "x": 52, "y": 50, "equipo": "A", "etiqueta": "1" },
        { "x": 92, "y": 50, "equipo": "arquero", "etiqueta": "AR" }
      ],
      "pelotas": [{ "x": 27, "y": 50 }],
      "flechas": [
        { "x1": 27, "y1": 50, "x2": 49, "y2": 50, "tipo": "pase" },
        { "x1": 54, "y1": 49, "x2": 66, "y2": 36, "tipo": "conduccion" },
        { "x1": 68, "y1": 37, "x2": 91, "y2": 47, "tipo": "remate" }
      ]
    }
  },
  {
    "id": "fut-tt-transicion-3v2-2v1",
    "seccion": "futsal",
    "titulo": "Transición continua 3 vs 2 a 2 vs 1 (ida y vuelta)",
    "modalidades": ["Futsal"],
    "categorias": ["Juveniles", "Adultos"],
    "objetivo": "Transiciones/Táctica",
    "duracionMin": 20,
    "jugadoresMin": 8,
    "jugadoresMax": 14,
    "materiales": ["Pelotas", "Arcos", "Pecheras"],
    "descripcion": "Ataque 3 vs 2 hacia un arco. Apenas termina la acción, los 2 defensores reciben inmediatamente una nueva pelota de su arquero y lanzan un contragolpe 2 vs 1 contra el último atacante que remató o perdió el balón.",
    "claves": [
      "Cambio mental instantáneo al finalizar cada acción",
      "En el 3 vs 2, estirar al máximo las dos bandas",
      "Repliegue a sprint máximo del jugador que queda defendiendo el 2 vs 1"
    ],
    "varianteFacil": "Dar 2 segundos de respiro entre la finalización y la salida del arquero.",
    "varianteDificil": "Reloj de 7 segundos máximos para definir cada transición.",
    "diagrama": {
      "tipoCancha": "completa",
      "jugadores": [
        { "x": 8, "y": 50, "equipo": "arquero", "etiqueta": "AR" },
        { "x": 92, "y": 50, "equipo": "arquero", "etiqueta": "AR" },
        { "x": 34, "y": 24, "equipo": "A", "etiqueta": "A1" },
        { "x": 38, "y": 50, "equipo": "A", "etiqueta": "A2" },
        { "x": 34, "y": 76, "equipo": "A", "etiqueta": "A3" },
        { "x": 66, "y": 38, "equipo": "B", "etiqueta": "B1" },
        { "x": 66, "y": 62, "equipo": "B", "etiqueta": "B2" }
      ],
      "pelotas": [{ "x": 42, "y": 50 }],
      "flechas": [
        { "x1": 42, "y1": 50, "x2": 62, "y2": 26, "tipo": "pase" },
        { "x1": 36, "y1": 24, "x2": 64, "y2": 24, "tipo": "movimiento" },
        { "x1": 66, "y1": 62, "x2": 42, "y2": 64, "tipo": "movimiento" }
      ]
    }
  },
  {
    "id": "fut-tt-basculacion-rombo",
    "seccion": "futsal",
    "titulo": "Basculación defensiva en rombo (1-2-1)",
    "modalidades": ["Futsal"],
    "categorias": ["Juveniles", "Adultos"],
    "objetivo": "Transiciones/Táctica",
    "duracionMin": 20,
    "jugadoresMin": 8,
    "jugadoresMax": 12,
    "materiales": ["Pelotas", "Conos", "Arcos", "Pecheras"],
    "descripcion": "En media cancha, 4 atacantes mueven el balón buscando filtrar al pívot o rematar exterior, mientras 4 defensores en rombo (cierre, dos alas y punta) basculan en bloque: el ala del lado del balón acosa, el ala opuesta cierra el eje interior y el cierre protege la espalda.",
    "claves": [
      "Cerrar siempre la línea de pase interior al pívot",
      "El cierre comanda a los compañeros con voz clara",
      "Distancias compactas de 5-6 metros entre líneas"
    ],
    "varianteFacil": "Los atacantes circulan solo por perímetro sin rematar durante 4 minutos.",
    "varianteDificil": "4 vs 4 real con contraataque habilitado hacia el arco contrario al recuperar.",
    "diagrama": {
      "tipoCancha": "media",
      "jugadores": [
        { "x": 24, "y": 50, "equipo": "A", "etiqueta": "C" },
        { "x": 38, "y": 18, "equipo": "A", "etiqueta": "A1" },
        { "x": 38, "y": 82, "equipo": "A", "etiqueta": "A2" },
        { "x": 70, "y": 50, "equipo": "A", "etiqueta": "PV" },
        { "x": 46, "y": 32, "equipo": "B", "etiqueta": "D1" },
        { "x": 58, "y": 46, "equipo": "B", "etiqueta": "D2" },
        { "x": 62, "y": 64, "equipo": "B", "etiqueta": "D3" },
        { "x": 76, "y": 52, "equipo": "B", "etiqueta": "D4" },
        { "x": 92, "y": 50, "equipo": "arquero", "etiqueta": "AR" }
      ],
      "pelotas": [{ "x": 40, "y": 22 }],
      "flechas": [
        { "x1": 46, "y1": 32, "x2": 41, "y2": 24, "tipo": "movimiento" },
        { "x1": 58, "y1": 46, "x2": 52, "y2": 38, "tipo": "movimiento" },
        { "x1": 62, "y1": 64, "x2": 58, "y2": 52, "tipo": "movimiento" }
      ]
    }
  },
  {
    "id": "fut-tt-rotacion-4-0",
    "seccion": "futsal",
    "titulo": "Rotación de futsal en sistema 4-0 (cortes y bloqueos)",
    "modalidades": ["Futsal"],
    "categorias": ["Juveniles", "Adultos"],
    "objetivo": "Transiciones/Táctica",
    "duracionMin": 20,
    "jugadoresMin": 8,
    "jugadoresMax": 12,
    "materiales": ["Pelotas", "Conos", "Arcos", "Pecheras"],
    "descripcion": "Los 4 jugadores de campo se alinean en media cancha en sistema 4-0. Tras cada pase paralelo o diagonal, el pasador corta por el eje arrastrando marca hacia el arco mientras los compañeros rotan ocupando el espacio vacío detrás para recibir de cara y atacar la espalda defensiva.",
    "claves": [
      "Timing exacto: nadie ocupa un espacio antes de que se libere",
      "Acelerar el corte hacia adentro para generar duda entre cambio de marca o persecución",
      "Mantener siempre un jugador de equilibrio en cobertura"
    ],
    "varianteFacil": "Mecanizar la rotación 4 vs 0 con conos antes de introducir oposición.",
    "varianteDificil": "Defensa real 4 vs 4 en presión alta forzando lecturas de puerta atrás.",
    "diagrama": {
      "tipoCancha": "media",
      "jugadores": [
        { "x": 28, "y": 24, "equipo": "A", "etiqueta": "1" },
        { "x": 28, "y": 44, "equipo": "A", "etiqueta": "2" },
        { "x": 28, "y": 64, "equipo": "A", "etiqueta": "3" },
        { "x": 28, "y": 82, "equipo": "A", "etiqueta": "4" },
        { "x": 54, "y": 32, "equipo": "B", "etiqueta": "D1" },
        { "x": 54, "y": 54, "equipo": "B", "etiqueta": "D2" },
        { "x": 54, "y": 74, "equipo": "B", "etiqueta": "D3" },
        { "x": 92, "y": 50, "equipo": "arquero", "etiqueta": "AR" }
      ],
      "pelotas": [{ "x": 32, "y": 44 }],
      "flechas": [
        { "x1": 33, "y1": 44, "x2": 30, "y2": 28, "tipo": "pase" },
        { "x1": 30, "y1": 44, "x2": 66, "y2": 42, "tipo": "movimiento" },
        { "x1": 30, "y1": 64, "x2": 30, "y2": 46, "tipo": "movimiento" }
      ]
    }
  },
  {
    "id": "fut-tt-salida-arquero-jugador",
    "seccion": "futsal",
    "titulo": "Salida de presión 4 vs 3 con arquero jugador",
    "modalidades": ["Futsal"],
    "categorias": ["Adultos"],
    "objetivo": "Transiciones/Táctica",
    "duracionMin": 20,
    "jugadoresMin": 8,
    "jugadoresMax": 12,
    "materiales": ["Pelotas", "Conos", "Arcos", "Pecheras"],
    "descripcion": "El equipo que sale (arquero + 3 jugadores) enfrenta presión alta de 3 rivales en campo propio. Deben romper la primera línea aprovechando el 4 vs 3 con el arquero, fijando un rival en conducción y atacando el lado débil antes de los 4 segundos reglamentarios.",
    "claves": [
      "El arquero ofrece línea limpia de seguridad y acelera el cambio de orientación",
      "Atraer marca antes de soltar el balón al hombre libre",
      "Respetar los 4 segundos y la regla de no devolución en campo propio"
    ],
    "varianteFacil": "Sin límite de 4 segundos para el arquero durante los primeros 5 minutos.",
    "varianteDificil": "Reglamento oficial AFA/FIFA estricto y gol libre si la presión roba.",
    "diagrama": {
      "tipoCancha": "completa",
      "zonas": [{ "x": 6, "y": 8, "w": 44, "h": 84 }],
      "jugadores": [
        { "x": 12, "y": 50, "equipo": "arquero", "etiqueta": "AR" },
        { "x": 24, "y": 24, "equipo": "A", "etiqueta": "A1" },
        { "x": 24, "y": 76, "equipo": "A", "etiqueta": "A2" },
        { "x": 42, "y": 50, "equipo": "A", "etiqueta": "A3" },
        { "x": 32, "y": 32, "equipo": "B", "etiqueta": "B1" },
        { "x": 34, "y": 64, "equipo": "B", "etiqueta": "B2" },
        { "x": 46, "y": 46, "equipo": "B", "etiqueta": "B3" }
      ],
      "pelotas": [{ "x": 16, "y": 50 }],
      "flechas": [
        { "x1": 16, "y1": 50, "x2": 23, "y2": 72, "tipo": "pase" },
        { "x1": 26, "y1": 74, "x2": 48, "y2": 72, "tipo": "conduccion" },
        { "x1": 42, "y1": 50, "x2": 56, "y2": 36, "tipo": "movimiento" }
      ]
    }
  },
  {
    "id": "fut-tt-presion-5seg",
    "seccion": "futsal",
    "titulo": "Presión tras pérdida 5 segundos en cancha rival",
    "modalidades": ["Futsal"],
    "categorias": ["Juveniles", "Adultos"],
    "objetivo": "Transiciones/Táctica",
    "duracionMin": 20,
    "jugadoresMin": 8,
    "jugadoresMax": 12,
    "materiales": ["Pelotas", "Conos", "Arcos", "Pecheras"],
    "descripcion": "Partido 4 vs 4 + arqueros. Si un equipo pierde la pelota en campo rival y logra recuperarla dentro de los primeros 5 segundos sin que el oponente cruce mitad de cancha, cualquier gol en esa jugada vale doble.",
    "claves": [
      "Acosar al poseedor en el segundo cero para evitar el giro",
      "Cortar las líneas de pase cortas cerrando el centro",
      "Si superan los 5 segundos, repliegue total inmediato"
    ],
    "varianteFacil": "Ampliar el margen de presión bonificada a 7 segundos.",
    "varianteDificil": "Si el rival rompe la presión y cruza mitad de cancha en menos de 4 segundos, su gol vale doble.",
    "diagrama": {
      "tipoCancha": "completa",
      "zonas": [{ "x": 50, "y": 8, "w": 44, "h": 84 }],
      "jugadores": [
        { "x": 8, "y": 50, "equipo": "arquero", "etiqueta": "AR" },
        { "x": 92, "y": 50, "equipo": "arquero", "etiqueta": "AR" },
        { "x": 66, "y": 30, "equipo": "A", "etiqueta": "A1" },
        { "x": 60, "y": 54, "equipo": "A", "etiqueta": "A2" },
        { "x": 72, "y": 70, "equipo": "A", "etiqueta": "A3" },
        { "x": 78, "y": 38, "equipo": "B", "etiqueta": "B1" },
        { "x": 70, "y": 54, "equipo": "B", "etiqueta": "B2" },
        { "x": 80, "y": 70, "equipo": "B", "etiqueta": "B3" }
      ],
      "pelotas": [{ "x": 76, "y": 40 }],
      "flechas": [
        { "x1": 66, "y1": 30, "x2": 75, "y2": 37, "tipo": "movimiento" },
        { "x1": 60, "y1": 54, "x2": 68, "y2": 53, "tipo": "movimiento" }
      ]
    }
  },
  {
    "id": "fut-jp-corner-cortina",
    "seccion": "futsal",
    "titulo": "Pelota parada futsal: Córner con cortina al cierre",
    "modalidades": ["Futsal"],
    "categorias": ["Juveniles", "Adultos"],
    "objetivo": "Jugadas preparadas",
    "duracionMin": 15,
    "jugadoresMin": 6,
    "jugadoresMax": 12,
    "materiales": ["Pelotas", "Conos", "Arcos", "Pecheras"],
    "descripcion": "Córner ejecutado dentro de los 4 segundos oficiales. Dos atacantes en el borde del área cruzan carreras realizando una cortina limpia sobre el marcador del cierre, que llega lanzado al punto de doble penal (10 m) para rematar de volea o raso al primer toque.",
    "claves": [
      "Ejecutar rápido respetando el conteo de 4 segundos del árbitro",
      "Cortina firme sin mover los pies ni extender los brazos",
      "El bloqueador gira inmediatamente hacia el segundo palo buscando el desvío"
    ],
    "varianteFacil": "Practicar el timing de la cortina y el remate sin marca activa.",
    "varianteDificil": "Defensa mixta real (1 en zona + 3 al hombre) y salida de contra si rechazan.",
    "diagrama": {
      "tipoCancha": "media",
      "jugadores": [
        { "x": 93, "y": 14, "equipo": "A", "etiqueta": "C" },
        { "x": 72, "y": 44, "equipo": "A", "etiqueta": "B" },
        { "x": 44, "y": 52, "equipo": "A", "etiqueta": "R" },
        { "x": 76, "y": 70, "equipo": "A", "etiqueta": "2P" },
        { "x": 66, "y": 48, "equipo": "B", "etiqueta": "D1" },
        { "x": 78, "y": 60, "equipo": "B", "etiqueta": "D2" },
        { "x": 92, "y": 50, "equipo": "arquero", "etiqueta": "AR" }
      ],
      "pelotas": [{ "x": 90, "y": 18 }],
      "flechas": [
        { "x1": 46, "y1": 52, "x2": 62, "y2": 48, "tipo": "movimiento" },
        { "x1": 89, "y1": 20, "x2": 64, "y2": 46, "tipo": "pase" },
        { "x1": 65, "y1": 48, "x2": 91, "y2": 52, "tipo": "remate" },
        { "x1": 76, "y1": 70, "x2": 84, "y2": 60, "tipo": "movimiento" }
      ]
    }
  },
  {
    "id": "fut-jp-lateral-falsa-pisada",
    "seccion": "futsal",
    "titulo": "Pelota parada futsal: Lateral con falsa pisada al pívot",
    "modalidades": ["Futsal"],
    "categorias": ["Juveniles", "Adultos"],
    "objetivo": "Jugadas preparadas",
    "duracionMin": 15,
    "jugadoresMin": 6,
    "jugadoresMax": 12,
    "materiales": ["Pelotas", "Conos", "Arcos", "Pecheras"],
    "descripcion": "Lateral en ataque (a 8 metros del fondo). Un compañero se acerca en falso apoyo para pisar y dejar pasar la pelota hacia el pívot clavado en el borde de 6 metros, o bien recibir y filtrar al segundo palo donde entra el ejecutante tras sacar.",
    "claves": [
      "Pie de apoyo bien plantado fuera de la línea en el saque de futsal",
      "El distractor debe vender el control para fijar al defensor",
      "Atacar el segundo palo apenas sale la pelota de la banda"
    ],
    "varianteFacil": "Trabajar solo la opción directa al pívot y descarga de cara.",
    "varianteDificil": "Lectura real 4 vs 4: si el defensor sigue al pívot, el distractor gira y remata.",
    "diagrama": {
      "tipoCancha": "media",
      "jugadores": [
        { "x": 60, "y": 90, "equipo": "A", "etiqueta": "S" },
        { "x": 62, "y": 66, "equipo": "A", "etiqueta": "2" },
        { "x": 74, "y": 46, "equipo": "A", "etiqueta": "PV" },
        { "x": 46, "y": 30, "equipo": "A", "etiqueta": "3" },
        { "x": 68, "y": 62, "equipo": "B", "etiqueta": "D1" },
        { "x": 80, "y": 46, "equipo": "B", "etiqueta": "D2" },
        { "x": 92, "y": 50, "equipo": "arquero", "etiqueta": "AR" }
      ],
      "pelotas": [{ "x": 60, "y": 84 }],
      "flechas": [
        { "x1": 60, "y1": 83, "x2": 72, "y2": 50, "tipo": "pase" },
        { "x1": 48, "y1": 32, "x2": 78, "y2": 32, "tipo": "movimiento" },
        { "x1": 74, "y1": 45, "x2": 78, "y2": 35, "tipo": "pase" },
        { "x1": 80, "y1": 34, "x2": 91, "y2": 46, "tipo": "remate" }
      ]
    }
  },
  {
    "id": "fut-jl-futbol-tenis",
    "seccion": "futsal",
    "titulo": "Fútbol tenis futsal de cierre",
    "modalidades": ["Futsal"],
    "categorias": ["Juveniles", "Adultos"],
    "objetivo": "Juegos lúdicos",
    "duracionMin": 10,
    "jugadoresMin": 4,
    "jugadoresMax": 12,
    "materiales": ["Pelotas", "Conos"],
    "descripcion": "Cancha dividida de 10x6 m con línea de conos. Parejas o tríos a 11 puntos con balón de futsal (1 pique máximo y hasta 3 toques por equipo). Cierre ideal para bajar pulsaciones trabajando sensibilidad, toque fino y clima de grupo.",
    "claves": [
      "Primer toque controlado para armar el remate al segundo o tercer toque",
      "Comunicación constante entre compañeros",
      "Buscar los ángulos cortos cerca de la red de conos"
    ],
    "varianteFacil": "Permitir hasta 2 piques por lado.",
    "varianteDificil": "Todo de aire sin pique o máximo 2 toques por equipo.",
    "diagrama": {
      "tipoCancha": "completa",
      "zonas": [
        { "x": 18, "y": 20, "w": 32, "h": 60 },
        { "x": 50, "y": 20, "w": 32, "h": 60 }
      ],
      "conos": [
        { "x": 50, "y": 20 }, { "x": 50, "y": 35 }, { "x": 50, "y": 50 },
        { "x": 50, "y": 65 }, { "x": 50, "y": 80 }
      ],
      "jugadores": [
        { "x": 32, "y": 36, "equipo": "A", "etiqueta": "A1" },
        { "x": 32, "y": 64, "equipo": "A", "etiqueta": "A2" },
        { "x": 68, "y": 36, "equipo": "B", "etiqueta": "B1" },
        { "x": 68, "y": 64, "equipo": "B", "etiqueta": "B2" }
      ],
      "pelotas": [{ "x": 36, "y": 38 }],
      "flechas": [
        { "x1": 37, "y1": 39, "x2": 66, "y2": 62, "tipo": "pase" }
      ]
    }
  },
  {
    "id": "f5i-mov-pasar-y-picar",
    "seccion": "f5-infantiles",
    "titulo": "Juego: Toco por el piso, me muestro y rompo al vacío",
    "modalidades": ["Fútbol 5"],
    "categorias": ["Infantiles"],
    "objetivo": "Juego por el piso y Movimientos",
    "duracionMin": 18,
    "jugadoresMin": 6,
    "jugadoresMax": 12,
    "materiales": ["Pelotas", "Arcos", "Pecheras"],
    "descripcion": "Partido real 4 vs 4 (o 3 vs 3 + arqueros) con dos reglas de juego: la pelota SIEMPRE va por el piso y el jugador que da un pase NO puede quedarse quieto mirando; debe picar inmediatamente a un espacio vacío o abrir línea de apoyo. Así los chicos entienden que moverse sin pelota crea huecos y hace divertido tocar por abajo.",
    "claves": [
      "Nunca mirar mi pase quieto: toco y me muevo a un lugar libre",
      "La pelota por el piso viaja más rápido que cualquier defensor corriendo",
      "Premiar con gol doble cada anotación tras un pase y desmarque"
    ],
    "varianteFacil": "Sumar 1 comodín que siempre juega con el equipo en posesión para facilitar las paredes.",
    "varianteDificil": "Si un jugador recibe y da más de 3 toques quieto, pierde la pelota (fomenta juego dinámico).",
    "diagrama": {
      "tipoCancha": "completa",
      "jugadores": [
        { "x": 8, "y": 50, "equipo": "arquero", "etiqueta": "AR" },
        { "x": 92, "y": 50, "equipo": "arquero", "etiqueta": "AR" },
        { "x": 28, "y": 52, "equipo": "A", "etiqueta": "1", "perfil": -25 },
        { "x": 48, "y": 24, "equipo": "A", "etiqueta": "2", "perfil": 125 },
        { "x": 54, "y": 76, "equipo": "A", "etiqueta": "3", "perfil": -30 },
        { "x": 42, "y": 42, "equipo": "B", "etiqueta": "D1" },
        { "x": 64, "y": 56, "equipo": "B", "etiqueta": "D2" }
      ],
      "pelotas": [{ "x": 32, "y": 50 }],
      "flechas": [
        { "x1": 33, "y1": 49, "x2": 46, "y2": 28, "tipo": "pase" },
        { "x1": 30, "y1": 52, "x2": 72, "y2": 36, "tipo": "movimiento" },
        { "x1": 50, "y1": 27, "x2": 54, "y2": 72, "tipo": "pase" },
        { "x1": 56, "y1": 74, "x2": 73, "y2": 39, "tipo": "pase" }
      ]
    },
    "animacion": {
      "pasos": [
        {
          "titulo": "1. El 1 toca raso al 2 por el piso y NO se queda quieto",
          "duracionMs": 1400,
          "jugadores": { "1": { "x": 34, "y": 48, "perfil": -15 }, "2": { "x": 48, "y": 24, "perfil": 115 }, "D1": { "x": 44, "y": 34 } },
          "pelota": { "x": 47, "y": 27 }
        },
        {
          "titulo": "2. El 1 rompe al vacío por la espalda de D1 mientras el 2 se perfila abierto",
          "duracionMs": 1500,
          "jugadores": { "1": { "x": 66, "y": 36, "perfil": 10 }, "2": { "x": 50, "y": 25, "perfil": 75 }, "3": { "x": 58, "y": 74, "perfil": -35 }, "D1": { "x": 50, "y": 36 } },
          "pelota": { "x": 51, "y": 28 }
        },
        {
          "titulo": "3. El 2 cambia de frente raso al 3, que llega perfilado mirando el arco",
          "duracionMs": 1400,
          "jugadores": { "1": { "x": 76, "y": 36, "perfil": 20 }, "3": { "x": 60, "y": 72, "perfil": -45 }, "D2": { "x": 66, "y": 62 } },
          "pelota": { "x": 59, "y": 70 }
        },
        {
          "titulo": "4. Pase filtrado por el piso al 1 que picó al espacio libre y gol",
          "duracionMs": 1400,
          "jugadores": { "1": { "x": 80, "y": 38, "perfil": 22 }, "AR": { "x": 91, "y": 45 } },
          "pelota": { "x": 96, "y": 46 }
        }
      ]
    }
  },
  {
    "id": "f5i-mov-salir-de-la-sombra",
    "seccion": "f5-infantiles",
    "titulo": "Juego: Salir de la sombra del rival para mostrarse",
    "modalidades": ["Fútbol 5"],
    "categorias": ["Infantiles"],
    "objetivo": "Juego por el piso y Movimientos",
    "duracionMin": 18,
    "jugadoresMin": 6,
    "jugadoresMax": 12,
    "materiales": ["Pelotas", "Conos", "Arcos", "Pecheras"],
    "descripcion": "Partido condicionado 3 vs 3 + arqueros (o 4 vs 4). El gran secreto para jugar todo por el piso es NO esconderse detrás de un rival. Cuando un compañero tiene la pelota, los demás deben moverse en diagonal hasta salir de la 'sombra' del defensor y hacer contacto visual limpio. Si la pelota se levanta por encima de la rodilla, cambia la posesión.",
    "claves": [
      "Mirar si hay un rival entre la pelota y yo: si lo hay, me corro 2 metros al costado",
      "Pedir la pelota abriendo los brazos y nombrando al compañero",
      "Dar el pase tenso y raso apenas el compañero limpia su línea de pase"
    ],
    "varianteFacil": "Jugar en cancha un poco más ancha para que sea más fácil ver los callejones libres.",
    "varianteDificil": "Agregar un defensor extra en superioridad defensiva momentánea o limitar a 2 toques.",
    "diagrama": {
      "tipoCancha": "completa",
      "jugadores": [
        { "x": 8, "y": 50, "equipo": "arquero", "etiqueta": "AR" },
        { "x": 92, "y": 50, "equipo": "arquero", "etiqueta": "AR" },
        { "x": 24, "y": 50, "equipo": "A", "etiqueta": "1", "perfil": 0 },
        { "x": 54, "y": 50, "equipo": "A", "etiqueta": "2", "perfil": 180 },
        { "x": 66, "y": 26, "equipo": "A", "etiqueta": "3", "perfil": 150 },
        { "x": 40, "y": 50, "equipo": "B", "etiqueta": "D1" },
        { "x": 58, "y": 32, "equipo": "B", "etiqueta": "D2" }
      ],
      "pelotas": [{ "x": 29, "y": 50 }],
      "flechas": [
        { "x1": 54, "y1": 50, "x2": 46, "y2": 76, "tipo": "movimiento" },
        { "x1": 29, "y1": 51, "x2": 45, "y2": 74, "tipo": "pase" },
        { "x1": 66, "y1": 26, "x2": 74, "y2": 48, "tipo": "movimiento" },
        { "x1": 48, "y1": 74, "x2": 72, "y2": 50, "tipo": "pase" }
      ]
    },
    "animacion": {
      "pasos": [
        {
          "titulo": "1. Problema: el 2 está escondido detrás de la sombra de D1 (no hay pase)",
          "duracionMs": 1300,
          "jugadores": { "1": { "x": 24, "y": 50, "perfil": 10 }, "2": { "x": 54, "y": 50, "perfil": 160 } },
          "pelota": { "x": 29, "y": 50 }
        },
        {
          "titulo": "2. Solución: el 2 se mueve en diagonal saliendo de la sombra hacia la banda",
          "duracionMs": 1500,
          "jugadores": { "2": { "x": 46, "y": 76, "perfil": -30 }, "D1": { "x": 41, "y": 56 } },
          "pelota": { "x": 29, "y": 51 }
        },
        {
          "titulo": "3. Línea limpia: el 1 filtra pase por el piso y el 3 se desprende de D2",
          "duracionMs": 1500,
          "jugadores": { "2": { "x": 47, "y": 75, "perfil": -25 }, "3": { "x": 74, "y": 48, "perfil": 25 }, "D2": { "x": 64, "y": 38 } },
          "pelota": { "x": 47, "y": 73 }
        },
        {
          "titulo": "4. El 2 controla perfilado y mete pase raso al 3 para definir mano a mano",
          "duracionMs": 1500,
          "jugadores": { "3": { "x": 78, "y": 49, "perfil": 5 } },
          "pelota": { "x": 95, "y": 49 }
        }
      ]
    }
  },
  {
    "id": "f5i-mov-perfil-abierto",
    "seccion": "f5-infantiles",
    "titulo": "Juego del cuerpo abierto (perfilarse para ver toda la cancha)",
    "modalidades": ["Fútbol 5"],
    "categorias": ["Infantiles"],
    "objetivo": "Juego por el piso y Movimientos",
    "duracionMin": 16,
    "jugadoresMin": 6,
    "jugadoresMax": 12,
    "materiales": ["Pelotas", "Conos", "Arcos", "Pecheras"],
    "descripcion": "Partido 4 vs 4 con una consigna clara sobre el perfilamiento: al recibir cerca de las bandas, el jugador debe orientar su espalda hacia la línea lateral ('cuerpo abierto') para ver al mismo tiempo al compañero que pasa, al rival y al arco contrario. Recibe con el pie más alejado de la pelota para salir jugando hacia adelante en un solo control.",
    "claves": [
      "Nunca recibir de espaldas al arco rival si no tengo un defensor pegado",
      "Espalda a la raya lateral = veo toda la cancha como una pantalla de cine",
      "Dejar pasar la pelota hasta el pie alejado para ganar 1 segundo al rival"
    ],
    "varianteFacil": "Hacer 3 minutos de juego con 1 comodín que refuerza la salida por banda antes del 4 vs 4 libre.",
    "varianteDificil": "El gol vale doble si el jugador que asiste o define realizó un control orientado hacia adelante sin frenarse.",
    "diagrama": {
      "tipoCancha": "completa",
      "jugadores": [
        { "x": 8, "y": 50, "equipo": "arquero", "etiqueta": "AR" },
        { "x": 92, "y": 50, "equipo": "arquero", "etiqueta": "AR" },
        { "x": 26, "y": 54, "equipo": "A", "etiqueta": "1", "perfil": 35 },
        { "x": 48, "y": 82, "equipo": "A", "etiqueta": "2", "perfil": -45 },
        { "x": 66, "y": 34, "equipo": "A", "etiqueta": "3", "perfil": 25 },
        { "x": 44, "y": 62, "equipo": "B", "etiqueta": "D1" },
        { "x": 62, "y": 48, "equipo": "B", "etiqueta": "D2" }
      ],
      "pelotas": [{ "x": 30, "y": 57 }],
      "flechas": [
        { "x1": 31, "y1": 58, "x2": 47, "y2": 80, "tipo": "pase" },
        { "x1": 49, "y1": 81, "x2": 62, "y2": 72, "tipo": "conduccion" },
        { "x1": 64, "y1": 70, "x2": 74, "y2": 38, "tipo": "pase" },
        { "x1": 76, "y1": 37, "x2": 92, "y2": 47, "tipo": "remate" }
      ]
    },
    "animacion": {
      "pasos": [
        {
          "titulo": "1. El 2 abre su cuerpo (espalda a la raya) mirando toda la cancha antes del pase",
          "duracionMs": 1400,
          "jugadores": { "2": { "x": 48, "y": 82, "perfil": -35 }, "D1": { "x": 46, "y": 66 } },
          "pelota": { "x": 48, "y": 79 }
        },
        {
          "titulo": "2. Recibe con pie alejado hacia adelante y deja atrás a D1 en un solo toque",
          "duracionMs": 1500,
          "jugadores": { "2": { "x": 62, "y": 70, "perfil": -35 }, "D1": { "x": 52, "y": 72 }, "3": { "x": 74, "y": 34, "perfil": 20 } },
          "pelota": { "x": 63, "y": 67 }
        },
        {
          "titulo": "3. Con toda la cancha de frente, filtra diagonal por el piso al 3",
          "duracionMs": 1300,
          "jugadores": { "3": { "x": 76, "y": 36, "perfil": 20 }, "D2": { "x": 68, "y": 48 } },
          "pelota": { "x": 76, "y": 38 }
        },
        {
          "titulo": "4. El 3 define cruzado por abajo aprovechando la ventaja ganada en el control",
          "duracionMs": 1200,
          "jugadores": { "AR": { "x": 91, "y": 46 } },
          "pelota": { "x": 96, "y": 52 }
        }
      ]
    }
  },
  {
    "id": "f5i-mov-tercer-hombre",
    "seccion": "f5-infantiles",
    "titulo": "Juego del tercer hombre (prohibido devolver al mismo)",
    "modalidades": ["Fútbol 5"],
    "categorias": ["Infantiles"],
    "objetivo": "Juego por el piso y Movimientos",
    "duracionMin": 18,
    "jugadoresMin": 6,
    "jugadoresMax": 12,
    "materiales": ["Pelotas", "Arcos", "Pecheras"],
    "descripcion": "Partido 4 vs 4 con una regla mágica que obliga a que TODOS se muevan: no se puede devolver la pelota al mismo compañero que te la dio (salvo el arquero). Si el 1 pasa al 2, el 3 DEBE leer la jugada rápido y aparecer de frente para recibir la descarga de cara del 2. Enseña el concepto del 'tercer hombre' jugando y pensando rápido.",
    "claves": [
      "El que NO participa del primer pase es el más importante: debe aparecer libre",
      "El 2 amortigua suave de cara para que el 3 llegue lanzado de frente al arco",
      "Jugar siempre raso y rápido para desarmar marcas personales"
    ],
    "varianteFacil": "Permitir 1 pared libre por ataque antes de activar la regla del tercer hombre.",
    "varianteDificil": "Exigir que la descarga del segundo jugador (apoyo) sea obligatoriamente a 1 toque.",
    "diagrama": {
      "tipoCancha": "completa",
      "jugadores": [
        { "x": 8, "y": 50, "equipo": "arquero", "etiqueta": "AR" },
        { "x": 92, "y": 50, "equipo": "arquero", "etiqueta": "AR" },
        { "x": 26, "y": 72, "equipo": "A", "etiqueta": "1", "perfil": -25 },
        { "x": 62, "y": 46, "equipo": "A", "etiqueta": "2", "perfil": 165 },
        { "x": 38, "y": 24, "equipo": "A", "etiqueta": "3", "perfil": 25 },
        { "x": 46, "y": 56, "equipo": "B", "etiqueta": "D1" },
        { "x": 68, "y": 46, "equipo": "B", "etiqueta": "D2" }
      ],
      "pelotas": [{ "x": 30, "y": 69 }],
      "flechas": [
        { "x1": 31, "y1": 68, "x2": 58, "y2": 48, "tipo": "pase" },
        { "x1": 40, "y1": 26, "x2": 58, "y2": 32, "tipo": "movimiento" },
        { "x1": 60, "y1": 46, "x2": 58, "y2": 34, "tipo": "pase" },
        { "x1": 60, "y1": 33, "x2": 76, "y2": 70, "tipo": "pase" }
      ]
    },
    "animacion": {
      "pasos": [
        {
          "titulo": "1. El 1 filtra pase firme por el piso al 2 (que aguanta de espaldas)",
          "duracionMs": 1300,
          "jugadores": { "2": { "x": 62, "y": 46, "perfil": 160 }, "3": { "x": 48, "y": 28, "perfil": 20 } },
          "pelota": { "x": 60, "y": 46 }
        },
        {
          "titulo": "2. El 3 (tercer hombre) lee la jugada y pica lanzado a espaldas de D1",
          "duracionMs": 1400,
          "jugadores": { "3": { "x": 58, "y": 33, "perfil": 15 }, "1": { "x": 52, "y": 74, "perfil": -10 }, "D1": { "x": 52, "y": 52 } },
          "pelota": { "x": 59, "y": 35 }
        },
        {
          "titulo": "3. El 2 toca de cara al primer toque para el 3 que ya viene de frente",
          "duracionMs": 1300,
          "jugadores": { "3": { "x": 66, "y": 34, "perfil": 30 }, "1": { "x": 74, "y": 72, "perfil": -25 } },
          "pelota": { "x": 68, "y": 36 }
        },
        {
          "titulo": "4. El 3 abre raso hacia el 1 que llegó libre por el lado débil para definir",
          "duracionMs": 1500,
          "jugadores": { "1": { "x": 78, "y": 68, "perfil": -20 }, "AR": { "x": 92, "y": 54 } },
          "pelota": { "x": 96, "y": 52 }
        }
      ]
    }
  },
  {
    "id": "f5i-mov-arrastrar-y-ocupar",
    "seccion": "f5-infantiles",
    "titulo": "Juego: Arrastro mi marca y libero la autopista",
    "modalidades": ["Fútbol 5"],
    "categorias": ["Infantiles"],
    "objetivo": "Juego por el piso y Movimientos",
    "duracionMin": 16,
    "jugadoresMin": 6,
    "jugadoresMax": 12,
    "materiales": ["Pelotas", "Conos", "Arcos", "Pecheras"],
    "descripcion": "Partido 4 vs 4 con un pasillo central marcado con 4 tortugas suaves ('la autopista'). Enseña a los chicos para dónde moverse cuando NO van a recibir la pelota: un compañero cruza rápido llevándose a su marcador fuera del centro para que otro aparezca en la autopista central y reciba limpio por el piso.",
    "claves": [
      "Moverse para ayudar a un compañero vale tanto como hacer un gol",
      "Acelerar el arrastre mirando al compañero que tiene la pelota para engañar al rival",
      "Quien ocupa la autopista central entra frenando y perfilado al arco"
    ],
    "varianteFacil": "Permitir que el jugador en la autopista tenga 2 segundos libres sin marca al recibir.",
    "varianteDificil": "El gol vale doble solo si nace de un pase raso que atraviesa la autopista central.",
    "diagrama": {
      "tipoCancha": "completa",
      "zonas": [{ "x": 36, "y": 34, "w": 36, "h": 32 }],
      "conos": [
        { "x": 36, "y": 34 }, { "x": 72, "y": 34 },
        { "x": 36, "y": 66 }, { "x": 72, "y": 66 }
      ],
      "jugadores": [
        { "x": 8, "y": 50, "equipo": "arquero", "etiqueta": "AR" },
        { "x": 92, "y": 50, "equipo": "arquero", "etiqueta": "AR" },
        { "x": 22, "y": 52, "equipo": "A", "etiqueta": "1", "perfil": 0 },
        { "x": 48, "y": 48, "equipo": "A", "etiqueta": "2", "perfil": -90 },
        { "x": 42, "y": 82, "equipo": "A", "etiqueta": "3", "perfil": -30 },
        { "x": 54, "y": 48, "equipo": "B", "etiqueta": "D1" },
        { "x": 58, "y": 74, "equipo": "B", "etiqueta": "D2" }
      ],
      "pelotas": [{ "x": 27, "y": 52 }],
      "flechas": [
        { "x1": 48, "y1": 46, "x2": 58, "y2": 18, "tipo": "movimiento" },
        { "x1": 44, "y1": 80, "x2": 58, "y2": 50, "tipo": "movimiento" },
        { "x1": 28, "y1": 52, "x2": 56, "y2": 50, "tipo": "pase" },
        { "x1": 60, "y1": 50, "x2": 91, "y2": 50, "tipo": "remate" }
      ]
    },
    "animacion": {
      "pasos": [
        {
          "titulo": "1. El 2 sale del centro hacia la banda arrastrando a D1 fuera de la autopista",
          "duracionMs": 1400,
          "jugadores": { "2": { "x": 58, "y": 18, "perfil": 40 }, "D1": { "x": 62, "y": 24 } },
          "pelota": { "x": 27, "y": 52 }
        },
        {
          "titulo": "2. Queda la autopista central vacía: el 3 acelera a ocuparla perfilado",
          "duracionMs": 1400,
          "jugadores": { "3": { "x": 58, "y": 50, "perfil": 0 }, "D2": { "x": 64, "y": 68 } },
          "pelota": { "x": 28, "y": 52 }
        },
        {
          "titulo": "3. El 1 filtra el pase por el piso directo al pecho de la autopista",
          "duracionMs": 1200,
          "jugadores": { "3": { "x": 62, "y": 50, "perfil": 0 } },
          "pelota": { "x": 62, "y": 50 }
        },
        {
          "titulo": "4. Control orientado hacia adelante y definición limpia frente al arquero",
          "duracionMs": 1300,
          "jugadores": { "3": { "x": 72, "y": 50, "perfil": 5 } },
          "pelota": { "x": 96, "y": 48 }
        }
      ]
    }
  },
  {
    "id": "fut-mov-triangulo-movil",
    "seccion": "futsal",
    "titulo": "Juego futsal: Triángulo móvil todo por el piso (3 vs 3 + AR)",
    "modalidades": ["Futsal"],
    "categorias": ["Juveniles", "Adultos"],
    "objetivo": "Juego por el piso y Movimientos",
    "duracionMin": 18,
    "jugadoresMin": 8,
    "jugadoresMax": 12,
    "materiales": ["Pelotas", "Arcos", "Pecheras"],
    "descripcion": "Juego real 3 vs 3 + arqueros con balón siempre al piso. El poseedor debe tener en todo momento 2 opciones de pase en ángulo (triángulo móvil: un apoyo cercano sobre banda y una diagonal profunda). Al jugar paralelo por banda, el pasador corta hacia adentro mientras el tercero cierra la base.",
    "claves": [
      "Nunca estar los 3 en la misma línea vertical u horizontal",
      "Ajustar los ángulos de apoyo cada vez que la pelota cambia de carril",
      "Usar la suela para pisar, atraer presión y soltar al hombre libre"
    ],
    "varianteFacil": "Jugar con 1 comodín que ayude a sostener el triángulo en salidas.",
    "varianteDificil": "Si el balón se eleva o el poseedor tarda más de 3 segundos sin opciones claras, cambia posesión.",
    "diagrama": {
      "tipoCancha": "completa",
      "jugadores": [
        { "x": 8, "y": 50, "equipo": "arquero", "etiqueta": "AR" },
        { "x": 92, "y": 50, "equipo": "arquero", "etiqueta": "AR" },
        { "x": 28, "y": 24, "equipo": "A", "etiqueta": "A1", "perfil": 15 },
        { "x": 54, "y": 20, "equipo": "A", "etiqueta": "A2", "perfil": 130 },
        { "x": 42, "y": 72, "equipo": "A", "etiqueta": "A3", "perfil": -30 },
        { "x": 42, "y": 30, "equipo": "B", "etiqueta": "B1" },
        { "x": 62, "y": 44, "equipo": "B", "etiqueta": "B2" },
        { "x": 56, "y": 68, "equipo": "B", "etiqueta": "B3" }
      ],
      "pelotas": [{ "x": 32, "y": 24 }],
      "flechas": [
        { "x1": 33, "y1": 23, "x2": 52, "y2": 21, "tipo": "pase" },
        { "x1": 30, "y1": 26, "x2": 62, "y2": 54, "tipo": "movimiento" },
        { "x1": 44, "y1": 72, "x2": 72, "y2": 68, "tipo": "movimiento" },
        { "x1": 55, "y1": 23, "x2": 71, "y2": 65, "tipo": "pase" }
      ]
    },
    "animacion": {
      "pasos": [
        {
          "titulo": "1. A1 juega paralela raso por banda a A2 (triángulo armado con A3 atrás)",
          "duracionMs": 1300,
          "jugadores": { "A2": { "x": 56, "y": 20, "perfil": 110 }, "B1": { "x": 48, "y": 26 } },
          "pelota": { "x": 55, "y": 22 }
        },
        {
          "titulo": "2. A1 corta en diagonal por el eje arrastrando a B1 y abriendo el segundo palo",
          "duracionMs": 1500,
          "jugadores": { "A1": { "x": 64, "y": 50, "perfil": 25 }, "B1": { "x": 58, "y": 44 }, "A3": { "x": 70, "y": 70, "perfil": -25 } },
          "pelota": { "x": 57, "y": 24 }
        },
        {
          "titulo": "3. A2 se perfila adentro y cruza pase raso por el piso hacia A3 libre",
          "duracionMs": 1400,
          "jugadores": { "A3": { "x": 74, "y": 68, "perfil": -25 }, "B3": { "x": 66, "y": 66 } },
          "pelota": { "x": 73, "y": 66 }
        },
        {
          "titulo": "4. A3 define al primer toque mientras A1 llega al rebote en el área",
          "duracionMs": 1200,
          "jugadores": { "A1": { "x": 78, "y": 46 } },
          "pelota": { "x": 96, "y": 54 }
        }
      ]
    }
  },
  {
    "id": "fut-mov-perfil-suela-giro",
    "seccion": "futsal",
    "titulo": "Juego futsal: Perfilamiento en banda y pase interior",
    "modalidades": ["Futsal"],
    "categorias": ["Juveniles", "Adultos"],
    "objetivo": "Juego por el piso y Movimientos",
    "duracionMin": 18,
    "jugadoresMin": 8,
    "jugadoresMax": 12,
    "materiales": ["Pelotas", "Conos", "Arcos", "Pecheras"],
    "descripcion": "Partido 4 vs 4 en 40x20. Cada vez que un ala recibe sobre la línea lateral debe perfilarse abierto (suela alejada, cadera hacia el centro) para atraer al defensor y dividir líneas con un pase interior raso al pívot que sale de la sombra defensiva. Un gol nacido de pase interior vale doble.",
    "claves": [
      "Frenar con suela mirando adentro: obligar al rival a elegir entre presionar o cerrar el eje",
      "El pívot hace un paso falso hacia un lado y rompe al intervalo entre dos rivales",
      "El ala opuesta ataca inmediatamente el segundo palo apenas ve el pase interior"
    ],
    "varianteFacil": "Reducir a 3 vs 3 + pívot comodín que siempre juega para el equipo atacante.",
    "varianteDificil": "Defensa real en rombo buscando anticipar el pase interior con contraataque libre.",
    "diagrama": {
      "tipoCancha": "media",
      "jugadores": [
        { "x": 18, "y": 50, "equipo": "A", "etiqueta": "C", "perfil": 45 },
        { "x": 38, "y": 84, "equipo": "A", "etiqueta": "A1", "perfil": -35 },
        { "x": 66, "y": 56, "equipo": "A", "etiqueta": "PV", "perfil": 160 },
        { "x": 40, "y": 20, "equipo": "A", "etiqueta": "A2", "perfil": 25 },
        { "x": 46, "y": 68, "equipo": "B", "etiqueta": "D1" },
        { "x": 62, "y": 44, "equipo": "B", "etiqueta": "D2" },
        { "x": 74, "y": 54, "equipo": "B", "etiqueta": "D3" },
        { "x": 92, "y": 50, "equipo": "arquero", "etiqueta": "AR" }
      ],
      "pelotas": [{ "x": 23, "y": 54 }],
      "flechas": [
        { "x1": 23, "y1": 55, "x2": 36, "y2": 80, "tipo": "pase" },
        { "x1": 66, "y1": 56, "x2": 64, "y2": 48, "tipo": "movimiento" },
        { "x1": 40, "y1": 81, "x2": 63, "y2": 50, "tipo": "pase" },
        { "x1": 42, "y1": 20, "x2": 78, "y2": 32, "tipo": "movimiento" }
      ]
    },
    "animacion": {
      "pasos": [
        {
          "titulo": "1. El cierre descarga a A1 en banda; A1 se perfila abierto con espalda a la raya",
          "duracionMs": 1300,
          "jugadores": { "A1": { "x": 40, "y": 84, "perfil": -40 }, "D1": { "x": 44, "y": 74 } },
          "pelota": { "x": 40, "y": 81 }
        },
        {
          "titulo": "2. El pívot se desmarca al intervalo limpio entre D1 y D2 saliendo de la sombra",
          "duracionMs": 1400,
          "jugadores": { "PV": { "x": 62, "y": 54, "perfil": 145 }, "A2": { "x": 64, "y": 24, "perfil": 25 } },
          "pelota": { "x": 42, "y": 79 }
        },
        {
          "titulo": "3. A1 filtra pase raso interior al pie alejado del pívot",
          "duracionMs": 1300,
          "jugadores": { "PV": { "x": 64, "y": 52, "perfil": -45 }, "A2": { "x": 78, "y": 32, "perfil": 30 }, "D3": { "x": 74, "y": 52 } },
          "pelota": { "x": 63, "y": 52 }
        },
        {
          "titulo": "4. Descarga de cara al ala opuesta A2 entrando libre al segundo palo y gol",
          "duracionMs": 1400,
          "jugadores": { "A2": { "x": 81, "y": 34, "perfil": 30 } },
          "pelota": { "x": 96, "y": 46 }
        }
      ]
    }
  },
  {
    "id": "fut-mov-rotacion-sin-pelota",
    "seccion": "futsal",
    "titulo": "Juego libre de movimiento total (cortes y relevos)",
    "modalidades": ["Futsal"],
    "categorias": ["Juveniles", "Adultos"],
    "objetivo": "Juego por el piso y Movimientos",
    "duracionMin": 20,
    "jugadoresMin": 8,
    "jugadoresMax": 12,
    "materiales": ["Pelotas", "Arcos", "Pecheras"],
    "descripcion": "Partido 4 vs 4 a máxima fluidez donde ningún atacante puede permanecer en el mismo puesto más de 3 segundos tras un pase. Cada pase por el piso dispara un movimiento encadenado: quien pasa corta por el eje, el compañero del lado contrario ocupa el cierre y los alas cambian de altura generando superioridad continua.",
    "claves": [
      "Moverse SIEMPRE con sentido: o arrastro marca o recibo libre",
      "Coordinar el relevo del cierre para no quedar expuestos al contraataque",
      "Mantener ritmo alto de pases rasos a 1 y 2 toques"
    ],
    "varianteFacil": "Trabajar primero 4 vs 2 en media cancha para automatizar los relevos sin presión total.",
    "varianteDificil": "Partido real con máximo 2 toques en campo propio y libre en zona de finalización.",
    "diagrama": {
      "tipoCancha": "completa",
      "jugadores": [
        { "x": 8, "y": 50, "equipo": "arquero", "etiqueta": "AR" },
        { "x": 92, "y": 50, "equipo": "arquero", "etiqueta": "AR" },
        { "x": 28, "y": 50, "equipo": "A", "etiqueta": "1", "perfil": -30 },
        { "x": 44, "y": 20, "equipo": "A", "etiqueta": "2", "perfil": 90 },
        { "x": 44, "y": 80, "equipo": "A", "etiqueta": "3", "perfil": -45 },
        { "x": 66, "y": 44, "equipo": "A", "etiqueta": "4", "perfil": 170 },
        { "x": 46, "y": 36, "equipo": "B", "etiqueta": "D1" },
        { "x": 54, "y": 64, "equipo": "B", "etiqueta": "D2" },
        { "x": 72, "y": 46, "equipo": "B", "etiqueta": "D3" }
      ],
      "pelotas": [{ "x": 32, "y": 48 }],
      "flechas": [
        { "x1": 33, "y1": 46, "x2": 43, "y2": 24, "tipo": "pase" },
        { "x1": 30, "y1": 50, "x2": 68, "y2": 26, "tipo": "movimiento" },
        { "x1": 44, "y1": 78, "x2": 34, "y2": 52, "tipo": "movimiento" },
        { "x1": 46, "y1": 23, "x2": 36, "y2": 50, "tipo": "pase" }
      ]
    },
    "animacion": {
      "pasos": [
        {
          "titulo": "1. El cierre 1 toca raso al ala 2 y sale disparado a cortar por el eje",
          "duracionMs": 1300,
          "jugadores": { "1": { "x": 44, "y": 42, "perfil": -25 }, "2": { "x": 45, "y": 20, "perfil": 100 }, "D1": { "x": 48, "y": 32 } },
          "pelota": { "x": 44, "y": 23 }
        },
        {
          "titulo": "2. Relevo automático: el 3 ocupa el cierre y el 1 arrastra a D1 hacia arriba",
          "duracionMs": 1500,
          "jugadores": { "1": { "x": 68, "y": 24, "perfil": 20 }, "3": { "x": 34, "y": 52, "perfil": 10 }, "4": { "x": 68, "y": 72, "perfil": -20 }, "D1": { "x": 62, "y": 28 } },
          "pelota": { "x": 44, "y": 24 }
        },
        {
          "titulo": "3. El 2 descarga al 3 de frente, que tiene toda la cancha para filtrar",
          "duracionMs": 1300,
          "jugadores": { "3": { "x": 38, "y": 52, "perfil": 20 }, "4": { "x": 74, "y": 68, "perfil": -20 } },
          "pelota": { "x": 38, "y": 52 }
        },
        {
          "titulo": "4. Pase raso diagonal al 4 por el lado débil y definición al primer toque",
          "duracionMs": 1500,
          "jugadores": { "4": { "x": 78, "y": 64, "perfil": -20 }, "1": { "x": 82, "y": 34 } },
          "pelota": { "x": 96, "y": 54 }
        }
      ]
    }
  },
  {
    "id": "f5i-jp-lateral-pared-zona",
    "seccion": "f5-infantiles",
    "subtipo": "Lateral",
    "titulo": "Lateral #2: Pared rápida con el 9 y ruptura adentro de la zona",
    "modalidades": ["Fútbol 5"],
    "categorias": ["Infantiles"],
    "objetivo": "Jugadas preparadas",
    "duracionMin": 15,
    "jugadoresMin": 5,
    "jugadoresMax": 12,
    "materiales": ["Pelotas", "Conos", "Arcos", "Pecheras"],
    "descripcion": "Lateral ofensivo de 5 jugadores para entrar caminando a la ZONA DE GOL. El 9 se clava de espaldas en la boca de la zona atrayendo al marcador; el ejecutante (S) saca raso firme al 9 y pica disparado por adentro hacia la zona. El 9 amortigua y devuelve la pared al espacio para que S defina adentro de la zona mientras el 3 cierra el segundo palo y el 4 cuida atrás.",
    "claves": [
      "El ejecutor S NO se queda afuera mirando: saca y entra corriendo adentro de la zona",
      "El 9 protege la pelota con el cuerpo y deja el pase suave hacia la carrera de S",
      "Si el defensor sigue a S, el 9 gira y define él mismo adentro de la zona"
    ],
    "varianteFacil": "Trabajar primero solo con 1 marcador pasivo sobre el 9 para pulir el toque de devolución.",
    "varianteDificil": "Defensa real 5 vs 5 con presión inmediata apenas sale el lateral.",
    "diagrama": {
      "tipoCancha": "media",
      "zonaGol": true,
      "jugadores": [
        { "x": 28, "y": 50, "equipo": "A", "etiqueta": "4", "perfil": 0 },
        { "x": 62, "y": 90, "equipo": "A", "etiqueta": "S", "perfil": -60 },
        { "x": 74, "y": 62, "equipo": "A", "etiqueta": "9", "perfil": 125 },
        { "x": 68, "y": 24, "equipo": "A", "etiqueta": "3", "perfil": 35 },
        { "x": 80, "y": 58, "equipo": "B", "etiqueta": "D1" },
        { "x": 74, "y": 36, "equipo": "B", "etiqueta": "D2" },
        { "x": 92, "y": 50, "equipo": "arquero", "etiqueta": "AR" }
      ],
      "pelotas": [{ "x": 62, "y": 84 }],
      "flechas": [
        { "x1": 63, "y1": 83, "x2": 72, "y2": 64, "tipo": "pase" },
        { "x1": 62, "y1": 88, "x2": 80, "y2": 72, "tipo": "movimiento" },
        { "x1": 74, "y1": 64, "x2": 81, "y2": 71, "tipo": "pase" },
        { "x1": 82, "y1": 70, "x2": 93, "y2": 54, "tipo": "remate" }
      ]
    },
    "animacion": {
      "pasos": [
        {
          "titulo": "1. El 9 aguanta en la boca de la zona; S saca raso firme al pie del 9",
          "duracionMs": 1200,
          "jugadores": { "9": { "x": 74, "y": 62, "perfil": 125 }, "D1": { "x": 79, "y": 59 } },
          "pelota": { "x": 73, "y": 64 }
        },
        {
          "titulo": "2. S entra disparado adentro de la zona y el 3 ataca el segundo palo",
          "duracionMs": 1300,
          "jugadores": { "S": { "x": 80, "y": 72, "perfil": -35 }, "3": { "x": 82, "y": 34, "perfil": 30 }, "D2": { "x": 78, "y": 40 } },
          "pelota": { "x": 74, "y": 64 }
        },
        {
          "titulo": "3. El 9 descarga la pared suave por el piso hacia la carrera de S en la zona",
          "duracionMs": 1100,
          "jugadores": { "S": { "x": 82, "y": 70, "perfil": -30 } },
          "pelota": { "x": 82, "y": 69 }
        },
        {
          "titulo": "4. Definición cruzada adentro de la zona (o pase de la muerte al 3)",
          "duracionMs": 1100,
          "jugadores": { "AR": { "x": 92, "y": 55 } },
          "pelota": { "x": 96, "y": 46 }
        }
      ]
    }
  },
  {
    "id": "f5i-jp-lateral-cruce-cortina",
    "seccion": "f5-infantiles",
    "subtipo": "Lateral",
    "titulo": "Lateral #3: Cruce en X dentro de la zona y remate libre",
    "modalidades": ["Fútbol 5"],
    "categorias": ["Infantiles"],
    "objetivo": "Jugadas preparadas",
    "duracionMin": 15,
    "jugadoresMin": 5,
    "jugadoresMax": 12,
    "materiales": ["Pelotas", "Conos", "Arcos", "Pecheras"],
    "descripcion": "Jugada destructiva contra equipos que marcan hombre a hombre. En un lateral alto (5 jugadores), el 2 y el 3 se paran en paralelo y realizan un CRUCE EN X a toda velocidad: el 2 ataca el primer palo llevándose a los defensores mientras el 3 sale limpio al corazón de la ZONA DE GOL para recibir pase raso y definir solo.",
    "claves": [
      "Pasar bien cerquita en el cruce en X para que las marcas rivales se choquen o duden",
      "El 3 frena adentro de la zona (punto penal) perfilado ya hacia el arco",
      "El cierre 4 queda firme afuera cubriendo cualquier despeje o rebote largo"
    ],
    "varianteFacil": "Practicar el cruce en X caminando 3 veces antes de hacerlo a ritmo real de partido.",
    "varianteDificil": "Defensa 5 vs 5: si tapan al 3 en el centro, el ejecutante filtra al 2 que cruzó al primer palo.",
    "diagrama": {
      "tipoCancha": "media",
      "zonaGol": true,
      "jugadores": [
        { "x": 30, "y": 52, "equipo": "A", "etiqueta": "4", "perfil": 0 },
        { "x": 70, "y": 10, "equipo": "A", "etiqueta": "S" },
        { "x": 66, "y": 38, "equipo": "A", "etiqueta": "2", "perfil": 45 },
        { "x": 66, "y": 64, "equipo": "A", "etiqueta": "3", "perfil": -30 },
        { "x": 74, "y": 38, "equipo": "B", "etiqueta": "D1" },
        { "x": 74, "y": 62, "equipo": "B", "etiqueta": "D2" },
        { "x": 92, "y": 50, "equipo": "arquero", "etiqueta": "AR" }
      ],
      "pelotas": [{ "x": 70, "y": 16 }],
      "flechas": [
        { "x1": 67, "y1": 39, "x2": 82, "y2": 66, "tipo": "movimiento" },
        { "x1": 67, "y1": 63, "x2": 79, "y2": 44, "tipo": "movimiento" },
        { "x1": 70, "y1": 17, "x2": 79, "y2": 42, "tipo": "pase" },
        { "x1": 81, "y1": 44, "x2": 93, "y2": 52, "tipo": "remate" }
      ]
    },
    "animacion": {
      "pasos": [
        {
          "titulo": "1. A la señal de S, el 2 y el 3 inician el cruce en X buscando desordenar marcas",
          "duracionMs": 1200,
          "jugadores": { "2": { "x": 74, "y": 52, "perfil": 45 }, "3": { "x": 73, "y": 52, "perfil": -40 }, "D1": { "x": 78, "y": 50 }, "D2": { "x": 76, "y": 56 } },
          "pelota": { "x": 70, "y": 16 }
        },
        {
          "titulo": "2. El 2 arrastra al fondo; el 3 se despega solo en el corazón de la ZONA DE GOL",
          "duracionMs": 1300,
          "jugadores": { "2": { "x": 84, "y": 66, "perfil": -25 }, "3": { "x": 79, "y": 43, "perfil": 10 }, "D1": { "x": 82, "y": 60 }, "D2": { "x": 76, "y": 54 } },
          "pelota": { "x": 70, "y": 16 }
        },
        {
          "titulo": "3. S saca raso y limpio al pie del 3 adentro de la zona",
          "duracionMs": 1100,
          "jugadores": { "3": { "x": 80, "y": 44, "perfil": 10 } },
          "pelota": { "x": 80, "y": 44 }
        },
        {
          "titulo": "4. Remate seco de primera adentro de la zona mientras 2 busca el rebote",
          "duracionMs": 1100,
          "jugadores": { "2": { "x": 86, "y": 58 }, "AR": { "x": 92, "y": 48 } },
          "pelota": { "x": 96, "y": 53 }
        }
      ]
    }
  },
  {
    "id": "f5i-jp-corner-corto-2v1",
    "seccion": "f5-infantiles",
    "subtipo": "Córner",
    "titulo": "Córner #2: Córner corto 2 vs 1 para invadir la zona",
    "modalidades": ["Fútbol 5"],
    "categorias": ["Infantiles"],
    "objetivo": "Jugadas preparadas",
    "duracionMin": 15,
    "jugadoresMin": 5,
    "jugadoresMax": 12,
    "materiales": ["Pelotas", "Conos", "Arcos", "Pecheras"],
    "descripcion": "Ideal cuando el rival mete los 4 jugadores atrás cuidando su zona. En lugar de tirar un centro al bulto, el córner (C) toca corto al compañero 2 que se acerca rápido para generar un 2 vs 1 sobre la esquina: pared o conducción metiéndose ADENTRO DE LA ZONA por línea de fondo y pase atrás raso ('pase de la muerte') al 9 solo.",
    "claves": [
      "Nunca tirar centros altos al azar en F5: el córner corto desarma cualquier defensa cerrada",
      "El 2 recibe perfilado para devolver a C entrando a la zona o encarar hacia la línea de fondo",
      "El 9 espera 2 metros atrás del arco (adentro de la zona) para recibir el pase atrás limpio"
    ],
    "varianteFacil": "Trabajar 3 atacantes vs 2 defensores + arquero para dominar el pase de la muerte.",
    "varianteDificil": "5 vs 5 real: si el rival saca 2 jugadores al córner corto, tocar directo largo al 9 mano a mano.",
    "diagrama": {
      "tipoCancha": "media",
      "zonaGol": true,
      "jugadores": [
        { "x": 34, "y": 50, "equipo": "A", "etiqueta": "4", "perfil": 0 },
        { "x": 93, "y": 88, "equipo": "A", "etiqueta": "C" },
        { "x": 74, "y": 78, "equipo": "A", "etiqueta": "2", "perfil": 25 },
        { "x": 76, "y": 42, "equipo": "A", "etiqueta": "9", "perfil": 15 },
        { "x": 82, "y": 72, "equipo": "B", "etiqueta": "D1" },
        { "x": 82, "y": 48, "equipo": "B", "etiqueta": "D2" },
        { "x": 92, "y": 50, "equipo": "arquero", "etiqueta": "AR" }
      ],
      "pelotas": [{ "x": 90, "y": 85 }],
      "flechas": [
        { "x1": 89, "y1": 84, "x2": 76, "y2": 79, "tipo": "pase" },
        { "x1": 92, "y1": 86, "x2": 88, "y2": 66, "tipo": "movimiento" },
        { "x1": 76, "y1": 78, "x2": 87, "y2": 67, "tipo": "pase" },
        { "x1": 87, "y1": 65, "x2": 80, "y2": 46, "tipo": "pase" }
      ]
    },
    "animacion": {
      "pasos": [
        {
          "titulo": "1. C toca córner corto por el piso a 2, atrayendo a D1 fuera del arco",
          "duracionMs": 1200,
          "jugadores": { "2": { "x": 74, "y": 78, "perfil": 0 }, "D1": { "x": 80, "y": 74 } },
          "pelota": { "x": 76, "y": 78 }
        },
        {
          "titulo": "2. C pica por detrás de D1 invadiendo la zona por línea de fondo",
          "duracionMs": 1300,
          "jugadores": { "C": { "x": 88, "y": 66, "perfil": -90 }, "9": { "x": 80, "y": 44, "perfil": 15 }, "D2": { "x": 84, "y": 52 } },
          "pelota": { "x": 87, "y": 67 }
        },
        {
          "titulo": "3. C mete el 'pase de la muerte' atrás y raso adentro de la zona al 9",
          "duracionMs": 1200,
          "jugadores": { "9": { "x": 81, "y": 46, "perfil": 10 }, "AR": { "x": 92, "y": 55 } },
          "pelota": { "x": 81, "y": 47 }
        },
        {
          "titulo": "4. El 9 define cómodo adentro de la zona con el arquero vencido",
          "duracionMs": 1100,
          "jugadores": { "9": { "x": 83, "y": 46, "perfil": 8 } },
          "pelota": { "x": 96, "y": 45 }
        }
      ]
    }
  },
  {
    "id": "f5i-jp-corner-arrastre-segundo-palo",
    "seccion": "f5-infantiles",
    "subtipo": "Córner",
    "titulo": "Córner #3: Doble arrastre al primer palo y entrada sola al segundo",
    "modalidades": ["Fútbol 5"],
    "categorias": ["Infantiles"],
    "objetivo": "Jugadas preparadas",
    "duracionMin": 15,
    "jugadoresMin": 5,
    "jugadoresMax": 12,
    "materiales": ["Pelotas", "Conos", "Arcos", "Pecheras"],
    "descripcion": "Córner pensado para hacer goles fáciles de memoria. Dos compañeros (2 y 3) salen corriendo juntos hacia el primer palo arrastrando a toda la defensa rival. Mientras todos miran el primer palo, el cierre (4) entra silencioso y completamente solo por el segundo palo ADENTRO DE LA ZONA para empujar el pase raso cruzado.",
    "claves": [
      "Los dos distractores (2 y 3) deben correr fuerte y pedirla en voz alta para engañar al rival",
      "El 4 arranca 1 segundo más tarde para entrar a la zona sin nadie que lo marque",
      "Pase raso fuerte cruzando toda la boca del área al pie del 4"
    ],
    "varianteFacil": "Practicar con 2 defensores siguiendo obligatoriamente a 2 y 3 para que el 4 entienda su espacio.",
    "varianteDificil": "Defensa 5 vs 5: si el arquero sale a cortar el pase cruzado, el 2 desvía al primer palo.",
    "diagrama": {
      "tipoCancha": "media",
      "zonaGol": true,
      "jugadores": [
        { "x": 93, "y": 12, "equipo": "A", "etiqueta": "C" },
        { "x": 74, "y": 48, "equipo": "A", "etiqueta": "2", "perfil": -60 },
        { "x": 70, "y": 64, "equipo": "A", "etiqueta": "3", "perfil": -50 },
        { "x": 46, "y": 78, "equipo": "A", "etiqueta": "4", "perfil": -15 },
        { "x": 80, "y": 46, "equipo": "B", "etiqueta": "D1" },
        { "x": 78, "y": 60, "equipo": "B", "etiqueta": "D2" },
        { "x": 92, "y": 50, "equipo": "arquero", "etiqueta": "AR" }
      ],
      "pelotas": [{ "x": 90, "y": 16 }],
      "flechas": [
        { "x1": 74, "y1": 46, "x2": 84, "y2": 28, "tipo": "movimiento" },
        { "x1": 71, "y1": 62, "x2": 82, "y2": 40, "tipo": "movimiento" },
        { "x1": 48, "y1": 78, "x2": 82, "y2": 66, "tipo": "movimiento" },
        { "x1": 90, "y1": 18, "x2": 82, "y2": 64, "tipo": "pase" }
      ]
    },
    "animacion": {
      "pasos": [
        {
          "titulo": "1. El 2 y el 3 atacan juntos el primer palo arrastrando a D1 y D2",
          "duracionMs": 1400,
          "jugadores": { "2": { "x": 85, "y": 28, "perfil": 10 }, "3": { "x": 82, "y": 40, "perfil": 0 }, "D1": { "x": 84, "y": 32 }, "D2": { "x": 82, "y": 44 } },
          "pelota": { "x": 90, "y": 16 }
        },
        {
          "titulo": "2. Queda el segundo palo desierto: el 4 entra solo ADENTRO DE LA ZONA",
          "duracionMs": 1400,
          "jugadores": { "4": { "x": 82, "y": 66, "perfil": -25 } },
          "pelota": { "x": 90, "y": 16 }
        },
        {
          "titulo": "3. C mete el pase raso cruzado al segundo palo al pie del 4",
          "duracionMs": 1200,
          "jugadores": { "4": { "x": 83, "y": 65, "perfil": -25 } },
          "pelota": { "x": 83, "y": 64 }
        },
        {
          "titulo": "4. El 4 empuja de primera adentro de la zona: gol cantado",
          "duracionMs": 1100,
          "jugadores": { "AR": { "x": 91, "y": 56 } },
          "pelota": { "x": 96, "y": 54 }
        }
      ]
    }
  },
  {
    "id": "f5i-jp-tiro-libre-rapido-sorpresa",
    "seccion": "f5-infantiles",
    "subtipo": "Tiro libre",
    "titulo": "Tiro libre #2: Reinicio relámpago (toque y gol adentro de la zona)",
    "modalidades": ["Fútbol 5"],
    "categorias": ["Infantiles"],
    "objetivo": "Jugadas preparadas",
    "duracionMin": 12,
    "jugadoresMin": 5,
    "jugadoresMax": 12,
    "materiales": ["Pelotas", "Conos", "Arcos", "Pecheras"],
    "descripcion": "Arma secreta de equipos campeones: en el torneo infantil los rivales tardan 5 segundos en protestar o acomodar la barrera tras una falta. Apenas el árbitro pita una falta cerca o dentro de la zona, el jugador más cercano apoya la pelota y toca RÁPIDO al compañero que ya picó adentro de la zona para definir en 2 segundos (cumpliendo la regla de tocar la pelota y definir en zona).",
    "claves": [
      "Nunca quejarse con el árbitro: agarrar la pelota al instante y mirar quién está libre en la zona",
      "Palabra clave del equipo: '¡YA!' = toque instantáneo adentro de la zona antes de que haya barrera",
      "Respetar siempre el toque previo para que el árbitro convalide el gol"
    ],
    "varianteFacil": "El entrenador pita '¡falta!' en medio de un juego y cuenta 3 segundos para ejecutar el toque y gol.",
    "varianteDificil": "Si la defensa logra tapar rápido en 2 segundos, frenar y pasar al Tiro libre #1 o #3.",
    "diagrama": {
      "tipoCancha": "media",
      "zonaGol": true,
      "jugadores": [
        { "x": 32, "y": 52, "equipo": "A", "etiqueta": "4", "perfil": 0 },
        { "x": 64, "y": 46, "equipo": "A", "etiqueta": "1", "perfil": 30 },
        { "x": 68, "y": 70, "equipo": "A", "etiqueta": "2", "perfil": -20 },
        { "x": 64, "y": 24, "equipo": "A", "etiqueta": "3", "perfil": 25 },
        { "x": 74, "y": 46, "equipo": "B", "etiqueta": "D1" },
        { "x": 76, "y": 32, "equipo": "B", "etiqueta": "D2" },
        { "x": 92, "y": 50, "equipo": "arquero", "etiqueta": "AR" }
      ],
      "pelotas": [{ "x": 67, "y": 48 }],
      "flechas": [
        { "x1": 69, "y1": 70, "x2": 82, "y2": 62, "tipo": "movimiento" },
        { "x1": 68, "y1": 49, "x2": 81, "y2": 61, "tipo": "pase" },
        { "x1": 83, "y1": 61, "x2": 93, "y2": 53, "tipo": "remate" }
      ]
    },
    "animacion": {
      "pasos": [
        {
          "titulo": "1. ¡Falta! D1 todavía se acomoda: el 1 grita '¡YA!' y el 2 pica adentro de la zona",
          "duracionMs": 1100,
          "jugadores": { "2": { "x": 80, "y": 63, "perfil": -25 }, "3": { "x": 78, "y": 28, "perfil": 25 } },
          "pelota": { "x": 67, "y": 48 }
        },
        {
          "titulo": "2. Toque relámpago por el piso del 1 habilitando al 2 adentro de la zona",
          "duracionMs": 950,
          "jugadores": { "2": { "x": 82, "y": 62, "perfil": -25 } },
          "pelota": { "x": 82, "y": 62 }
        },
        {
          "titulo": "3. El 2 controla o define de primera antes de que exista barrera rival",
          "duracionMs": 950,
          "jugadores": { "AR": { "x": 91, "y": 54 }, "D1": { "x": 77, "y": 52 } },
          "pelota": { "x": 96, "y": 52 }
        },
        {
          "titulo": "4. Gol válido en 3 segundos por viveza y concentración de equipo",
          "duracionMs": 1000,
          "jugadores": { "3": { "x": 84, "y": 38 } },
          "pelota": { "x": 96, "y": 52 }
        }
      ]
    }
  },
  {
    "id": "f5i-jp-tiro-libre-engano-segundo-palo",
    "seccion": "f5-infantiles",
    "subtipo": "Tiro libre",
    "titulo": "Tiro libre #3: Toque + pantalla y filtrado al segundo palo en zona",
    "modalidades": ["Fútbol 5"],
    "categorias": ["Infantiles"],
    "objetivo": "Jugadas preparadas",
    "duracionMin": 15,
    "jugadoresMin": 5,
    "jugadoresMax": 12,
    "materiales": ["Pelotas", "Conos", "Arcos", "Pecheras"],
    "descripcion": "Tiro libre indirecto en el costado/borde de la zona (5 jugadores). Como no vale directo, el 1 toca corto al 2 para poner la pelota en juego y atraer la barrera. Mientras tanto, el 3 hace pantalla posicional sobre el defensor del segundo palo para que el 4 (que llega desde atrás) entre solo ADENTRO DE LA ZONA y la empuje al gol.",
    "claves": [
      "El 2 amaga patear fuerte para congelar al arquero y filtra suave al segundo palo",
      "El 4 llega desde atrás para que ningún defensor lo tenga tomado",
      "Definición asegurada con cara interna adentro de la zona"
    ],
    "varianteFacil": "Practicar la secuencia 1 → 2 → 4 sin presión de barrera hasta dominar la sincronización.",
    "varianteDificil": "Defensa real 5 vs 5: si el defensor acompaña al 4, el 2 encara por fuera adentro de la zona.",
    "diagrama": {
      "tipoCancha": "media",
      "zonaGol": true,
      "jugadores": [
        { "x": 60, "y": 72, "equipo": "A", "etiqueta": "1", "perfil": -30 },
        { "x": 58, "y": 56, "equipo": "A", "etiqueta": "2", "perfil": 0 },
        { "x": 78, "y": 42, "equipo": "A", "etiqueta": "3", "perfil": 180 },
        { "x": 44, "y": 24, "equipo": "A", "etiqueta": "4", "perfil": 20 },
        { "x": 70, "y": 64, "equipo": "B", "etiqueta": "B1" },
        { "x": 78, "y": 34, "equipo": "B", "etiqueta": "D2" },
        { "x": 92, "y": 50, "equipo": "arquero", "etiqueta": "AR" }
      ],
      "pelotas": [{ "x": 63, "y": 70 }],
      "flechas": [
        { "x1": 63, "y1": 69, "x2": 60, "y2": 58, "tipo": "pase" },
        { "x1": 46, "y1": 26, "x2": 84, "y2": 32, "tipo": "movimiento" },
        { "x1": 61, "y1": 56, "x2": 83, "y2": 34, "tipo": "pase" },
        { "x1": 85, "y1": 34, "x2": 93, "y2": 46, "tipo": "remate" }
      ]
    },
    "animacion": {
      "pasos": [
        {
          "titulo": "1. El 1 toca corto al 2 poniendo la pelota en juego y atrayendo a B1",
          "duracionMs": 1100,
          "jugadores": { "2": { "x": 60, "y": 56, "perfil": -15 }, "B1": { "x": 68, "y": 60 } },
          "pelota": { "x": 62, "y": 56 }
        },
        {
          "titulo": "2. El 3 fija pantalla limpia sobre D2 mientras el 4 rompe al segundo palo en zona",
          "duracionMs": 1400,
          "jugadores": { "3": { "x": 78, "y": 39, "perfil": -90 }, "4": { "x": 83, "y": 31, "perfil": 30 }, "D2": { "x": 78, "y": 35 } },
          "pelota": { "x": 64, "y": 55 }
        },
        {
          "titulo": "3. El 2 amaga el tiro y filtra pase raso por el piso al 4 adentro de la zona",
          "duracionMs": 1200,
          "jugadores": { "4": { "x": 85, "y": 33, "perfil": 30 }, "AR": { "x": 92, "y": 52 } },
          "pelota": { "x": 85, "y": 34 }
        },
        {
          "titulo": "4. Toque suave del 4 al primer toque adentro de la zona: gol de pizarra",
          "duracionMs": 1100,
          "jugadores": { "AR": { "x": 91, "y": 46 } },
          "pelota": { "x": 96, "y": 46 }
        }
      ]
    }
  },
  {
    "id": "f5i-dom-presion-ahogo-5v5",
    "seccion": "f5-infantiles",
    "titulo": "Partido 5 vs 5: Presión alta asfixiante para robar en zona rival",
    "modalidades": ["Fútbol 5"],
    "categorias": ["Infantiles"],
    "objetivo": "Transiciones/Táctica",
    "duracionMin": 20,
    "jugadoresMin": 10,
    "jugadoresMax": 12,
    "materiales": ["Pelotas", "Conos", "Arcos", "Pecheras"],
    "descripcion": "Ejercicio clave para pasar por arriba a cualquier rival en 5 vs 5. Cuando el arquero rival saca de arco, los 4 de campo se organizan en bloque alto (1-2-1): el 9 orienta la salida hacia una banda, el ala de ese lado salta a ahogar al receptor, el ala opuesta cierra el pase al medio y el cierre anticipa cualquier pase largo. Si roban y convierten adentro de la zona en menos de 4 segundos, el gol vale TRIPLE.",
    "claves": [
      "Presionar los 4 juntos a la vez: si presiona 1 solo, nos pasan fácil",
      "Obligar al rival a jugar contra la raya lateral para encerrarlo",
      "Al robar, 1 pase al compañero entrando a la zona y definición inmediata"
    ],
    "varianteFacil": "Empezar con una señal del entrenador ('¡ARRIBA!') cuando la pelota va hacia la banda.",
    "varianteDificil": "Partido continuo 5 vs 5 con reglas reales del torneo (gol solo adentro de la zona).",
    "diagrama": {
      "tipoCancha": "completa",
      "zonaGol": true,
      "jugadores": [
        { "x": 8, "y": 50, "equipo": "arquero", "etiqueta": "AR" },
        { "x": 92, "y": 50, "equipo": "arquero", "etiqueta": "AR" },
        { "x": 46, "y": 50, "equipo": "A", "etiqueta": "4", "perfil": 0 },
        { "x": 64, "y": 24, "equipo": "A", "etiqueta": "2", "perfil": 20 },
        { "x": 62, "y": 72, "equipo": "A", "etiqueta": "3", "perfil": -35 },
        { "x": 74, "y": 46, "equipo": "A", "etiqueta": "9", "perfil": 25 },
        { "x": 80, "y": 22, "equipo": "B", "etiqueta": "R1" },
        { "x": 76, "y": 72, "equipo": "B", "etiqueta": "R2" },
        { "x": 62, "y": 50, "equipo": "B", "etiqueta": "R3" }
      ],
      "pelotas": [{ "x": 88, "y": 46 }],
      "flechas": [
        { "x1": 87, "y1": 45, "x2": 81, "y2": 25, "tipo": "pase" },
        { "x1": 65, "y1": 24, "x2": 77, "y2": 23, "tipo": "movimiento" },
        { "x1": 74, "y1": 46, "x2": 78, "y2": 32, "tipo": "movimiento" },
        { "x1": 78, "y1": 24, "x2": 84, "y2": 48, "tipo": "pase" }
      ]
    },
    "animacion": {
      "pasos": [
        {
          "titulo": "1. El arquero rival saca a la banda R1: se activa la presión total de los 4",
          "duracionMs": 1200,
          "jugadores": { "R1": { "x": 80, "y": 22 }, "2": { "x": 72, "y": 22, "perfil": 0 }, "9": { "x": 76, "y": 38, "perfil": -45 } },
          "pelota": { "x": 80, "y": 23 }
        },
        {
          "titulo": "2. El 2 ahoga en la raya, el 9 corta el pase interior y el 3 cierra el centro",
          "duracionMs": 1400,
          "jugadores": { "2": { "x": 78, "y": 23, "perfil": 20 }, "9": { "x": 80, "y": 44, "perfil": 10 }, "3": { "x": 66, "y": 54, "perfil": -20 }, "4": { "x": 54, "y": 44, "perfil": 0 } },
          "pelota": { "x": 78, "y": 24 }
        },
        {
          "titulo": "3. ¡Robo alto! El 2 filtra rápido por el piso al 9 entrando adentro de la zona",
          "duracionMs": 1200,
          "jugadores": { "9": { "x": 84, "y": 48, "perfil": 5 }, "3": { "x": 80, "y": 62, "perfil": -20 } },
          "pelota": { "x": 84, "y": 48 }
        },
        {
          "titulo": "4. Definición letal adentro de la zona en 3 segundos: gol triple",
          "duracionMs": 1100,
          "jugadores": { "AR": { "x": 92, "y": 47 } },
          "pelota": { "x": 96, "y": 52 }
        }
      ]
    }
  },
  {
    "id": "f5i-dom-invadir-la-zona",
    "seccion": "f5-infantiles",
    "titulo": "Juego 5 vs 5: Invadir la zona por el piso (regla de torneo)",
    "modalidades": ["Fútbol 5"],
    "categorias": ["Infantiles"],
    "objetivo": "Juego por el piso y Movimientos",
    "duracionMin": 20,
    "jugadoresMin": 10,
    "jugadoresMax": 12,
    "materiales": ["Pelotas", "Conos", "Arcos", "Pecheras"],
    "descripcion": "Partido oficial 5 vs 5 (AR + 4 de campo) con la ZONA DE GOL bien marcada y las 3 reglas reales del torneo: gol solo adentro de la zona, tiros libres tocando y definiendo adentro de la zona, y todo por el piso. Enseña a mover al rival de banda a banda hasta abrir el pasillo y entrar tocando adentro de la zona.",
    "claves": [
      "Paciencia inteligente: si la zona está cerrada, circular rápido de izquierda a derecha",
      "Apenas un rival sale a presionar afuera, atacar el hueco que dejó adentro de la zona",
      "Los 4 de campo se mueven juntos: siempre uno cuidando atrás y tres atacando la zona"
    ],
    "varianteFacil": "Jugar con 1 comodín que da superioridad ofensiva para practicar el ingreso limpio a la zona.",
    "varianteDificil": "Partido a 2 tiempos de 8 minutos con árbitro real cobrando todas las reglas del torneo.",
    "diagrama": {
      "tipoCancha": "completa",
      "zonaGol": true,
      "jugadores": [
        { "x": 8, "y": 50, "equipo": "arquero", "etiqueta": "AR" },
        { "x": 92, "y": 50, "equipo": "arquero", "etiqueta": "AR" },
        { "x": 42, "y": 50, "equipo": "A", "etiqueta": "4", "perfil": -30 },
        { "x": 60, "y": 18, "equipo": "A", "etiqueta": "2", "perfil": 80 },
        { "x": 60, "y": 82, "equipo": "A", "etiqueta": "3", "perfil": -45 },
        { "x": 74, "y": 46, "equipo": "A", "etiqueta": "9", "perfil": 170 },
        { "x": 68, "y": 28, "equipo": "B", "etiqueta": "D1" },
        { "x": 74, "y": 64, "equipo": "B", "etiqueta": "D2" },
        { "x": 80, "y": 48, "equipo": "B", "etiqueta": "D3" }
      ],
      "pelotas": [{ "x": 46, "y": 48 }],
      "flechas": [
        { "x1": 46, "y1": 47, "x2": 58, "y2": 21, "tipo": "pase" },
        { "x1": 60, "y1": 21, "x2": 46, "y2": 49, "tipo": "pase" },
        { "x1": 47, "y1": 51, "x2": 60, "y2": 79, "tipo": "pase" },
        { "x1": 62, "y1": 80, "x2": 82, "y2": 66, "tipo": "conduccion" }
      ]
    },
    "animacion": {
      "pasos": [
        {
          "titulo": "1. El cierre 4 toca a la banda 2 para arrastrar a toda la defensa hacia arriba",
          "duracionMs": 1200,
          "jugadores": { "2": { "x": 60, "y": 18, "perfil": 110 }, "D1": { "x": 65, "y": 22 }, "D2": { "x": 72, "y": 54 } },
          "pelota": { "x": 59, "y": 20 }
        },
        {
          "titulo": "2. Basculación rápida por el piso: 2 devuelve a 4 y 4 cambia de frente al 3",
          "duracionMs": 1500,
          "jugadores": { "4": { "x": 48, "y": 52, "perfil": 40 }, "3": { "x": 62, "y": 80, "perfil": -25 }, "9": { "x": 78, "y": 38, "perfil": 25 } },
          "pelota": { "x": 62, "y": 78 }
        },
        {
          "titulo": "3. Lado débil abierto: el 3 invade ADENTRO DE LA ZONA en velocidad",
          "duracionMs": 1400,
          "jugadores": { "3": { "x": 82, "y": 64, "perfil": -30 }, "D2": { "x": 76, "y": 60 }, "9": { "x": 84, "y": 38, "perfil": 25 } },
          "pelota": { "x": 83, "y": 62 }
        },
        {
          "titulo": "4. El 3 define cruzado adentro de la zona (o toca al 9 solo al segundo palo)",
          "duracionMs": 1200,
          "jugadores": { "AR": { "x": 92, "y": 54 } },
          "pelota": { "x": 96, "y": 46 }
        }
      ]
    }
  },
  {
    "id": "f5i-dom-fortaleza-contra",
    "seccion": "f5-infantiles",
    "titulo": "Juego 5 vs 5: Candado en la boca de la zona + contra en 4 seg",
    "modalidades": ["Fútbol 5"],
    "categorias": ["Infantiles"],
    "objetivo": "Transiciones/Táctica",
    "duracionMin": 18,
    "jugadoresMin": 10,
    "jugadoresMax": 12,
    "materiales": ["Pelotas", "Conos", "Arcos", "Pecheras"],
    "descripcion": "Usa la regla del torneo a nuestro favor: como de afuera de la zona NO valen los goles, los 4 jugadores de campo arman un candado defensivo protegiendo la boca de nuestra zona (sin dejar filtrar pases interiores). Apenas cortamos un pase, los dos alas salen disparados en 4 segundos para definir adentro de la zona rival.",
    "claves": [
      "En defensa no desesperarse si el rival patea desde lejos: cuidar que nadie entre a nuestra zona",
      "Cortar pases filtrados cerrando las piernas y manteniendo distancias cortas entre los 4",
      "Al robar, primer pase siempre adelante por el piso para castigar de contra"
    ],
    "varianteFacil": "Bonificar con 1 punto extra cada vez que se corta un pase hacia nuestra zona y se cruza mitad de cancha.",
    "varianteDificil": "Si el contraataque termina en gol adentro de la zona rival en menos de 5 segundos, vale doble.",
    "diagrama": {
      "tipoCancha": "completa",
      "zonaGol": true,
      "jugadores": [
        { "x": 8, "y": 50, "equipo": "arquero", "etiqueta": "AR" },
        { "x": 92, "y": 50, "equipo": "arquero", "etiqueta": "AR" },
        { "x": 22, "y": 50, "equipo": "A", "etiqueta": "4", "perfil": 0 },
        { "x": 30, "y": 28, "equipo": "A", "etiqueta": "2", "perfil": 10 },
        { "x": 30, "y": 72, "equipo": "A", "etiqueta": "3", "perfil": -10 },
        { "x": 40, "y": 50, "equipo": "A", "etiqueta": "9", "perfil": 0 },
        { "x": 46, "y": 32, "equipo": "B", "etiqueta": "R1" },
        { "x": 46, "y": 68, "equipo": "B", "etiqueta": "R2" },
        { "x": 28, "y": 46, "equipo": "B", "etiqueta": "R3" }
      ],
      "pelotas": [{ "x": 43, "y": 34 }],
      "flechas": [
        { "x1": 30, "y1": 28, "x2": 36, "y2": 38, "tipo": "movimiento" },
        { "x1": 36, "y1": 38, "x2": 68, "y2": 24, "tipo": "pase" },
        { "x1": 40, "y1": 50, "x2": 80, "y2": 30, "tipo": "movimiento" },
        { "x1": 30, "y1": 72, "x2": 78, "y2": 66, "tipo": "movimiento" }
      ]
    },
    "animacion": {
      "pasos": [
        {
          "titulo": "1. Bloque compacto cuidando la boca de nuestra zona: el 2 anticipa el pase filtrado",
          "duracionMs": 1300,
          "jugadores": { "2": { "x": 36, "y": 38, "perfil": 15 }, "4": { "x": 24, "y": 48, "perfil": 0 } },
          "pelota": { "x": 37, "y": 38 }
        },
        {
          "titulo": "2. ¡Transición relámpago! 9 y 3 salen en sprint hacia la zona rival",
          "duracionMs": 1400,
          "jugadores": { "9": { "x": 66, "y": 30, "perfil": 10 }, "3": { "x": 64, "y": 68, "perfil": -10 }, "2": { "x": 46, "y": 40, "perfil": 0 } },
          "pelota": { "x": 65, "y": 31 }
        },
        {
          "titulo": "3. El 9 entra a la zona rival atrayendo al arquero y ve al 3 libre al segundo palo",
          "duracionMs": 1400,
          "jugadores": { "9": { "x": 80, "y": 34, "perfil": 40 }, "3": { "x": 82, "y": 64, "perfil": -25 }, "AR": { "x": 91, "y": 45 } },
          "pelota": { "x": 82, "y": 62 }
        },
        {
          "titulo": "4. Pase raso y toque a la red adentro de la zona en 4 segundos",
          "duracionMs": 1100,
          "jugadores": { "3": { "x": 84, "y": 62, "perfil": -20 } },
          "pelota": { "x": 96, "y": 54 }
        }
      ]
    }
  }
];
