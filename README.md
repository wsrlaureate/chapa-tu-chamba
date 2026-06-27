# Chapa tu Chamba 🏆
### *Entrena tu perfil. Supera los filtros. Sube de nivel y chapa tu chamba.*

> [!NOTE]
> **Proyecto Hackatón - Laureate Education**  
> Este proyecto ha sido desarrollado como una solución innovadora de empleabilidad para la red de universidades **Laureate** en el marco de la **Hackatón 2026**.

**Chapa tu Chamba** es una plataforma web interactiva y gamificada diseñada para revolucionar la empleabilidad estudiantil. Su objetivo es preparar a los estudiantes universitarios para ingresar con éxito al mercado laboral y asegurar sus prácticas profesionales. A través de un enfoque de juego de rol y simulación, los alumnos completan misiones de aprendizaje, optimizan sus hojas de vida (CV) contra filtros ATS (Applicant Tracking System), entrenan con simuladores de entrevistas por voz con Inteligencia Artificial, y postulan a vacantes reales.

---

## 🚀 Características Clave

### 1. Mapa de Ruta de Empleabilidad (Learning Route Map)
El núcleo de la experiencia es un camino de aprendizaje interactivo dividido en **11 etapas progresivas**:
*   Desde el registro y la construcción del perfil académico.
*   Pasa por el diagnóstico, optimización de CV y entrenamiento de entrevistas.
*   Finaliza en la postulación a vacantes, seguimiento de procesos y el logro del primer empleo o práctica profesional.

### 2. Diagnóstico Inteligente de Perfil
Un test inicial de empleabilidad desarrollado bajo el motor del **Maestro Chamba**. Este evalúa las habilidades técnicas, competencias blandas, idiomas e intereses de los estudiantes para:
*   Generar un puntaje general de preparación.
*   Identificar brechas de habilidades (Gaps) contra el puesto objetivo.
*   Recomendar posiciones del mercado y sugerir misiones específicas para subsanar deficiencias.

### 3. Optimizador Curricular Inteligente (Simulador ATS)
Para evitar que los estudiantes queden descartados en los primeros filtros automáticos:
*   **Análisis ATS Dinámico:** Evalúa el formato, la inclusión de datos clave de contacto, secciones fundamentales (resumen, experiencia, educación, proyectos) y el uso de verbos de acción.
*   **Análisis de Densidad de Palabras Clave:** Identifica términos faltantes específicos del puesto de destino y proporciona una puntuación (CV Score).
*   **Valla del 80%:** El sistema desafía al estudiante a alcanzar una puntuación mayor al 80% para desbloquear la insignia de "CV Potenciado" y pasar a etapas avanzadas.

### 4. Simulador de Entrevista por Voz con Inteligencia Artificial
Un módulo interactivo por voz para entrenar la comunicación y responder bajo presión:
*   **3 Reclutadores Virtuales:**
    1.  *Marta Rivas* (Reclutadora de RRHH - perfil general y motivacional).
    2.  *Carlos Mendoza* (Líder Técnico de Analítica - competencias técnicas).
    3.  *Sandra Torres* (Directora de Marketing - resolución de problemas y dinámicas del negocio).
*   **Evaluación basada en el Método SAR:** Evalúa si las respuestas están estructuradas según la metodología **SAR** (Situación, Acción y Resultado) y analiza la extensión y fluidez.
*   **Feedback Inteligente:** Proporciona un puntaje de desempeño y retroalimentación personalizada tras cada respuesta.

### 5. Misiones de Aprendizaje y Retos Aplicados
El alumno puede aceptar misiones divididas en categorías como *Herramientas* (Power BI, SQL, Meta Ads), *Proyectos* y *Habilidades Blandas* (Comunicación, Estrategia). Al completarlas, el usuario cierra sus brechas de conocimiento y acumula puntos.

### 6. Vacantes de Prácticas y Seguimiento de Postulación
*   **Buscador Adaptado:** Muestra vacantes en empresas líderes de la región (como Interbank, BCP, Alicorp) con un indicador de porcentaje de compatibilidad (Match) basado en el perfil del alumno.
*   **Tablero de Seguimiento:** Permite dar seguimiento al estado de las postulaciones en tiempo real (Enviado, CV Revisado, Entrevista, Evaluación, Seleccionado).

### 7. Gamificación Avanzada
*   **Chamba Points (Puntos de Experiencia):** Otorgados al realizar actividades, completar misiones, optimizar el CV y realizar entrevistas.
*   **10 Niveles de Rango:** Desde *Explorador de Chamba* (Nivel 1) hasta *Chamba Lograda* (Nivel 10).
*   **Insignias Coleccionables:** 12 logros únicos (ej. *Primer Paso*, *CV Potenciado*, *Sin Miedo a la Entrevista*, *Persistente*) para incentivar el progreso continuo.

### 8. Panel de Control Universitario (University Dashboard)
Un panel administrativo diseñado para que las instituciones educativas visualicen las métricas agregadas de empleabilidad de su comunidad estudiantil:
*   Tasa general de inserción laboral e índice promedio de preparación.
*   Niveles promedio alcanzados por los alumnos.
*   Análisis de brechas de habilidades de la universidad (ej. demanda de Power BI, SQL, etc.).
*   Distribución de estudiantes por etapas del camino de preparación.

---

## 🔌 Integraciones & APIs Utilizadas

Este proyecto conecta modernas APIs de voz, servicios en la nube e inteligencia algorítmica:

### 🎤 ElevenLabs API (Soundlabs / IA de Voz)
Integra la API de síntesis de voz (Text-to-Speech) de ElevenLabs para dar vida a los reclutadores virtuales. 
*   **Endpoint del Servidor:** `/api/elevenlabs/tts` (para seguridad de las credenciales, protegiendo la API Key en el lado del servidor Next.js).
*   **Voz Dinámica:** Ajuste de parámetros de estabilidad, claridad y boosts de altavoz para lograr una locución natural y retadora.
*   **Modelado:** Utiliza voces personalizadas (como `Sarah`, `Eric`, `Sandra`) adaptadas a los distintos roles.

### 🌐 Web Speech API (Navegador)
*   **Reconocimiento de Voz (Speech-to-Text):** Habilita al estudiante a responder las preguntas de entrevista hablando directamente por su micrófono en tiempo real.
*   **Síntesis de Voz Nativa:** Funciona como un sistema de fallback nativo y gratuito en caso de que las cuotas de ElevenLabs se agoten o no se configure una clave API.

### 🧠 Motor de Feedback de Inteligencia Artificial (Simulado)
La lógica del frontend actúa como un evaluador semántico y estructural:
*   Para el **CV**, analiza patrones y secciones obligatorias mediante expresiones regulares.
*   Para la **Entrevista**, detecta longitudes de respuesta, estructuras verbales que demuestren acción y el uso de metodologías de respuesta laboral (fórmula SAR).

### 📊 Recharts & Framer Motion
*   **Recharts:** Generación de gráficos analíticos interactivos y limpios para el *University Dashboard* (líneas de tendencia, barras de rendimiento, y gráficos circulares de compatibilidad).
*   **Framer Motion:** Animación premium y fluidos efectos visuales de confeti, transiciones de vistas y micro-interacciones de feedback que aumentan el engagement.

---

## 🛠️ Stack Tecnológico

*   **Framework:** Next.js 16.2.6 (con Turbopack para compilación rápida).
*   **Biblioteca UI:** React 19.2.4 & ReactDOM 19.
*   **Estilos:** Tailwind CSS v4 con PostCSS para una UI moderna, limpia y responsiva.
*   **Base de Datos / Persistencia:** `LocalStorage` del navegador, permitiendo portabilidad absoluta y demostraciones dinámicas sin dependencias complejas.
*   **Iconografía:** Lucide React.
*   **Lenguaje:** TypeScript 5.

---

## ⚙️ Configuración del Entorno

Para habilitar la generación de voz realista por IA con ElevenLabs, crea un archivo `.env.local` en la raíz del proyecto y agrega tus credenciales:

```env
# API Key de ElevenLabs para Text-to-Speech
ELEVENLABS_API_KEY=tu_api_key_aqui

# Opcional: ID de modelo de ElevenLabs a usar (Por defecto: eleven_multilingual_v2)
ELEVENLABS_MODEL_ID=eleven_multilingual_v2
```

> [!NOTE]
> Si no se configura `ELEVENLABS_API_KEY`, el sistema cambiará automáticamente al motor nativo `SpeechSynthesis` del navegador, garantizando que el simulador de entrevistas siga funcionando sin interrupciones.

---

## 💻 Desarrollo Local

Sigue estos pasos para ejecutar el proyecto en tu entorno local:

1.  **Clona el repositorio**
    ```bash
    git clone https://github.com/tu-usuario/chapa-tu-chamba.git
    cd chapa-tu-chamba
    ```

2.  **Instala las dependencias**
    ```bash
    npm install
    ```

3.  **Inicia el servidor de desarrollo**
    ```bash
    npm run dev
    ```

4.  **Abre el navegador**
    Navega a [http://localhost:3000](http://localhost:3000) para ver la aplicación ejecutándose.

---

## 🌐 Instrucciones de Despliegue (Production Deployment)

### Despliegue en Vercel 📐
Dado que el proyecto utiliza Next.js y endpoints en el directorio `app/api`, Vercel es la plataforma ideal y nativa:
1.  Instala la CLI de Vercel (`npm i -g vercel`) o conecta el repositorio a tu cuenta de Vercel.
2.  Ejecuta el comando para desplegar:
    ```bash
    vercel
    ```
3.  **Configura las variables de entorno:** En el panel de Vercel de tu proyecto, dirígete a *Settings > Environment Variables* e introduce `ELEVENLABS_API_KEY`.
4.  Realiza el despliegue final a producción con `vercel --prod`.

### Despliegue en Netlify (Netfly) ☁️
Netlify soporta aplicaciones de Next.js mediante sus *Essential Next.js Plugins* de forma automática:
1.  Crea un nuevo sitio en Netlify importando este repositorio desde GitHub/GitLab.
2.  **Build Settings:**
    *   **Build Command:** `npm run build`
    *   **Publish directory:** `.next`
3.  **Variables de Entorno:** Ve a *Site configuration > Environment variables* y agrega la clave `ELEVENLABS_API_KEY`.
4.  Despliega la rama principal. Netlify aprovisionará automáticamente las funciones serverless necesarias para la ruta `/api/elevenlabs/tts`.
