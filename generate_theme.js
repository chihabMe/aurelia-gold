const fs = require('fs');

const html = fs.readFileSync('real_home.html', 'utf8');
const match = html.match(/tailwind\.config = (\{[\s\S]*?\});/);
if (!match) {
  console.log("No config found");
  process.exit(1);
}

const configStr = match[1];
const config = eval('(' + configStr + ')');
const theme = config.theme.extend;

let css = `@import "tailwindcss";\n\n@theme {\n`;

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
    css += `  --font-${key}: ${value[0].replace(/ /g, ', ')};\n`;
  }
}

css += `}\n`;
console.log(css);
