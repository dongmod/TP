import { items } from '../features/items/items.data';

/**
 * Rechercher des cafés par nom
 * @param {Object} params
 * @param {string} params.name - Nom du café à rechercher
 * @returns {Array}
 */
export function getCafes({ name,
  milk,
  intensity } = {}) {
  // Si aucun filtre → retourner tous les cafés
  if (!name) {
    return items;
  }

  const search = name.toLowerCase();

  return items.filter(cafe =>
    cafe.name.toLowerCase().includes(search) ||
        cafe.type.toLowerCase().includes(search) ||
    cafe.origin.toLowerCase().includes(search)
  );
}
