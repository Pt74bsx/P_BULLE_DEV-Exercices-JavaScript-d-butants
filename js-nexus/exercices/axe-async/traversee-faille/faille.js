// @ts-check

/**
 * Charge un fragment fourni par une fonction asynchrone.
 *
 * @param {*} loader
 *
 */
export async function loadFragment(loader) {
  return await loader();
}

/**
 *
 * @param {*} loader
 *
 */
export async function fragmentStatus(loader) {
  const value = await loader();

  return `Fragment reçu : ${value}`;
}

/**
 * Charge un fragment et gère une éventuelle erreur.
 *
 * @param {*} loader
 */
export async function safeLoad(loader) {
  try {
    return await loader();
  } catch {
    return "Fragment indisponible";
  }
}

/**
 * Charge deux fragments successivement.
 *
 * @param {*} firstLoader
 * @param {*} secondLoader
 */
export async function loadSequence(firstLoader, secondLoader) {
  const first = await firstLoader();
  const second = await secondLoader();

  return [first, second];
}

/**
 * Vérifie l'état d'un portail distant et gère les erreurs.
 *
 * @param {*} loader
 */
export async function openPortal(loader) {
  try {
    const value = await loader();

    if (value) {
      return "Portail ouvert";
    } else {
      return "Portail fermé";
    }
  } catch {
    return "Erreur temporelle";
  }
}
