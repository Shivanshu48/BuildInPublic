// Type exports only — no JSX, no component exports.
// Route definitions live in App.tsx to avoid React Fast Refresh invalidation.
export type Path = '/' | '/profile' | '/vault' | '/timeline' | '/skills' | '/login';
export type Params = Record<string, string | undefined>;
