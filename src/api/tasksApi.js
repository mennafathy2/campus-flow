import client from './client';

export const getTasks = () => client.get('/tasks').then((res) => res.data);

export const createTask = (task) => client.post('/tasks', task).then((res) => res.data);

export const updateTask = (id, task) => client.put(`/tasks/${id}`, task).then((res) => res.data);

export const patchTask = (id, changes) =>
  client.patch(`/tasks/${id}`, changes).then((res) => res.data);

export const deleteTask = (id) => client.delete(`/tasks/${id}`);
