# Chanuka Nadeeshan Photography Portfolio - Setup Guide

This project is built using HTML5, Vanilla JavaScript, and **Tailwind CSS v4**.

## 1. Project Requirements
Ensure you have Node.js and npm installed on your machine. Currently, the CSS is fully built and responsive, so no immediate action is required just to view the site.

## 2. Installation (npm)
If you want to edit the styles or recompile the CSS, install the latest Tailwind CSS v4 via terminal:
```bash
npm install tailwindcss@next @tailwindcss/cli@next
```

## 3. Configuration & Source File
In Tailwind CSS v4, the configuration is stored directly within the main CSS file using CSS variables. You can find all custom theme branding (fonts and colors) inside `src/input.css` inside the `@theme` block. 
*(Note: `tailwind.config.js` is no longer needed in v4!)*

## 4. Build Command
To compile the raw Tailwind CSS (`src/input.css`) into the minified production-ready output (`css/style.css`), run:
```bash
npx tailwindcss -i ./src/input.css -o ./css/style.css --minify
```

## 5. Viewing the Project
Simply open `index.html` or `gallery.html` in any modern web browser to view the portfolio. The CSS has already been built for you and is ready to load instantly!
