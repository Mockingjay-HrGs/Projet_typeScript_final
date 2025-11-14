#!/usr/bin/env node
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const commands_1 = require("./commands");
const logger_1 = require("./utils/logger");
const [, , cmd, ...args] = process.argv;
const handler = new commands_1.CommandHandler();
const help = () => console.log('Commands: add, list, update-status, remove');
try {
    switch (cmd) {
        case 'add':
            handler.add(args[0], args.slice(1).join(' '));
            break;
        case 'list':
            handler.list(args[0]);
            break;
        case 'update-status':
            handler.updateStatus(args[0], args[1]);
            break;
        case 'remove':
            handler.remove(args[0]);
            break;
        default: help();
    }
}
catch (e) {
    (0, logger_1.logError)(e.message);
}
