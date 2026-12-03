import assert from 'node:assert/strict';
import { test } from 'node:test';
import { TaskList } from '../src/task-list.js';

test('adds trimmed titles and lists tasks in insertion order', () => {
  const tasks = new TaskList();
  const first = tasks.add('  Read the README  ');
  const second = tasks.add('Run the tests');

  assert.deepEqual(first, { id: 1, title: 'Read the README', completed: false });
  assert.equal(second.id, 2);
  assert.deepEqual(tasks.list(), [first, second]);
});

test('rejects blank and non-string titles', () => {
  const tasks = new TaskList();
  assert.throws(() => tasks.add('  '), TypeError);
  assert.throws(() => tasks.add(42), TypeError);
  assert.deepEqual(tasks.list(), []);
});

test('completes a task and preserves its other fields', () => {
  const tasks = new TaskList();
  const task = tasks.add('Run the tests');
  assert.deepEqual(tasks.complete(task.id), { ...task, completed: true });
  assert.equal(tasks.list()[0].completed, true);
});

test('reports an unknown task ID', () => {
  const tasks = new TaskList();
  assert.throws(() => tasks.complete(99), RangeError);
});

test('returns copies that cannot mutate the stored tasks', () => {
  const tasks = new TaskList();
  const task = tasks.add('Run the tests');
  task.title = 'Changed title';
  tasks.list()[0].completed = true;
  assert.deepEqual(tasks.list(), [{ id: task.id, title: 'Run the tests', completed: false }]);
});
