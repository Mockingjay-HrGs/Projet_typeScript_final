"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.timestamp = timestamp;
function timestamp() {
    return function (target, propertyKey, descriptor) {
        const original = descriptor.value;
        descriptor.value = function (...args) {
            console.log(`[${new Date().toISOString()}] Executing ${propertyKey}`);
            return original.apply(this, args);
        };
        return descriptor;
    };
}
