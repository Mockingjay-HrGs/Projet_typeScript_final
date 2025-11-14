"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.TaskRepository = void 0;
const fs_1 = __importDefault(require("fs"));
const path_1 = __importDefault(require("path"));
const DATA_FILE = path_1.default.join(process.cwd(), 'tasks.json');
class TaskRepository {
    constructor() {
        this.tasks = [];
        this.load();
    }
    load() {
        if (fs_1.default.existsSync(DATA_FILE)) {
            this.tasks = JSON.parse(fs_1.default.readFileSync(DATA_FILE, 'utf8'));
        }
    }
    save() {
        fs_1.default.writeFileSync(DATA_FILE, JSON.stringify(this.tasks, null, 2));
    }
    getAll() { return this.tasks; }
    getById(id) { return this.tasks.find(t => t.id === id); }
    add(task) {
        this.tasks.push(task);
        this.save();
        return task;
    }
    update(id, partial) {
        const i = this.tasks.findIndex(t => t.id === id);
        if (i === -1)
            throw new Error('Task not found');
        this.tasks[i] = { ...this.tasks[i], ...partial, updatedAt: new Date().toISOString() };
        this.save();
        return this.tasks[i];
    }
    remove(id) {
        this.tasks = this.tasks.filter(t => t.id !== id);
        this.save();
    }
}
exports.TaskRepository = TaskRepository;
