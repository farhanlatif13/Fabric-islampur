const fs = require('fs');
const path = require('path');

const dir = path.join('frontend', 'src', 'pages', 'seller');
const files = fs.readdirSync(dir).filter(f => f.endsWith('.tsx')).map(f => path.join(dir, f));

for (const file of files) {
  let content = fs.readFileSync(file, 'utf8');

  // 1. glass-card / glass-panel -> sb-card / sb-panel
  content = content.replace(/\bglass-card\b/g, 'sb-card');
  content = content.replace(/\bglass-panel\b/g, 'sb-panel');

  // 2. Remove shadows
  content = content.replace(/\bshadow-(?:sm|md|lg|xl|2xl|none|inner|dash-[a-zA-Z]+(?:\/\d+)?)\b/g, '');
  content = content.replace(/\bshadow\b/g, '');

  // 3. Inputs
  // Remove tailwind focus rings globally
  content = content.replace(/\bfocus:ring-(?:[a-zA-Z0-9/-]+)\b/g, '');
  content = content.replace(/\bfocus:border-(?:[a-zA-Z0-9/-]+)\b/g, '');
  content = content.replace(/\bfocus:ring\b/g, '');
  
  // Inject sb-input, sb-select, sb-textarea into tags
  // Using [\s\S]*? for non-greedy match across lines
  content = content.replace(/<input([^>]*)className=(["']|{`)([\s\S]*?)(["']|`})/g, (match, before, quoteOpen, classes, quoteClose) => {
      let newClasses = classes;
      if (!newClasses.includes('sb-input')) {
          newClasses = 'sb-input ' + newClasses;
      }
      return `<input${before}className=${quoteOpen}${newClasses}${quoteClose}`;
  });

  content = content.replace(/<select([^>]*)className=(["']|{`)([\s\S]*?)(["']|`})/g, (match, before, quoteOpen, classes, quoteClose) => {
      let newClasses = classes;
      if (!newClasses.includes('sb-select')) {
          newClasses = 'sb-select ' + newClasses;
      }
      return `<select${before}className=${quoteOpen}${newClasses}${quoteClose}`;
  });

  content = content.replace(/<textarea([^>]*)className=(["']|{`)([\s\S]*?)(["']|`})/g, (match, before, quoteOpen, classes, quoteClose) => {
      let newClasses = classes;
      if (!newClasses.includes('sb-textarea')) {
          newClasses = 'sb-textarea ' + newClasses;
      }
      return `<textarea${before}className=${quoteOpen}${newClasses}${quoteClose}`;
  });

  // 4. Buttons
  content = content.replace(/<button([^>]*)className=(["']|{`)([\s\S]*?)(["']|`})/g, (match, before, quoteOpen, classes, quoteClose) => {
      let newClasses = classes;
      
      const isPrimary = newClasses.includes('bg-primary') || newClasses.includes('bg-dash-accent');
      // Secondary buttons typically have border and are transparent or lightly colored
      const isSecondary = (newClasses.includes('border') && (newClasses.includes('text-dash-text') || newClasses.includes('text-dash-subtext'))) || newClasses.includes('border-white/10');
      
      if (isPrimary) {
          if (!newClasses.includes('sb-btn-primary')) newClasses = 'sb-btn-primary ' + newClasses;
          newClasses = newClasses.replace(/\bbg-primary(?:\/[0-9]+)?\b/g, '')
                                 .replace(/\bbg-dash-accent(?:\/[0-9]+)?\b/g, '')
                                 .replace(/\btext-white\b/g, '')
                                 .replace(/\btext-black\b/g, '')
                                 .replace(/\bhover:bg-[a-zA-Z0-9/-]+\b/g, '');
      } else if (isSecondary && !isPrimary) {
          if (!newClasses.includes('sb-btn-secondary')) newClasses = 'sb-btn-secondary ' + newClasses;
          newClasses = newClasses.replace(/\bbg-[a-zA-Z0-9/-]+\b/g, '')
                                 .replace(/\btext-[a-zA-Z0-9/-]+\b/g, '')
                                 .replace(/\bhover:bg-[a-zA-Z0-9/-]+\b/g, '')
                                 .replace(/\bborder(?:-[a-zA-Z0-9/-]+)?\b/g, '');
      }

      // cleanup spaces
      newClasses = newClasses.replace(/\s+/g, ' ').trim();
      return `<button${before}className=${quoteOpen}${newClasses}${quoteClose}`;
  });

  // Cleanup spaces
  content = content.replace(/className=(["']|{`)\s+/g, 'className=$1');
  content = content.replace(/\s+(["']|`})/g, '$1');

  fs.writeFileSync(file, content, 'utf8');
}
console.log('Refactoring complete.');