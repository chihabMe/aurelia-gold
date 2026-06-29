const fs = require('fs');

function convertToJSX(html) {
  let mainContentMatch = html.match(/<main[^>]*>([\s\S]*?)<\/main>/i);
  if (!mainContentMatch) return null;
  let mainContent = mainContentMatch[1];
  
  // Replace class= with className=
  mainContent = mainContent.replace(/class=/g, 'className=');
  
  // Replace style attributes
  mainContent = mainContent.replace(/style="([^"]*)"/g, (match, p1) => {
    // Basic conversion for background-image
    if (p1.includes('background-image: url')) {
      const urlMatch = p1.match(/url\(['"]?([^)'"]+)['"]?\)/);
      if (urlMatch) {
        return `style={{ backgroundImage: "url('${urlMatch[1]}')" }}`;
      }
    }
    return match;
  });
  
  // Self-close tags
  mainContent = mainContent.replace(/<img([^>]*[^\/])>/g, '<img$1 />');
  mainContent = mainContent.replace(/<input([^>]*[^\/])>/g, '<input$1 />');
  mainContent = mainContent.replace(/<br>/g, '<br />');
  mainContent = mainContent.replace(/<hr>/g, '<hr />');
  
  return mainContent;
}

const files = ['stitch_atelier.html', 'stitch_contact_new.html', 'stitch_dashboard.html'];
for (const file of files) {
  if (fs.existsSync(file)) {
    const html = fs.readFileSync(file, 'utf8');
    const jsx = convertToJSX(html);
    if (jsx) {
      fs.writeFileSync(file + '.jsx', jsx);
      console.log(`Converted ${file}`);
    } else {
      console.log(`No <main> in ${file}`);
    }
  }
}
