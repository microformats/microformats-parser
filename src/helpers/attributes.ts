import { Attribute, Element } from "../types.js";

export const getAttribute = (
  node: Element,
  name: string,
): Attribute | undefined => node.attrs.find((attr) => attr.name === name);

export const getAttributeValue = (
  node: Element,
  name: string,
): string | undefined => {
  const attr = getAttribute(node, name)?.value;
  return attr?.length ? attr : undefined;
};

/**
 * Splits a space-separated attribute value (class, rel, itemref, ...) into tokens.
 * Tokens are separated by ASCII whitespace: space, tab, LF, FF and CR.
 * https://infra.spec.whatwg.org/#split-on-ascii-whitespace
 */
export const splitAsciiWhitespace = (value: string): string[] =>
  value.split(/[\t\n\f\r ]+/).filter((token) => token.length > 0);

export const getClassNames = (
  node: Element,
  matcher?: RegExp | string,
): string[] => {
  const classNames = splitAsciiWhitespace(
    getAttributeValue(node, "class") || "",
  );

  return matcher
    ? classNames.filter((name) =>
        typeof matcher === "string"
          ? name.startsWith(matcher)
          : name.match(matcher),
      )
    : classNames;
};

export const getClassNameIntersect = <T extends string>(
  node: Element,
  toCompare: T[],
): T[] =>
  getClassNames(node).filter((name: string): name is T =>
    toCompare.includes(name as T),
  );

export const hasClassName = (node: Element, className: string): boolean =>
  getClassNames(node).some((name) => name === className);

export const hasClassNameIntersect = (
  node: Element,
  toCompare: string[],
): boolean => getClassNames(node).some((name) => toCompare.includes(name));

export const getAttributeIfTag = (
  node: Element,
  tagNames: string[],
  attr: string,
): string | undefined =>
  tagNames.includes(node.tagName) ? getAttributeValue(node, attr) : undefined;

export const hasRelIntersect = (node: Element, toCompare: string[]): boolean =>
  Boolean(
    splitAsciiWhitespace(getAttributeValue(node, "rel") || "").some((name) =>
      toCompare.includes(name),
    ),
  );

export const getRelIntersect = (node: Element, toCompare: string[]): string[] =>
  splitAsciiWhitespace(getAttributeValue(node, "rel") || "").filter((name) =>
    toCompare.includes(name),
  );
