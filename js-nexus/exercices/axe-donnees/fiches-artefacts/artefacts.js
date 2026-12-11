// @ts-check

/**
 * Crée une fiche d'artefact.
 *
 * @param {number} id
 * @param {string} name
 * @param {number} power
 */
export function createArtifact(id, name, power) {
  const object = { id: id, name: name, power: power };

  return object;
}

/**
 * Construit le libellé d'un artefact.
 *
 * @param {*} artifact
 */
export function artifactLabel(artifact) {
  return `${artifact.name} (${artifact.power})`;
}

/**
 * Crée une copie d'un artefact avec une puissance augmentée.
 *
 * @param {*} artifact
 * @param {number} bonus
 */
export function upgradeArtifact(artifact, bonus) {
  let newObject = { ...artifact };
  newObject.power = newObject.power + bonus;

  return newObject;
}

/**
 * Crée une copie archivée d'un artefact.
 *
 * @param {*} artifact
 */
export function archiveArtifact(artifact) {
  let newObject = { ...artifact };
  newObject.archived = true;

  return newObject;
}

/**
 * Convertit un artefact en chaîne JSON.
 *
 * @param {*} artifact
 */
export function toJson(artifact) {
  return JSON.stringify(artifact);
}

/**
 * Recrée un artefact à partir d'une chaîne JSON.
 *
 * @param {string} text
 */
export function fromJson(text) {
  return JSON.parse(text);
}
