"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.validate = validate;
function validate(options) {
    return function (target, propertyKey, descriptor) {
        const original = descriptor.value;
        descriptor.value = function (...args) {
            if (args.length < options.requiredArgs) {
                throw new Error(`Command "${propertyKey}" requires at least ${options.requiredArgs} argument(s).`);
            }
            return original.apply(this, args);
        };
        return descriptor;
    };
}
