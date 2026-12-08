export function addTask(tasks, task, id) {
  if (!task.title?.trim()) throw new Error('Title is required');
  return [...tasks, {...task, title: task.title.trim(), id}];
}
export function editTask(tasks,id,changes) {
  if ('title' in changes && !changes.title.trim()) throw new Error('Title is required');
  return tasks.map(t=>t.id===id?{...t,...changes,id}:t);
}
export const deleteTask=(tasks,id)=>tasks.filter(t=>t.id!==id);
export const progress=tasks=>tasks.length?Math.round(tasks.filter(t=>t.status==='Completed').length/tasks.length*100):0;
export const overdue=(task,today)=>Boolean(task.deadline && task.deadline<today && task.status!=='Completed');
export const filterTasks=(tasks,query,status)=>tasks.filter(t=>(status==='All'||t.status===status)&&`${t.title} ${t.subject}`.toLowerCase().includes(query.toLowerCase()));
export function loadTasks(storage){try{const value=JSON.parse(storage.getItem('studyflow-tasks')||'[]');return Array.isArray(value)?value.filter(t=>t&&typeof t.title==='string'&&typeof t.id==='string'):[];}catch{return [];}}
export const saveTasks=(storage,tasks)=>storage.setItem('studyflow-tasks',JSON.stringify(tasks));
