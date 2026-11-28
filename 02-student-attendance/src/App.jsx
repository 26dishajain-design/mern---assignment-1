import React from 'react';
import StudentCard from './StudentCard.jsx';
export default function App() {
  return <main><h1>Student Attendance Cards</h1><p className="intro">Manage attendance and marks independently for each student.</p><section className="cards"><StudentCard name="Rahul" rollNo="101" course="MCA" /><StudentCard name="Priya" rollNo="102" course="BCA" /><StudentCard name="Anjali" rollNo="103" course="B.Tech" /></section></main>;
}
