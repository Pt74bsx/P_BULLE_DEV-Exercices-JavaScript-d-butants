// @ts-check

/**
 * Ajoute un artefact à l'inventaire.
 *
 * @param {*} inventory
 * @param {string} artifact
 */
export function addArtifact(inventory, artifact) {
  inventory.push(artifact);

  return inventory;
}

/**
 * Retire le dernier artefact de l'inventaire.
 *
 * @param {*} inventory
 */
export function removeLastArtifact(inventory) {
  const lastArtifact = inventory.pop();

  return lastArtifact;
}

/**
 * Remplace un artefact à une position donnée.
 *
 * @param {*} inventory
 * @param {*} index
 * @param {*} artifact
 */
export function replaceArtifact(inventory, index, artifact) {
  inventory.splice(index, 1, artifact);

  return inventory;
}

/**
 * Recherche un artefact par son nom.
 *
 * @param {string[]} inventory
 * @param {string} name
 *
 * @returns {*}
 */
export function findArtifact(inventory, name) {
  return inventory.find((element) => element === name);
}

/**
 * Normalise le nom d'un artefact.
 *
 * @param {string} name Nom d'un artefact
 *
 * @returns {string} Nom normalisé
 */
export function normalizeArtifactName(name) {
  return name.toLowerCase().trim();
}

/**
 * Indique si un code commence par le préfixe des Archives.
 *
 * @param {string} code
 *
 * @returns {boolean} Code commence par "ARC-42"
 */
export function isArchiveCode(code) {
  return code.startsWith("ARC-42");
}
