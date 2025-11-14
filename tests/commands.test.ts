import fs from 'fs';
import path from 'path';
import { CommandHandler } from '../src/commands';
import { TaskRepository } from '../src/storage/TaskRepository';

const DATA_FILE = path.join(process.cwd(), 'tasks.json');

beforeEach(() => {
  if (fs.existsSync(DATA_FILE)) fs.unlinkSync(DATA_FILE);
});

describe('CommandHandler', () => {
  it('creates a task', () => {
    const h = new CommandHandler();
    h.add('Test task');
    expect(new TaskRepository().getAll()).toHaveLength(1);
  });
});