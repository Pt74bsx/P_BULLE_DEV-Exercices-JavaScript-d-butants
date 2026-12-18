// @ts-check

/**
 * Valide une quantité d'énergie.
 *
 * @param {*} energy
 */
export function validateEnergy(energy) {
  if (energy < 0) {
    throw new Error("Énergie invalide");
  } else {
    return energy;
  }
}

/**
 * Vérifie une énergie sans propager l'exception.
 */
export function safeEnergyCheck(energy) {
  try {
    validateEnergy(energy);

    return "Énergie valide";
  } catch (Error) {
    return "Énergie invalide";
  }
}

/**
 * Valide un code de porte autorisé.
 */
export function validateGateCode(code) {
  switch (code) {
    case "ALPHA":
      return "ALPHA";

    case "BETA":
      return "BETA";

    case "OMEGA":
      return "OMEGA";

    default:
      throw new Error("Code inconnu");
  }
}

/**
 * Vérifie un code de porte sans propager l'exception.
 */
export function safeGateCheck(code) {
  try {
    validateGateCode(code);

    return "Code accepté";
  } catch (Error) {
    return "Code refusé";
  }
}

/**
 * Compte les tentatives valides représentées par `A` ou `B`.
 */
export function countValidAttempts(text) {
  let counter = 0;

  for (const value of text) {
    if (value === "A" || value === "B") {
      counter++;
    }
  }

  return counter;
}

/**
 * Compte les tentatives effectuées jusqu'au troisième `X` ou à la fin.
 */
export function attemptsBeforeLock(sequence) {
  let invalideTry = 0;
  let counterTry = 0;

  for (const value of sequence) {
    if (value === "X") {
      invalideTry++;
      counterTry++;
    } else if (value === "V") {
      counterTry++;
    }

    if (invalideTry === 3) {
      break;
    }
  }

  return counterTry;
}
