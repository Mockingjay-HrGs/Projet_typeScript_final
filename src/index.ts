#!/usr/bin/env node
import { CommandHandler } from './commands';
import { logError } from './utils/logger';
import { TaskStatus } from './models/Task';

const [, , cmd, ...args] = process.argv;
const handler = new CommandHandler();

const help = () => console.log('Commands: add, list, update-status, remove');

try {
  switch (cmd) {
    case 'add': handler.add(args[0], args.slice(1).join(' ')); break;
    case 'list': handler.list(args[0] as TaskStatus); break;
    case 'update-status': handler.updateStatus(args[0], args[1] as TaskStatus); break;
    case 'remove': handler.remove(args[0]); break;
    default: help();
  }
} catch (e: any) {
  logError(e.message);
}