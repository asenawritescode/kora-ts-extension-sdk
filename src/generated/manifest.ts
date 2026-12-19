// This manifest pins the Engine source revision and bytes used to generate
// engine-v2.ts. Regenerate it only when the Engine contract artifact changes.
export const ENGINE_CONTRACT_MANIFEST = {
  schemaVersion: 2,
  sourceRevision: '3af6f3add4e862f134fbfd1db30276dd88291871',
  sourceTree: 'clean',
  artifact: 'contract/generated/engine-v2.ts',
  artifactSHA256: '3e410ff41c09005234aea7ba2d7d33900dce8562e1926f385b0cb19185c00488',
  schemaSHA256: 'd0fc28184847ab024525fb3860b63e67976aa282c187d77ca3735feb77980a05',
} as const
