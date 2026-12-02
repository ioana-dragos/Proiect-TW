export const navItems = [
  { name: 'Acasă', path: '/' },
  { name: 'Capitole', path: '/capitole' },
  { name: 'Exerciții', path: '/exercitii' },
  { name: 'Quiz', path: '/quiz' },
  { name: 'Progres', path: '/progres' },
  { name: 'Plan de studiu', path: '/plan-studiu' },
  { name: 'Administrator', path: '/admin', role: 'PROFESOR' }
];

/**
 * @param {string} currentPath
 * @param {string} itemPath
 */
export function isRouteActive(currentPath, itemPath) {
  if (itemPath === '/') {
    return currentPath === '/';
  }
  return currentPath.startsWith(itemPath);
}