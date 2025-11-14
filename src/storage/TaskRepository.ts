import fs from 'fs';
import path from 'path';
import { Task } from '../models/Task';

const DATA_FILE = path.join(process.cwd(), 'tasks.json');

export class TaskRepository {
  private tasks: Task[] = [];

  constructor() { this.load(); }

  private load() {
    if (fs.existsSync(DATA_FILE)) {
      this.tasks = JSON.parse(fs.readFileSync(DATA_FILE, 'utf8'));
    }
  }

  private save() {
    fs.writeFileSync(DATA_FILE, JSON.stringify(this.tasks, null, 2));
  }

  getAll() { return this.tasks; }

  getById(id: string) { return this.tasks.find(t => t.id === id); }

  add(task: Task) {
    this.tasks.push(task);
    this.save();
    return task;
  }

  update(id: string, partial: Partial<Task>) {
    const i = this.tasks.findIndex(t => t.id === id);
    if (i === -1) throw new Error('Task not found');
    this.tasks[i] = { ...this.tasks[i], ...partial, updatedAt: new Date().toISOString() };
    this.save();
    return this.tasks[i];
  }

  remove(id: string) {
    this.tasks = this.tasks.filter(t => t.id !== id);
    this.save();
  }
}