import { Application, Context, LogLevel, TSConfigReader } from 'typedoc';
import type * as ts from 'typescript';

export interface DocgenProject {
  program: ts.Program;
  checker: ts.TypeChecker;
  /** TypeDoc's conversion context, used to read and parse comments */
  context: Context;
}

/** Converts the files with TypeDoc, which also gives the TypeScript program. */
export const createProject = async (
  files: string[],
  tsconfig: string
): Promise<DocgenProject> => {
  const app = await Application.bootstrapWithPlugins(
    {
      entryPoints: files,
      entryPointStrategy: 'resolve',
      tsconfig,
      logLevel: LogLevel.Error,
    },
    [new TSConfigReader()]
  );
  const project = await app.convert();
  const program = app.getEntryPoints()?.[0]?.program;
  if (!project || !program) {
    throw new Error('TypeDoc could not convert the project');
  }

  const context = new Context(app.converter, [program], project);
  context.setActiveProgram(program);
  return { program, checker: program.getTypeChecker(), context };
};
