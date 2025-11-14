"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.CommandHandler = void 0;
const TaskRepository_1 = require("../storage/TaskRepository");
const timestamp_1 = require("../decorators/timestamp");
const validate_1 = require("../decorators/validate");
const logger_1 = require("../utils/logger");
const crypto_1 = require("crypto");
class CommandHandler {
    constructor() {
        this.repo = new TaskRepository_1.TaskRepository();
    }
    add(title, desc) {
        const task = {
            id: (0, crypto_1.randomUUID)(),
            title,
            description: desc,
            status: 'pending',
            createdAt: new Date().toISOString()
        };
        this.repo.add(task);
        (0, logger_1.logSuccess)(`Task created: ${task.id}`);
    }
    list(status) {
        let tasks = this.repo.getAll();
        if (status)
            tasks = tasks.filter(t => t.status === status);
        if (!tasks.length)
            return (0, logger_1.logInfo)('No tasks');
        tasks.forEach(t => console.log(`- ${t.id} [${t.status}] ${t.title}`));
    }
    updateStatus(id, status) {
        this.repo.update(id, { status });
        (0, logger_1.logSuccess)(`Updated ${id}`);
    }
    remove(id) {
        this.repo.remove(id);
        (0, logger_1.logSuccess)(`Removed ${id}`);
    }
}
exports.CommandHandler = CommandHandler;
__decorate([
    (0, timestamp_1.timestamp)(),
    (0, validate_1.validate)({ requiredArgs: 1 })
], CommandHandler.prototype, "add", null);
__decorate([
    (0, timestamp_1.timestamp)()
], CommandHandler.prototype, "list", null);
__decorate([
    (0, timestamp_1.timestamp)(),
    (0, validate_1.validate)({ requiredArgs: 2 })
], CommandHandler.prototype, "updateStatus", null);
__decorate([
    (0, timestamp_1.timestamp)(),
    (0, validate_1.validate)({ requiredArgs: 1 })
], CommandHandler.prototype, "remove", null);
