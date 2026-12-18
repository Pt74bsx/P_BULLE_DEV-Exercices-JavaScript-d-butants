// @ts-check

export const MAX_DRONES_PER_CORRIDOR = 5;

/**
 * Valide une altitude autorisée.
 *
 * @param {number} altitude Liste sous forme de nombre avec les altitudes
 *
 * @returns {number} Retourne sois altitude sois une erreur
 */
export function validateAltitude(altitude) {
  switch (altitude) {
    case 50:
      return altitude;

    case 100:
      return altitude;

    case 150:
      return altitude;

    default:
      throw new Error(`Altitude interdite : ${altitude} m`);
  }
}

/**
 * Compte les drones présents à une altitude.
 *
 * @param {[]} altitudes Liste de drone avec leurs altitude
 * @param {number} altitude Liste sous forme de nombre avec les altitudes
 *
 * @returns {number} Retourne le nombre de drone volant à la meme altitude que altitude
 */
export function countAtAltitude(altitudes, altitude) {
  let counter = 0;

  for (const element of altitudes) {
    if (element === altitude) {
      counter++;
    }
  }

  return counter;
}

/**
 * Vérifie qu'un couloir ne dépasse pas sa capacité.
 *
 * @param {[]} altitudes Liste de drone avec leurs altitude
 * @param {number} altitude Liste sous forme de nombre avec les altitudes
 *
 * @returns {number} Retourne le nombre de drone volant à la meme altitude que altitude ou une erreur
 */
export function checkCorridor(altitudes, altitude) {
  let counter = countAtAltitude(altitudes, altitude);

  if (counter > 5) {
    throw new Error(`Collision à ${altitude} m`);
  } else {
    return counter;
  }
}

/**
 * Vérifie les altitudes et la capacité de tous les couloirs.
 *
 * @param {[]} altitudes Liste de drone avec leurs altitude
 *
 * @returns {string} Retourne une confirmation
 */
export function checkAirspace(altitudes) {
  const altitude = [50, 100, 150];

  altitudes.forEach(validateAltitude);

  altitudes.forEach((altitude) => {
    altitudes.forEach(() => checkCorridor(altitudes, altitude));
  });

  return "Espace aérien sûr";
}

/**
 * Produit un rapport sans propager les erreurs de validation.
 *
 * @param {[]} altitudes Liste de drone avec leurs altitude
 *
 * @returns {string}
 */
export function airspaceReport(altitudes) {
  try {
    return checkAirspace(altitudes);
  } catch (Error) {
    // @ts-ignore
    return `Alerte : ${Error.message}`;
  }
}
