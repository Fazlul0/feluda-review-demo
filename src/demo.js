import { TaskList } from './task-list.js';

const tasks = new TaskList();
const first = tasks.add('Review the project README');
tasks.add('Set up code review');
tasks.complete(first.id);
console.table(tasks.list());
