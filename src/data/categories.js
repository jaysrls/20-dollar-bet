// Every .json file in ./categories is picked up automatically.
// To add a category, add a file there. No code changes needed.
const files = import.meta.glob('./categories/*.json', { eager: true, import: 'default' });

export const categories = Object.keys(files)
  .sort()
  .map((path) => ({ id: path, ...files[path] }));
