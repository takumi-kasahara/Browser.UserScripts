// jsdom lacks the Greasemonkey API.
if (typeof (globalThis as { GM?: unknown }).GM === 'undefined') {
  (globalThis as { GM?: unknown }).GM = {
    getValue: async () => JSON.stringify([]),
    setValue: async () => undefined,
    deleteValue: async () => undefined,
    notification: () => undefined,
    openInTab: () => undefined,
    setClipboard: () => undefined,
  };
}
