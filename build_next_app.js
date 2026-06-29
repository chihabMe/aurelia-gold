const fs = require('fs');

const routes = {
  '5d7501c9bfe6428a8811129e0e4bc941': 'src/app/page.tsx',
  '2bc695c11204442f982c5b16fd1e3662': 'src/app/dashboard/page.tsx',
  '4dbcdea34c5b429d8f93be6e6e7cc6cb': 'src/app/checkout/page.tsx',
  '51f162ed93474571ac5df222ec969139': 'src/app/investment/page.tsx',
  '5ee0672bd3bb4428a504c4fe19f707e5': 'src/app/product/page.tsx',
  'e231d97ce0f54c5bbe0e7c363b6c1490': 'src/app/shop/page.tsx',
  '16f634755b934020ac014bb886479860': 'src/app/consultation/page.tsx'
};

let globalColors = {};
let globalFonts = {};
let extraStyles = '';

for (const [id, route] of Object.entries(routes)) {
  const htmlFile = `${id}.html`;
  if (!fs.existsSync(htmlFile)) continue;
  
  const content = fs.readFileSync(htmlFile, 'utf8');
  
  // Extract tailwind config
  const twConfigMatch = content.match(/tailwind\.config\s*=\s*(\{[\s\S]*?\});/);
  if (twConfigMatch) {
    try {
      const jsonStr = twConfigMatch[1].replace(/([a-zA-Z0-9_-]+):/g, '"$1":').replace(/'/g, '"');
      // A simple regex extraction is safer:
      const colorsMatch = twConfigMatch[1].match(/"colors":\s*\{([\s\S]*?)\}/);
      if (colorsMatch) {
        const colorLines = colorsMatch[1].split('\n');
        for (const line of colorLines) {
          const parts = line.split(':');
          if (parts.length === 2) {
            const k = parts[0].replace(/["']/g, '').trim();
            const v = parts[1].replace(/["',]/g, '').trim();
            if (k && v) globalColors[k] = v;
          }
        }
      }
      
      const fontsMatch = twConfigMatch[1].match(/"fontFamily":\s*\{([\s\S]*?)\}/);
      if (fontsMatch) {
        const fontLines = fontsMatch[1].split('\n');
        for (const line of fontLines) {
          if (line.includes(':')) {
            const k = line.split(':')[0].replace(/["']/g, '').trim();
            const arrMatch = line.match(/\[(.*?)\]/);
            if (arrMatch) {
               globalFonts[k] = arrMatch[1].split(',').map(s => s.replace(/["']/g, '').trim()).join(', ');
            }
          }
        }
      }
    } catch(e) { console.error("Error parsing config", e); }
  }
  
  // Extract body
  const bodyMatch = content.match(/<body[^>]*>([\s\S]*)<\/body>/i);
  let bodyContent = bodyMatch ? bodyMatch[1] : '';
  
  // Clean up <script> tags inside body
  bodyContent = bodyContent.replace(/<script\b[^<]*(?:(?!<\/script>)<[^<]*)*<\/script>/gi, '');
  
  // For Next.js dangerouslySetInnerHTML we need to escape backticks and ${}
  bodyContent = bodyContent.replace(/`/g, '\\`').replace(/\$/g, '\\$');
  
  const dir = route.substring(0, route.lastIndexOf('/'));
  fs.mkdirSync(dir, { recursive: true });
  
  const componentCode = `export default function Page() {
  return (
    <div dangerouslySetInnerHTML={{ __html: \`${bodyContent}\` }} />
  );
}`;
  fs.writeFileSync(route, componentCode);
  console.log("Created", route);
}

// Generate globals.css
let globalsCss = `@import "tailwindcss";

:root {
  --background: #fff8f3;
  --foreground: #1d1b18;
}

@theme inline {
  --color-background: var(--background);
  --color-foreground: var(--foreground);
`;

for (const [k, v] of Object.entries(globalColors)) {
  globalsCss += `  --color-${k}: ${v};\n`;
}
for (const [k, v] of Object.entries(globalFonts)) {
  globalsCss += `  --font-${k}: ${v};\n`;
}

globalsCss += `}

@media (prefers-color-scheme: dark) {
  :root {
    --background: #1d1b18;
    --foreground: #fff8f3;
  }
}

body {
  background: var(--background);
  color: var(--foreground);
  font-family: var(--font-body, Arial, sans-serif);
}

/* Material Symbols configuration */
.material-symbols-outlined {
  font-variation-settings:
  'FILL' 0,
  'wght' 400,
  'GRAD' 0,
  'opsz' 24
}
`;

fs.writeFileSync('src/app/globals.css', globalsCss);
console.log("Updated globals.css");

// Update layout to add google fonts
const layoutCode = `import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Aurelia Gold",
  description: "Aurelia Gold E-commerce",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&display=swap" rel="stylesheet" />
        <link href="https://fonts.googleapis.com/css2?family=EB+Garamond:wght@400;500;600;700&family=Manrope:wght@400;500;600;700&display=swap" rel="stylesheet" />
      </head>
      <body>
        {children}
      </body>
    </html>
  );
}
`;
fs.writeFileSync('src/app/layout.tsx', layoutCode);
console.log("Updated layout.tsx");

