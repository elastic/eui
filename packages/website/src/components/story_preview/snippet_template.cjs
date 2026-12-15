const MARKER_OPEN = '\u27e6';
const MARKER_CLOSE = '\u27e7';

/** Stands for all props that differ from the defaults. */
exports.MARKER_ALL = `${MARKER_OPEN}*${MARKER_CLOSE}`;

/** The marker of an attribute that reads a story arg, such as `fill={fill}`. */
exports.snippetMarker = (attribute, prop) =>
  `${MARKER_OPEN}${attribute}|${prop}${MARKER_CLOSE}`;

/** `false` is what an unset boolean prop already means, unless the component defaults it to something else. */
const isDefault = (prop, value, defaults) =>
  value === undefined ||
  value === defaults[prop] ||
  (value === false && defaults[prop] === undefined);

const MARKER_ALL_PATTERN = new RegExp(`${MARKER_OPEN}\\*${MARKER_CLOSE}`, 'g');

const formatAttribute = (name, value) => {
  if (value === true) return name;
  return typeof value === 'string'
    ? `${name}="${value}"`
    : `${name}={${value}}`;
};

const MARKER = new RegExp(
  `(\\s*)${MARKER_OPEN}([^|]+)\\|([^${MARKER_CLOSE}]+)${MARKER_CLOSE}`,
  'g'
);

/**
 * Fills the markers of a snippet template with arg values: `true` becomes a
 * bare attribute, a string `name="value"`, and an unset prop is dropped.
 */
exports.renderSnippetTemplate = (template, values, defaults = {}) =>
  template
    .replace(MARKER_ALL_PATTERN, () =>
      Object.keys(values)
        .sort()
        .filter((prop) => !isDefault(prop, values[prop], defaults))
        .map((prop) => formatAttribute(prop, values[prop]))
        .map((attribute) => ` ${attribute}`)
        .join('')
    )
    .replace(MARKER, (_, space, attribute, prop) => {
      const value = values[prop];
      return isDefault(prop, value, defaults)
        ? ''
        : `${space}${formatAttribute(attribute, value)}`;
    });
