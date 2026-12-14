const MARKER_OPEN = '\u27e6';
const MARKER_CLOSE = '\u27e7';

/** The marker of an attribute that reads a story arg, such as `fill={fill}`. */
exports.snippetMarker = (attribute, prop) =>
  `${MARKER_OPEN}${attribute}|${prop}${MARKER_CLOSE}`;

const MARKER = new RegExp(
  `(\\s*)${MARKER_OPEN}([^|]+)\\|([^${MARKER_CLOSE}]+)${MARKER_CLOSE}`,
  'g'
);

/**
 * Fills the markers of a snippet template with arg values: `true` becomes a
 * bare attribute, a string `name="value"`, and an unset prop is dropped.
 */
exports.renderSnippetTemplate = (template, values) =>
  template.replace(MARKER, (_, space, attribute, prop) => {
    const value = values[prop];
    if (value === undefined) return '';
    if (value === true) return `${space}${attribute}`;
    return typeof value === 'string'
      ? `${space}${attribute}="${value}"`
      : `${space}${attribute}={${value}}`;
  });
