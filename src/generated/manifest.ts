// This manifest pins the Engine source revision and bytes used to generate
// engine-v2.ts. Regenerate it only when the Engine contract artifact changes.
export const ENGINE_CONTRACT_MANIFEST = {
  schemaVersion: 2,
  sourceRevision: '81951cb69a55c99e24020805cd346f6684d875fc',
  sourceTree: 'clean',
  artifact: 'contract/generated/engine-v2.ts',
  artifactSHA256: '8dde44dd2fe3e87d533aefa39153c45c02a618cf8acbc1aa2e03b8c40b6dea5e',
  schemaSHA256: '7eea42b95af6f66526981af24baa265aa68c00400e1cd8ce00a6ebba9b2f7140',
} as const
