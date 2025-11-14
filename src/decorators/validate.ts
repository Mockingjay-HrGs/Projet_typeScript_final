export function validate(options: { requiredArgs: number }) {
  return function (target: any, propertyKey: string, descriptor: PropertyDescriptor) {
    const original = descriptor.value;
    descriptor.value = function (...args: any[]) {
      if (args.length < options.requiredArgs) {
        throw new Error(`Command "${propertyKey}" requires at least ${options.requiredArgs} argument(s).`);
      }
      return original.apply(this, args);
    };
    return descriptor;
  };
}