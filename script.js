class Terminal {
    constructor() {
        this.terminal = document.getElementById('terminal');
        this.input = document.getElementById('input');
        this.welcome = document.getElementById('welcome');
        this.asciiArt = document.getElementById('ascii-art');
        this.history = [];
        this.historyIndex = -1;
        this.currentLine = null;

        this.init();
    }

    init() {
        const savedTheme = localStorage.getItem('portfolio-theme') || CONFIG.defaultTheme;
        const savedLang = localStorage.getItem('portfolio-language') || CONFIG.defaultLanguage;
        
        this.setTheme(savedTheme);
        CONFIG.currentLanguage = savedLang;
        
        this.asciiArt.textContent = CONFIG.asciiArt;
        
        const welcomeText = getText('welcome');
        this.typeWriter(welcomeText, this.welcome, () => {
            this.addLine();
        });
        
        // Prevenir saltos de línea en contenteditable
        this.input.addEventListener('keydown', (e) => {
            if (e.key === 'Enter') {
                e.preventDefault();
                this.handleKeyDown(e);
            } else {
                this.handleKeyDown(e);
            }
        });
        
        // Prevenir que se pegue contenido con saltos de línea
        this.input.addEventListener('paste', (e) => {
            e.preventDefault();
            const text = (e.clipboardData || window.clipboardData).getData('text');
            const plainText = text.replace(/\n/g, ' ').replace(/\r/g, '');
            document.execCommand('insertText', false, plainText);
        });
        
        // Enfocar el input al hacer clic
        this.input.addEventListener('click', () => {
            this.focusInput();
        });
        
        // Enfocar automáticamente
        this.focusInput();
        
        const modal = document.getElementById('project-modal');
        const modalClose = document.getElementById('modal-close');
        
        modalClose.addEventListener('click', () => this.closeModal());
        modal.addEventListener('click', (e) => {
            if (e.target === modal) {
                this.closeModal();
            }
        });

        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && modal.classList.contains('show')) {
                this.closeModal();
            }
        });
    }

    typeWriter(text, element, callback, speed = 3) {
        element.textContent = '';
        let index = 0;

        const type = () => {
            if (index < text.length) {

                if (text.charAt(index) === '\n') {
                    element.textContent += '\n';
                } else {
                    element.textContent += text.charAt(index);
                }
                index++;
                setTimeout(type, speed);
            } else {
                if (callback) callback();
            }
        };

        type();
    }

    typeWriterHTML(html, element, callback, speed = 2) {
        element.innerHTML = '';
        let index = 0;
        let currentHTML = '';
        let inTag = false;

        const type = () => {
            if (index < html.length) {
                const char = html.charAt(index);
                
                // Detectar inicio de tag HTML
                if (char === '<') {
                    inTag = true;
                    // Encontrar el final del tag
                    const tagEnd = html.indexOf('>', index);
                    if (tagEnd !== -1) {
                        currentHTML += html.substring(index, tagEnd + 1);
                        index = tagEnd + 1;
                        inTag = false;
                    } else {
                        currentHTML += char;
                        index++;
                    }
                } else {
                    currentHTML += char;
                    index++;
                }
                
                element.innerHTML = currentHTML;
                setTimeout(type, inTag ? 10 : speed); // Más rápido para tags HTML
            } else {
                if (callback) callback();
            }
        };

        type();
    }

    focusInput() {
        this.input.focus();
        // Mover el cursor al final del contenido
        const range = document.createRange();
        const selection = window.getSelection();
        range.selectNodeContents(this.input);
        range.collapse(false);
        selection.removeAllRanges();
        selection.addRange(range);
    }

    handleKeyDown(e) {
        if (e.key === 'Enter') {
            e.preventDefault();
            this.executeCommand();
        } else if (e.key === 'ArrowUp') {
            e.preventDefault();
            this.navigateHistory(-1);
        } else if (e.key === 'ArrowDown') {
            e.preventDefault();
            this.navigateHistory(1);
        } else if (e.key === 'Tab') {
            e.preventDefault();
            this.autoComplete();
        }
    }

    navigateHistory(direction) {
        if (this.history.length === 0) return;

        if (direction === -1) {
            if (this.historyIndex < this.history.length - 1) {
                this.historyIndex++;
            }
        } else {
            if (this.historyIndex > 0) {
                this.historyIndex--;
            } else if (this.historyIndex === 0) {
                this.historyIndex = -1;
                this.input.textContent = '';
                this.focusInput();
                return;
            }
        }

        if (this.historyIndex >= 0) {
            this.input.textContent = this.history[this.history.length - 1 - this.historyIndex];
            this.focusInput();
        }
    }

    autoComplete() {
        const inputText = this.input.textContent.toLowerCase().trim();
        const commands = ['help', 'about', 'skills', 'contact', 'clear', 'theme', 'lang'];
        
        for (const cmd of commands) {
            if (cmd.startsWith(inputText) && inputText.length > 0) {
                this.input.textContent = cmd;
                this.focusInput();
                break;
            }
        }
    }

    addLine() {
        const line = document.createElement('div');
        line.className = 'terminal-line';
        this.currentLine = line;
        this.terminal.insertBefore(line, this.terminal.lastElementChild);
    }

    executeCommand() {
        const command = this.input.textContent.trim();
        
        if (command === '') {
            this.addLine();
            this.input.textContent = '';
            this.focusInput();
            return;
        }

        // Guardar en historial
        this.history.push(command);
        this.historyIndex = -1;

        // Mostrar comando ejecutado
        const commandLine = document.createElement('div');
        commandLine.className = 'command-history';
        commandLine.innerHTML = `<span class="prompt">user@portfolio ~ $</span><span class="command">${this.escapeHtml(command)}</span>`;
        this.terminal.insertBefore(commandLine, this.terminal.lastElementChild);

        // Procesar comando
        this.processCommand(command);

        // Limpiar input y agregar nueva línea
        this.input.textContent = '';
        this.addLine();
        this.focusInput();

        // Scroll al final
        this.terminal.scrollTop = this.terminal.scrollHeight;
    }

    processCommand(command) {
        const parts = command.toLowerCase().split(' ');
        const cmd = parts[0];
        const args = parts.slice(1);

        const output = document.createElement('div');
        output.className = 'output';

        switch (cmd) {
            case 'help':
                this.showHelp(output);
                break;
            case 'about':
                this.showAbout(output);
                break;
            case 'skills':
                this.showSkills(output);
                break;
            case 'open':
                if (args.length > 0) {
                    this.openProject(args.join('-'), output);
                } else {
                    output.className = 'output error';
                    const errorText = getText('labels.specifyProject');
                    this.typeWriter(errorText, output);
                }
                break;
            case 'contact':
                this.showContact(output);
                break;
            case 'theme':
                if (args.length > 0) {
                    this.changeTheme(args[0], output);
                } else {
                    output.className = 'output info';
                    const themesText = getText('labels.availableThemes');
                    this.typeWriter(themesText, output);
                }
                break;
            case 'lang':
                if (args.length > 0) {
                    this.changeLanguage(args[0], output);
                } else {
                    output.className = 'output info';
                    const langsText = getText('labels.availableLanguages');
                    this.typeWriter(langsText, output);
                }
                break;
            case 'clear':
                this.clearTerminal();
                return;
            default:
                output.className = 'output error';
                const errorMsg = `${getText('labels.commandNotFound')}: ${cmd}. ${getText('labels.writeHelp')}`;
                this.typeWriter(errorMsg, output);
        }

        if (cmd !== 'clear') {
            this.terminal.insertBefore(output, this.terminal.lastElementChild);
            this.terminal.scrollTop = this.terminal.scrollHeight;
        }
    }

    showHelp(output) {
        output.className = 'output info';
        const commands = getText('commands');
        const commandsList = [
            { cmd: 'help', desc: commands.help },
            { cmd: 'about', desc: commands.about },
            { cmd: 'skills', desc: commands.skills },
            { cmd: 'contact', desc: commands.contact },
            { cmd: 'theme {dark|light|saturno}', desc: commands.theme },
            { cmd: 'lang {es|en}', desc: commands.lang },
            { cmd: 'clear', desc: commands.clear }
        ];

        let html = '<ul class="command-list">';
        commandsList.forEach(c => {
            html += `<li><strong>${c.cmd}</strong> - ${c.desc}</li>`;
        });
        html += '</ul>';

        this.typeWriterHTML(html, output);
    }

    showAbout(output) {
        output.className = 'output info';
        const aboutText = getText('about');
        this.typeWriter(aboutText, output);
    }

    showSkills(output) {
        output.className = 'output info';
        const skills = getText('skills');
        let html = '<div>';
        
        Object.keys(skills).forEach(category => {
            html += `<div class="skills-category">`;
            html += `<div class="skills-category-title">${category}:</div>`;
            html += '<ul class="skills-list">';
            skills[category].forEach(skill => {
                html += `<li>${skill}</li>`;
            });
            html += '</ul></div>';
        });
        
        html += '</div>';
        this.typeWriterHTML(html, output);
    }

    showProjects(output) {
        output.className = 'output info';
        const projects = getText('projects');
        
        if (projects.length === 0) {
            const noProjects = getText('labels.noProjects') || "No hay proyectos disponibles.";
            this.typeWriter(noProjects, output);
            return;
        }

        let html = '<ul class="projects-list">';
        projects.forEach(project => {
            const shortDesc = project.description.split('.')[0];
            html += `<li><strong>${this.escapeHtml(project.name)}</strong> — ${this.escapeHtml(shortDesc)} — (${this.escapeHtml(project.technologies)})</li>`;
        });
        html += '</ul>';
        html += `<br><span style="color: var(--blue);">${getText('labels.tip')}</span>`;
        
        this.typeWriterHTML(html, output);
    }

    openProject(projectId, output) {
        const projects = getText('projects');
        const project = projects.find(p => p.id === projectId);
        
        if (!project) {
            output.className = 'output error';
            const errorText = `${getText('labels.projectNotFound')}: ${projectId}. ${getText('labels.useProjects')}`;
            this.typeWriter(errorText, output);
            this.terminal.insertBefore(output, this.terminal.lastElementChild);
            return;
        }

        // Mostrar modal
        const modal = document.getElementById('project-modal');
        const modalBody = document.getElementById('modal-body');
        
        let html = '';
        if (project.image) {
            html += `<img src="${project.image}" alt="${this.escapeHtml(project.name)}" class="project-image" onerror="this.style.display='none'">`;
        }
        html += `<h2 class="project-title">${this.escapeHtml(project.name)}</h2>`;
        html += `<p class="project-description">${this.escapeHtml(project.description)}</p>`;
        html += `<div class="project-tech"><strong>${getText('labels.technologies')}:</strong> ${this.escapeHtml(project.technologies)}</div>`;
        html += '<div class="project-links">';
        if (project.github) {
            html += `<a href="${project.github}" target="_blank" class="project-link"> GitHub</a>`;
        }
        if (project.demo) {
            html += `<a href="${project.demo}" target="_blank" class="project-link"> Demo</a>`;
        }
        html += '</div>';

        modalBody.innerHTML = html;
        modal.classList.add('show');
        this.input.blur();
    }

    showContact(output) {
        output.className = 'output info';
        const contact = getText('contact');
        const labels = getText('labels');
        
        let html = '<ul class="contact-info">';
        html += `<li><strong>${labels.email}:</strong> <a href="mailto:${contact.email}" target="_blank" class="contact-link">${this.escapeHtml(contact.email)}</a></li>`;
        html += `<li><strong>${labels.linkedin}:</strong> <a href="${contact.linkedin}" target="_blank" class="contact-link">${this.escapeHtml(contact.linkedin)}</a></li>`;
        html += `<li><strong>${labels.github}:</strong> <a href="${contact.github}" target="_blank" class="contact-link">${this.escapeHtml(contact.github)}</a></li>`;
        html += '</ul>';

        this.typeWriterHTML(html, output);
    }

    changeTheme(theme, output) {
        const themes = ['dark', 'light', 'saturno'];
        theme = theme.toLowerCase();
        
        if (!themes.includes(theme)) {
            output.className = 'output error';
            const errorText = `${getText('labels.error')}: Tema no válido. ${getText('labels.availableThemes')}`;
            this.typeWriter(errorText, output);
            this.terminal.insertBefore(output, this.terminal.lastElementChild);
            return;
        }

        this.setTheme(theme);
        CONFIG.currentTheme = theme;
        localStorage.setItem('portfolio-theme', theme);
        
        output.className = 'output success';
        const successText = `${getText('labels.themeChanged')} ${theme}`;
        this.typeWriter(successText, output);
        this.terminal.insertBefore(output, this.terminal.lastElementChild);
        
        // Si es tema saturno, mostrar ASCII
        if (theme === 'saturno') {
            setTimeout(() => {
                const saturnoOutput = document.createElement('div');
                saturnoOutput.className = 'output info';
                saturnoOutput.innerHTML = `<div class="saturno-ascii">${CONFIG.saturnoAscii}</div><div class="saturno-title"></div>`;
                this.terminal.insertBefore(saturnoOutput, this.terminal.lastElementChild);
                this.terminal.scrollTop = this.terminal.scrollHeight;
            }, 500);
        }
    }

    setTheme(theme) {
        document.body.className = `theme-${theme}`;
    }

    changeLanguage(lang, output) {
        const languages = ['es', 'en'];
        lang = lang.toLowerCase();
        
        if (!languages.includes(lang)) {
            output.className = 'output error';
            const errorText = `${getText('labels.error')}: Idioma no válido. ${getText('labels.availableLanguages')}`;
            this.typeWriter(errorText, output);
            this.terminal.insertBefore(output, this.terminal.lastElementChild);
            return;
        }

        CONFIG.currentLanguage = lang;
        localStorage.setItem('portfolio-language', lang);
        
        output.className = 'output success';
        const langName = lang === 'es' ? 'Español' : 'English';
        const successText = `${getText('labels.languageChanged')} ${langName}`;
        this.typeWriter(successText, output);
        this.terminal.insertBefore(output, this.terminal.lastElementChild);
    }

    clearTerminal() {
        const outputs = this.terminal.querySelectorAll('.output, .command-history, .welcome-message');
        outputs.forEach(el => el.remove());
        // Mantener ASCII art
        this.addLine();
    }

    closeModal() {
        const modal = document.getElementById('project-modal');
        modal.classList.remove('show');
        this.focusInput();
    }

    escapeHtml(text) {
        const div = document.createElement('div');
        div.textContent = text;
        return div.innerHTML;
    }
}

// Inicializar terminal cuando el DOM esté listo
document.addEventListener('DOMContentLoaded', () => {
    new Terminal();
});
