import React, { useState } from 'react';
export default function StudentCard({ name, rollNo, course }) {
  const [status, setStatus] = useState('Absent');
  const [marks, setMarks] = useState(0);
  return (
    <article className="card">
      <h2>{name}</h2><p>Roll No: {rollNo}</p><p>Course: {course}</p>
      <p>Attendance: <strong className={status === 'Present' ? 'present' : 'absent'}>{status}</strong></p>
      <button onClick={() => setStatus(previous => previous === 'Absent' ? 'Present' : 'Absent')}>Mark {status === 'Absent' ? 'Present' : 'Absent'}</button>
      <p>Marks: <strong>{marks}</strong></p>
      <div className="actions"><button onClick={() => setMarks(m => m + 1)}>+1</button><button onClick={() => setMarks(m => Math.max(0, m - 1))}>-1</button></div>
    </article>
  );
}
