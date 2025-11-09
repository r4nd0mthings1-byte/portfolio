// ============================================
// CONFIGURACIÓN DEL PORTAFOLIO
// Sistema de idiomas y contenido
// ============================================

const CONFIG = {
    // Idioma por defecto
    defaultLanguage: 'es',
    currentLanguage: 'es',
    
    // Tema por defecto
    defaultTheme: 'dark',
    currentTheme: 'dark',

    // ASCII Art del nombre
    asciiArt: `
    
      ██╗ ██████╗ ███████╗██╗     
      ██║██╔═══██╗██╔════╝██║     
      ██║██║   ██║█████╗  ██║     
 ██   ██║██║   ██║██╔══╝  ██║     
 ╚█████╔╝╚██████╔╝███████╗███████╗
  ╚════╝  ╚═════╝ ╚══════╝╚══════╝`,

    // ASCII Art de Saturno
    saturnoAscii: `                      .::.

                  .:'  .:

        ,MMM8&&&.:'   .:'

       MMMMM88&&&&  .:'

      MMMMM88&&&&&&:'

      MMMMM88&&&&&&

    .:MMMMM88&&&&&&

  .:'  MMMMM88&&&&

.:'   .:'MMM8&&&'

:'  .:'

'::'  `,

    // Contenido en español
    es: {
        welcome: "Bienvenido a mi portafolio. Escribe 'help' para ver los comandos.",
        commands: {
            help: "Muestra la lista de comandos disponibles",
            about: "Muestra información personal",
            skills: "Muestra mis habilidades técnicas",
            contact: "Muestra información de contacto",
            theme: "Cambia el tema (dark, light, saturno)",
            lang: "Cambia el idioma (es, en)",
            clear: "Limpia la terminal"
        },
        about: "Soy estudiante de Ingeniería en Sistemas Computacionales y desarrollador web orientado a crear soluciones funcionales y eficientes.\nMe apasiona aprender y transformar ideas en proyectos reales.\nTengo experiencia desarrollando aplicaciones web con HTML, CSS, JavaScript, PHP, Java y MySQL, además de trabajar con Git y entornos Linux.\nMe considero una persona autodidacta y persistente: si no sé algo, lo aprendo.\nMi objetivo es integrarme a un equipo donde pueda aportar mis habilidades, seguir creciendo profesionalmente y desarrollar soluciones que realmente ayuden a las personas.",
        skills: {
            "Frontend": ["HTML", "CSS", "JavaScript"],
            "Backend": ["PHP", "Java"],
            "Bases de datos": ["MySQL"],
            "Herramientas": ["Git", "Linux"]
        },
        contact: {
            email: "joelramirezmc@gmail.com",
            linkedin: "www.linkedin.com/in/jose-joel-ramirez-aguilera-853321359",
            github: "https://github.com/r4nd0mthings1-byte"
        },
        labels: {
            email: "Email",
            linkedin: "LinkedIn",
            github: "GitHub",
            technologies: "Tecnologías",
            tip: "Tip: Usa \"open {project-name}\" para ver más detalles",
            error: "Error",
            projectNotFound: "Proyecto no encontrado",
            useProjects: "Usa \"projects\" para ver la lista disponible",
            specifyProject: "Especifica el nombre del proyecto. Ejemplo: open sistema-control-acceso-caadi",
            commandNotFound: "Comando no encontrado",
            writeHelp: "Escribe 'help' para ver los comandos disponibles.",
            themeChanged: "Tema cambiado a",
            languageChanged: "Idioma cambiado a",
            availableThemes: "Temas disponibles: dark, light, saturno",
            availableLanguages: "Idiomas disponibles: es, en"
        }
    },

    // Contenido en inglés
    en: {
        welcome: "Welcome to my portfolio. Type 'help' to see the commands.",
        commands: {
            help: "Shows the list of available commands",
            about: "Shows personal information",
            skills: "Shows my technical skills",
            theme: "Changes the theme (dark, light, saturno)",
            lang: "Changes the language (es, en)",
            clear: "Clears the terminal"
        },
        about: "I am a Computer Systems Engineering student and web developer focused on creating functional and efficient solutions.\nI love learning and turning ideas into real projects.\nI have experience developing web applications using HTML, CSS, JavaScript, PHP, Java, and MySQL, as well as working with Git and Linux.\nI'm self-taught and persistent: If I don't know something, I learn it.\nMy goal is to join a team where I can contribute my skills, continue growing professionally, and build solutions that help people.",
        skills: {
            "Frontend": ["HTML", "CSS", "JavaScript"],
            "Backend": ["PHP", "Java"],
            "Database": ["MySQL"],
            "Tools": ["Git", "Linux"]
        },
        contact: {
            email: "tu-email@ejemplo.com",
            linkedin: "https://linkedin.com/in/tu-perfil",
            github: "https://github.com/tu-usuario"
        },
        labels: {
            email: "Email",
            linkedin: "LinkedIn",
            github: "GitHub",
            technologies: "Technologies",
            tip: "💡 Tip: Use \"open {project-name}\" to see more details",
            error: "Error",
            projectNotFound: "Project not found",
            useProjects: "Use \"projects\" to see the available list",
            specifyProject: "Specify the project name. Example: open sistema-control-acceso-caadi",
            commandNotFound: "Command not found",
            writeHelp: "Type 'help' to see the available commands.",
            themeChanged: "Theme changed to",
            languageChanged: "Language changed to",
            availableThemes: "Available themes: dark, light, saturno",
            availableLanguages: "Available languages: es, en"
        }
    }
};

// Función helper para obtener el contenido según el idioma actual
function getText(key) {
    const lang = CONFIG[CONFIG.currentLanguage];
    const keys = key.split('.');
    let value = lang;
    for (const k of keys) {
        value = value?.[k];
    }
    return value || key;
}
