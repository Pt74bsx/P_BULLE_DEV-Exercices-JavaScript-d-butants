// @ts-check

/**
 * Représente une découverte conservée dans les Archives.
 */
export class Discovery {
  /**
   * Crée une nouvelle découverte.
   *
   * @param {string} name Nom de la découverte
   * @param {Date} date Date de la découverte
   * @param {number} importance Importance de la découverte
   */
  constructor(name, date, importance) {
    this.name = name;
    this.date = date;
    this.importance = importance;
  }

  /**
   * Indique si la découverte est importante.
   */
  isImportant() {
    return this.importance >= 4;
  }

  /**
   * Retourne l'année de la découverte.
   */
  year() {
    return this.date.getFullYear();
  }
}

/**
 * Calcule le nombre de jours entre deux dates.
 *
 * @param {number} date1
 * @param {number} date2
 *
 * @returns {number}
 */
export function daysBetween(date1, date2) {
  return Math.abs((date1 - date2) / (1000 * 60 * 60 * 24));
}

/**
 * Recherche une découverte par son nom.
 *
 * @param {Discovery[]} discoveries
 * @param {string} name
 *
 * @returns {*}
 */
export function findDiscovery(discoveries, name) {
  return discoveries.find((inputName) => inputName.name === name);
}

/**
 * Construit un résumé d'une découverte.
 *
 * @param {Discovery} discovery Découverte
 *
 * @returns {string} Résumé de la découverte
 */
export function discoverySummary(discovery) {
  const name = discovery.name;
  const date = discovery.date;

  return `${name} - ${date.getFullYear()}`;
}
