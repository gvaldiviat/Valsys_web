# Plantilla de Caso de Éxito Técnico — Valsys

Esta plantilla está estructurada para documentar tus futuros proyectos y trabajos realizados, manteniendo un tono de **alta autoridad técnica, rigurosidad de ingeniería de software y enfoque en el retorno de inversión (ROI) de negocio**.

El diseño del HTML coincide exactamente con el sistema de estilos inyectado en tu sitio web (`index.html`), permitiéndote copiar, rellenar y pegar el código directamente dentro del contenedor `<div class="portfolio-grid" id="portfolio-grid-container">`.

---

## 📋 Estructura del Caso de Éxito

Cada proyecto debe documentarse bajo los siguientes cuatro pilares:
1. **Contexto:** Definición clara del síntoma operativo, las ineficiencias del proceso y el problema técnico a nivel de sistemas o flujos de datos.
2. **Metodología:** Declaración de la pila de herramientas de ingeniería de software utilizadas (PowerShell, SQL Server, Power Query, APIs, REST, etc.).
3. **Ejecución:** Explicación del enfoque y arquitectura de ingeniería aplicada (sincronizaciones automatizadas, validaciones lógicas, consultas directas a base de datos, control de excepciones).
4. **Resultado Cuantitativo:** Beneficios medibles tangibles obtenidos por la empresa (ahorro en horas-hombre, reducción del error a 0%, amortización en N meses).

---

## 🛠️ Código HTML Listo para Copiar e Insertar

Copia el siguiente bloque de código, reemplaza los textos entre llaves `{}` con los datos de tu nuevo proyecto, e insértalo en tu archivo `index.html` dentro de la sección `<div class="portfolio-grid" id="portfolio-grid-container">`:

```html
<!-- Proyecto N: {Nombre del Proyecto} -->
<div class="portfolio-item" id="portfolio-item-{numero}">
    <div class="portfolio-item-icon {red-accent / blue-accent / green-accent}">
        <!-- Ícono representativo de FontAwesome -->
        <i class="fa-solid fa-{icono_nombre}"></i>
    </div>
    <div class="portfolio-item-body">
        <span class="portfolio-item-client">{Nombre del Cliente o Sector}</span>
        <h3>{Título Atractivo y Técnico del Proyecto}</h3>
        <p>{Breve descripción introductoria orientada al valor de negocio}</p>
        
        <div class="portfolio-details-box">
            <div class="portfolio-detail-line">
                <strong>Contexto:</strong> {Breve descripción del dolor operativo, fricción transaccional o cuello de botella en sistemas.}
            </div>
            <div class="portfolio-detail-line">
                <strong>Metodología:</strong> {Ecosistema de herramientas utilizadas. Ej: PowerShell Graph API, Consultas SQL CTE, Power Query.}
            </div>
            <div class="portfolio-detail-line">
                <strong>Ejecución:</strong> {Arquitectura de la solución: validaciones de datos previas, cargas de API por lotes o scripts automatizados.}
            </div>
            <div class="portfolio-detail-line highlight">
                <strong>Resultado Cuantitativo:</strong> {Ahorro de horas, erradicación de multas/errores o ROI medible.}
            </div>
        </div>
        <span class="portfolio-badge">{Tecnología Principal}</span>
    </div>
</div>
```

---

## 📝 Ejemplo de Redacción en Tono de Autoridad Técnica

A continuación se muestra un ejemplo de redacción utilizando esta estructura para un caso real de **Integración de Nómina entre ERPs y Previred**:

### HTML Compilado del Ejemplo:

```html
<!-- Proyecto: Sincronización Previred y Softland -->
<div class="portfolio-item" id="portfolio-item-4">
    <div class="portfolio-item-icon blue-accent">
        <i class="fa-solid fa-receipt"></i>
    </div>
    <div class="portfolio-item-body">
        <span class="portfolio-item-client">Holding Industrial y Constructor</span>
        <h3>Sincronización Automatizada de Archivos de Nómina y Declaración Previred</h3>
        <p>Integración y validación masiva de información previsional mediante scripting automatizado para eliminar la carga manual de fin de mes.</p>
        
        <div class="portfolio-details-box">
            <div class="portfolio-detail-line">
                <strong>Contexto:</strong> Cuello de botella previsional. El área de Capital Humano perdía 3 días hábiles en cierres mensuales validando discrepancias lógicas de imposiciones y cargando de forma manual el archivo TXT a la plataforma de Previred para 800 colaboradores en Softland ERP.
            </div>
            <div class="portfolio-detail-line">
                <strong>Metodología:</strong> Scripts en PowerShell para parsing de archivos, consultas estructuradas en SQL Server (validando RUTs, montos imponibles y topes legales) y Power Query para reportería visual de control.
            </div>
            <div class="portfolio-detail-line">
                <strong>Ejecución:</strong> Implementación de un pipeline de ETL (Extracción, Transformación y Carga) local. El script extrae la base previsional del ERP, realiza validaciones lógicas cruzadas antes de generar el TXT y controla discrepancias de montos (cero rechazos). El archivo compilado y validado se genera automáticamente y se sube vía llamadas API simuladas de carga.
            </div>
            <div class="portfolio-detail-line highlight">
                <strong>Resultado Cuantitativo:</strong> Reducción del tiempo de procesamiento mensual de 24 horas acumuladas a solo 4 minutos de ejecución automatizada. Tasa de rechazos previsional en Previred reducida a 0%. Amortización del proyecto en el segundo mes de uso.
            </div>
        </div>
        <span class="portfolio-badge">ETL & PowerShell</span>
    </div>
</div>
```
