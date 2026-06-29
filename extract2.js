const fs = require('fs');

const html = fs.readFileSync('real_home.html', 'utf8');
const match = html.match(/tailwind\.config\s*=\s*(\{[\s\S]*?\})\s*<\/script>/);
if (!match) {
  console.log("No config found");
  process.exit(1);
}

let configStr = match[1];
const config = eval('(' + configStr + ')');
const theme = config.theme.extend;

let css = `@import "tailwindcss";

:root {
  --background: #fff8f3;
  --foreground: #1d1b18;
}

@theme {
`;

if (theme.colors) {
  for (const [key, value] of Object.entries(theme.colors)) {
    css += `  --color-${key}: ${value};\n`;
  }
}

if (theme.spacing) {
  for (const [key, value] of Object.entries(theme.spacing)) {
    css += `  --spacing-${key}: ${value};\n`;
  }
}

if (theme.fontFamily) {
  for (const [key, value] of Object.entries(theme.fontFamily)) {
    css += `  --font-${key}: "${value[0]}", serif;\n`;
  }
}

if (theme.fontSize) {
  for (const [key, value] of Object.entries(theme.fontSize)) {
    const size = value[0];
    const props = value[1];
    css += `  --text-${key}: ${size};\n`;
    if (props && props.lineHeight) {
      css += `  --text-${key}--line-height: ${props.lineHeight};\n`;
    }
    if (props && props.fontWeight) {
      css += `  --text-${key}--font-weight: ${props.fontWeight};\n`;
    }
    if (props && props.letterSpacing) {
      css += `  --text-${key}--letter-spacing: ${props.letterSpacing};\n`;
    }
  }
}

css += `}

body {
  background: var(--color-background);
  color: var(--color-on-surface);
  font-family: var(--font-body-md);
}

/* Material Symbols configuration */
.material-symbols-outlined {
  font-variation-settings:
  'FILL' 0,
  'wght' 400,
  'GRAD' 0,
  'opsz' 24;
}
`;
fs.writeFileSync('new_theme.css', css);
console.log("Success");
