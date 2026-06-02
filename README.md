# Valsys Web Portal 🌐
> **Sitio Web Oficial de Gonzalo E. Valdivia Torres**  
> *Consultoría TI Senior, Optimización de Licenciamiento Microsoft y Automatización de Procesos ERP.*

Este repositorio contiene el código fuente de la plataforma web profesional de **Valsys** (disponible en [valsys.cl](https://www.valsys.cl)). El sitio está diseñado bajo principios de UI/UX premium, cuenta con un sistema de diseño responsivo basado en CSS moderno (sin dependencias ni frameworks pesados) y está optimizado para ofrecer la máxima velocidad de carga.

---

## 🚀 Arquitectura y Tecnologías

El proyecto se mantiene ligero, veloz y altamente escalable al usar tecnologías nativas (Vanilla):

1. **Estructura (HTML5)**: Marcado semántico optimizado para SEO técnico y accesibilidad.
2. **Estilos (CSS3)**: Sistema de diseño personalizado mediante variables (`:root`), soporte nativo para múltiples temas cromáticos (Cyber-Sage, Nordic Chalk, Dark Mode) y micro-animaciones fluidas.
3. **Lógica (JavaScript)**: Interacciones, animaciones dinámicas, sliders y lógica de contacto en Vanilla JS.
4. **Analíticas**: Integración ultra ligera y respetuosa con la privacidad mediante **Umami Analytics** (Cero cookies, sin impacto en rendimiento).
5. **Hosting**: Desplegado en el Edge mediante **Netlify** con integración continua (CI/CD).

---

## 📁 Estructura del Proyecto

```bash
Valsys_web/
├── index.html                 # Página principal y estructura general
├── styles.css                 # Sistema de diseño, temas y layouts CSS
├── script.js                  # Lógica de interacción y efectos dinámicos
├── caso_de_exito_template.md  # Plantilla estructurada para nuevos casos de éxito
├── .gitignore                 # Configuración de archivos excluidos en Git
└── README.md                  # Documentación técnica del proyecto (este archivo)
```

---

## 🛠️ Configuración de Despliegue en Netlify

El sitio está configurado para desplegarse automáticamente cada vez que se realiza un cambio en la rama principal (`main` o `master`) de este repositorio.

### Pasos para conectar la integración continua:
1. Sube este repositorio a tu cuenta personal de **GitHub**.
2. Inicia sesión en **Netlify** y selecciona **"Add new site"** > **"Import an existing project"**.
3. Autoriza a Netlify para acceder a tu GitHub y selecciona el repositorio `Valsys_web`.
4. Deja la configuración por defecto:
   * **Build command**: *Dejar en blanco* (es un sitio estático, no requiere compilación).
   * **Publish directory**: `./` o `.` (directorio raíz).
5. Haz clic en **Deploy site**. ¡Listo! Cada `git push` actualizará tu sitio web en tiempo real.

---

## 📈 Monitoreo de Visitas (Umami Cloud)

El sitio utiliza **Umami Analytics** para medir visitas de manera ética y sin necesidad de mostrar un molesto cartel de aceptación de cookies.
* El ID de seguimiento del sitio está integrado en el `<head>` de `index.html`.
* Puedes acceder a tus métricas en tiempo real iniciando sesión en [Umami Cloud](https://cloud.umami.is/).

---

## ✍️ Autor y Consultoría

* **Consultor**: Gonzalo E. Valdivia Torres
* **Especialidades**: 
  * Ingeniería de Procesos y Automatización ERP (Softland, Odoo, Manager ERP).
  * Optimización de Licenciamiento Microsoft y reducción de costos TI.
  * Soluciones y automatizaciones avanzadas con PowerShell y SQL Server.
* **Contacto**: [valsys.cl](https://www.valsys.cl)
