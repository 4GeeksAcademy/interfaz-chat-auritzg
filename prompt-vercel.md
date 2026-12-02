Vamos a construir una interfaz de chat que se comunique con un modelo de lenguaje real.

Utilizaremos Groq y accederemos mediante una API.

## Objetivo de la interfaz

1. Que el usuario pueda escribir mensajes y recibir respuestas de la IA
2. Que los datos de consumo (tokens) sean visibles en la interfaz
3. Que los datos sean medibles y siempre actualizados

## Qué debe incluir la interfaz

### Layout general
- Ocupar toda la ventana (altura completa)
- Área principal de chat a la izquierda/centro
- Barra lateral derecha (~280px) para métricas
- Barra inferior fija con campo de texto y botón de envío

### Área de chat
- Lista de mensajes scrolleable con los más recientes abajo
- Mensajes del usuario alineados a la derecha (burbuja azul/oscura)
- Mensajes del asistente alineados a la izquierda (burbuja gris/clara)
- Cada mensaje del asistente debe mostrar una etiqueta pequeña con `qwen/qwen3.8-27b` encima de la burbuja
- Indicador de carga: mientras se espera respuesta, mostrar "Pensando..." con animación de puntos pulsantes en una burbuja estilo asistente
- Banner de error: si la API falla, mostrar un banner rojo/anaranjado en la parte superior con un mensaje legible y un botón para cerrarlo
- Botón "Borrar conversación" como pequeño enlace/texto en la parte superior

### Barra de entrada (inferior)
- Input de texto que ocupa todo el espacio disponible (flex-grow), con bordes redondeados
- Botón "Enviar" a la derecha
- Input y botón deben deshabilitarse mientras se espera respuesta
- Pulsar Enter debe enviar el mensaje
- Placeholder para el input que indique "Escribe tu mensaje..."

### Barra lateral de métricas (derecha, 280px)
- Título: "Estadísticas de la sesión"
- Cuatro tarjetas o paneles con valores numéricos:
  1. **Tokens de prompt** (acumulados)
  2. **Tokens de completado** (acumulados)
  3. **Tokens totales** (prompt + completado, ligeramente más grande y en negrita)
  4. **Tiempo de respuesta** (último tiempo, en segundos)
- Todos los valores deben empezar en 0
- Al final de la barra lateral, un pequeño enlace "Reiniciar estadísticas"

### Gestión del estado de la interfaz
- Usar `useState` para gestionar:
  - Lista de mensajes
  - Valor del campo de texto
  - Estado de carga (pensando/esperando)
  - Valores de las métricas (tokens acumulados, tiempo de respuesta)
- Usar `useEffect` para cargar el historial de conversación desde `localStorage` al montar el componente
- Incluir un placeholder para la API Key (string vacío o "API_KEY") que luego se modificará

### Notas técnicas
- Usar "use client" obligatoriamente
- Tecnología: React / Next.js (App Router) + Tailwind CSS
- Tema oscuro (fondo oscuro, texto claro)
- Diseño limpio y moderno
- Responsive: la barra lateral debe colapsar o moverse debajo del chat en pantallas menores a 768px
- Incluir comentarios `// TODO:` en estos puntos:
  - `// TODO: llamada fetch a la API de Groq`
  - `// TODO: guardar historial en localStorage`
  - `// TODO: cargar historial desde localStorage`
  - `// TODO: acumular tokens tras cada respuesta`
  - `// TODO: calcular tiempo de respuesta`
- **NO incluir lógica funcional de fetch, persistencia ni acumulación de tokens** — solo la interfaz visual con los componentes preparados