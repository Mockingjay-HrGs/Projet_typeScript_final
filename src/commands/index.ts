import { TaskRepository } from '../storage/TaskRepository';
import { timestamp } from '../decorators/timestamp';
import { validate } from '../decorators/validate';
import { logSuccess, logInfo } from '../utils/logger';
import { Task, TaskStatus } from '../models/Task';
import { randomUUID } from 'crypto';

export class CommandHandler {
  private repo = new TaskRepository();

  @timestamp()
  @validate({ requiredArgs: 1 })
  add(title: string, desc?: string) {
    const task: Task = {
      id: randomUUID(),
      title,
      description: desc,
      status: 'pending',
      createdAt: new Date().toISOString()
    };
    this.repo.add(task);
    logSuccess(`Task created: ${task.id}`);
  }

  @timestamp()
  list(status?: TaskStatus) {
    let tasks = this.repo.getAll();
    if(status) tasks = tasks.filter(t => t.status === status);
    if(!tasks.length) return logInfo('No tasks');
    tasks.forEach(t => console.log(`- ${t.id} [${t.status}] ${t.title}`));
  }

  @timestamp()
  @validate({ requiredArgs: 2 })
  updateStatus(id: string, status: TaskStatus) {
    this.repo.update(id, { status });
    logSuccess(`Updated ${id}`);
  }

  @timestamp()
  @validate({ requiredArgs: 1 })
  remove(id: string) {
    this.repo.remove(id);
    logSuccess(`Removed ${id}`);
  }
}