"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.logInfo = exports.logError = exports.logSuccess = void 0;
const logSuccess = (m) => console.log(`✅ ${m}`);
exports.logSuccess = logSuccess;
const logError = (m) => console.error(`❌ ${m}`);
exports.logError = logError;
const logInfo = (m) => console.log(`ℹ️ ${m}`);
exports.logInfo = logInfo;
