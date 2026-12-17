# Temporary Role-Based Access Control (RBAC)

This project now includes a client-side mock authentication and role-based routing flow for learning purposes.

## Demo accounts

| Role | Email | Password |
|---|---|---|
| Admin | admin@college.com | admin123 |
| Teacher | teacher@college.com | teacher123 |
| Student | student@college.com | student123 |

New accounts created through the registration screen are assigned the `student` role.

## Route permissions

| Page / route | Admin | Teacher | Student |
|---|:---:|:---:|:---:|
| `/admin/dashboard` | Yes | No | No |
| `/teacher/dashboard` | No | Yes | No |
| `/student/dashboard` | No | No | Yes |
| `/students` | Yes | Yes | No |
| `/teachers` | Yes | No | No |
| `/add-teacher` | Yes | No | No |
| `/create-class` | Yes | Yes | No |

The generic `/dashboard` route redirects to the logged-in user's own dashboard.

## How it works

- `auth/auth.ts` contains the hardcoded demo users, registration, login, current-user and logout logic.
- `auth-guard/auth-guard.ts` exports `authGuard` and `roleGuard` functional route guards, plus the role dashboard redirect guard.
- `app.routes.ts` protects the application shell and assigns allowed roles to individual routes.
- `sidebar/` builds its menu from the current user's role.
- `layout/` displays the sidebar and the selected routed component.

## Run the project

From the `college-frontend` folder, run:

```bash
npm install
npm start
```

Then open the local URL printed by Angular CLI (normally `http://localhost:4200`).

## Important security note

This is only a temporary frontend demonstration. The role and current user are stored in browser local storage, so this is not secure authentication and must not be used to protect real student or college data. A production system must verify credentials and permissions on a backend for every protected API request.
