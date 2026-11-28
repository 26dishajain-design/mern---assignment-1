# MERN Assignment 1

Two frontend practical projects.

## 1. College Event Registration Page
Open `01-event-registration/index.html` in a browser. Includes semantic HTML, Flexbox, responsive styling, form validation and DOM messages. Try submitting empty fields and then valid details. Registration is a frontend demonstration; no database is used.

## 2. Student Attendance Cards
Requires Node.js (22 LTS recommended) and npm. In a terminal:

```sh
cd 02-student-attendance
npm install
npm run dev
```
Open the local URL printed by Vite. Each card receives name, rollNo and course as props, and independently manages attendance and marks using useState. Attendance starts Absent and marks start at zero. Marks cannot become negative. State resets on page reload.

## Verification checklist
- Registration: empty submission shows red error; valid submission shows green success; layout adapts below 600px.
- Attendance: three cards, independent status toggles, green Present and red Absent, +1 and -1 buttons, minimum marks zero.
