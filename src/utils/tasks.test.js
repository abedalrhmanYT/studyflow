import {describe,it,expect} from 'vitest';
import {addTask,editTask,deleteTask,progress,overdue,filterTasks,loadTasks,saveTasks} from './tasks.js';

const task={id:'1',title:'Assignment',subject:'DevOps',status:'Pending',deadline:'2026-12-01'};

describe('Student tasks',()=>{
 it('adds a task',()=>expect(addTask([],task,'1')).toEqual([task]));
 it('rejects empty titles',()=>expect(()=>addTask([],{title:' '},'1')).toThrow());
 it('edits tasks',()=>expect(editTask([task],'1',{title:'Exam'})[0].title).toBe('Exam'));
 it('rejects empty edited titles',()=>expect(()=>editTask([task],'1',{title:''})).toThrow());
 it('deletes tasks',()=>expect(deleteTask([task],'1')).toEqual([]));
 it('completes tasks',()=>expect(progress(editTask([task],'1',{status:'Completed'}))).toBe(100));
 it('handles empty progress',()=>expect(progress([])).toBe(0));
 it('calculates partial progress',()=>expect(progress([task,{...task,status:'Completed'}])).toBe(50));
 it('detects overdue tasks',()=>expect(overdue(task,'2026-12-08')).toBe(true));
 it('excludes completed tasks from overdue',()=>expect(overdue({...task,status:'Completed'},'2026-12-08')).toBe(false));
 it('searches by subject',()=>expect(filterTasks([task],'devops','All')).toEqual([task]));
 it('filters status',()=>expect(filterTasks([task],'','Completed')).toEqual([]));
 it('persists tasks',()=>{const data=new Map();const storage={getItem:k=>data.get(k),setItem:(k,v)=>data.set(k,v)};saveTasks(storage,[task]);expect(loadTasks(storage)).toEqual([task]);});
 it('handles corrupt storage',()=>expect(loadTasks({getItem:()=>'{bad'})).toEqual([]));
});

// Intentional failure for CI/CD demonstration
describe('CI/CD Failure Demonstration', () => {
  it('intentionally fails to demonstrate pipeline protection', () => {
    expect(1 + 1).toBe(3);
  });
});