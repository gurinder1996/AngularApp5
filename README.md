# Daily Task Manager - Assignment 5

## what app i chose
I picked the task manager from assignment 2 because it already had the most stuff built - services, pipes, a custom directive, and a form. Seemed like the best one to add routing and optimize since it already had working features

## whats in it
- add tasks with title, priority, due date and description
- mark tasks as complete, filter by status (all/active/completed/overdue)
- custom truncate pipe and due date pipe
- custom directive for task styling based on priority and completion
- stats panel showing total, active, completed and overdue counts
- reactive form with validation for adding tasks

## what i changed for assigment 5
- added routing using app.routes.ts instead of putting all components in app.html directly
- created a task-page wrapper component for the main /tasks route
- stats panel is on its own /stats route now
- added nav links at top to switch between tasks and stats
- added provideRouter in app.config like we learned in class
- ran ng build --configuration production to check the bundle and optimize
- cleaned up unused imports

## how to run
```
npm install
ng serve
```
go to http://localhost:4200

