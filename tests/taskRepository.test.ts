import fs from 'fs';
import path from 'path';
import { TaskRepository } from '../src/storage/TaskRepository';
import { Task } from '../src/models/Task';

const DATA_FILE = path.join(process.cwd(), 'tasks.json');

beforeEach(() => {
  if (fs.existsSync(DATA_FILE)) fs.unlinkSync(DATA_FILE);
});

describe('TaskRepository', () => {
  it('adds and retrieves tasks', () => {
    const repo = new TaskRepository();
    const t: Task = { id:'1', title:'Test', status:'pending', createdAt:new Date().toISOString() };
    repo.add(t);
    expect(repo.getAll()).toHaveLength(1);
  });
});