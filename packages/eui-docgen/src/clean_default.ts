/** No quotes around strings, to match how the props table shows defaults. */
export const cleanDefault = (value: string | undefined) =>
  value?.trim().replace(/^(['"`])(.*)\1$/s, '$2');
