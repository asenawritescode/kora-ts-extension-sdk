// This manifest pins the Engine source revision and bytes used to generate
// engine-v2.ts. Regenerate it only when the Engine contract artifact changes.
export const ENGINE_CONTRACT_MANIFEST = {
  schemaVersion: 2,
  sourceRevision: 'c4c6ad6f4f8aeee1b11681339a8ba569d703d3cf',
  sourceTree: 'clean',
  artifact: 'contract/generated/engine-v2.ts',
  artifactSHA256: 'f16d9b5dc62afe24ec4ce553a250057b468d966c03e04fa768ca5e1c4ce8c7dd',
  schemaSHA256: '9c2ceee786c0b3c4d1c7b484a2ee37878229f6a95d0bac9adbfce97518e4430c',
} as const
