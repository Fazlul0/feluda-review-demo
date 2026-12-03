export class TaskList {
  #tasks = new Map();
  #nextId = 1;

  add(title) {
    if (typeof title !== 'string' || title.trim() === '') {
      throw new TypeError('A task title must be a non-empty string.');
    }

    const task = { id: this.#nextId++, title: title.trim(), completed: false };
    this.#tasks.set(task.id, task);
    return { ...task };
  }

  complete(id) {
    const task = this.#tasks.get(id);
    if (!task) {
      throw new RangeError(`Task ${id} was not found.`);
    }

    task.completed = true;
    return { ...task };
  }

  list() {
    return Array.from(this.#tasks.values(), task => ({ ...task }));
  }
}
