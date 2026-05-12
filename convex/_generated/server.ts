type ConvexFunctionDefinition = {
  args?: Record<string, unknown>;
  returns?: unknown;
  handler: (ctx: any, args: any) => unknown;
};

export function query(definition: ConvexFunctionDefinition) {
  return definition;
}

export function mutation(definition: ConvexFunctionDefinition) {
  return definition;
}

export function action(definition: ConvexFunctionDefinition) {
  return definition;
}

export function internalMutation(definition: ConvexFunctionDefinition) {
  return definition;
}
