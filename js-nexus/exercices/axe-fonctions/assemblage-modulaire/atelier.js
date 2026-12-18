// @ts-check

// TODO : importer calculateEnergy et multiplyEnergy depuis energie.js
import { calculateEnergy, multiplyEnergy } from "./energie.js";

// TODO : importer formatResult depuis messages.js
import { formatResult } from "./messages.js";

/**
 * Crée une synthèse à partir d'une énergie de base et d'un bonus.
 */
export function createSynthesis(name, base, bonus = 0) {
  let energy = calculateEnergy(base, bonus);

  return formatResult(name, energy);
}

/**
 * Crée une synthèse avec une énergie multipliée.
 */
export function createBoostedSynthesis(name, base, factor = 2) {
  let energy = multiplyEnergy(base, factor);

  return formatResult(name, energy);
}
