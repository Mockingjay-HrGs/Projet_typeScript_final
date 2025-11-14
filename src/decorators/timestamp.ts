export function timestamp() {
  return function (target: any, propertyKey: string, descriptor: PropertyDescriptor) {
    const original = descriptor.value;
    descriptor.value = function (...args: any[]) {
      console.log(`[${new Date().toISOString()}] Executing ${propertyKey}`);
      return original.apply(this, args);
    };
    return descriptor;
  };
}