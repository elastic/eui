import { Comment, Context, ReflectionKind } from 'typedoc';
import type * as ts from 'typescript';

/** The comment of the first declaration that is not from `node_modules`, so EUI's own docs win. */
export const commentOf = (context: Context, symbol: ts.Symbol) => {
  const declarations = symbol.getDeclarations() ?? [];
  const own = declarations.filter(
    (declaration) =>
      !declaration.getSourceFile().fileName.includes('node_modules')
  );
  for (const declaration of own) {
    const comment = context.getNodeComment(declaration, false);
    if (comment) return comment;
  }
  return context.getComment(symbol, ReflectionKind.Property);
};

/** The summary as Markdown. `{@link}` tags are kept. */
export const summaryOf = (comment: Comment | undefined) =>
  comment ? Comment.combineDisplayParts(comment.summary) : '';

/** The content of a block tag such as `@default`, without code fences. */
export const tagOf = (comment: Comment | undefined, name: `@${string}`) => {
  const tag = comment?.getTag(name);
  return tag
    ? Comment.combineDisplayParts(tag.content)
        .replace(/^```\w*\n?|\n?```$/g, '')
        .trim()
    : undefined;
};
