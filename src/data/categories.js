export const categories = [
  { id: 'all', name: 'Barchasi', icon: '📚' },
  { id: 'frontend', name: 'Frontend', icon: '🖥️' },
  { id: 'backend', name: 'Backend', icon: '⚙️' },
  { id: 'mobile', name: 'Mobil', icon: '📱' },
  { id: 'database', name: 'Ma\'lumotlar bazasi', icon: '🗄️' },
  { id: 'systems', name: 'Tizimlar', icon: '💻' },
];

export function getCategoryById(id) {
  return categories.find((c) => c.id === id);
}
