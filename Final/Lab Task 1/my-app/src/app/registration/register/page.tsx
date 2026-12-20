"use client";

import { useState } from "react";
import { student, initialCourses, MAX_CREDITS, MAX_SEATS, type Course } from "../data";

type Message = { text: string; type: "success" | "error" } | null;

// ---------- Components ----------
function CourseRow({ course, onTake }: { course: Course; onTake: (code: string) => void }) {
  const full = course.enrolled >= MAX_SEATS;
  return (
    <tr>
      <td>{course.code}</td>
      <td>{course.name}</td>
      <td>{course.credits}</td>
      <td>{course.prereq.length === 0 ? "None" : course.prereq.join(", ")}</td>
      <td>
        {course.enrolled} / {MAX_SEATS}{" "}
        {full ? (
          <span className="full">FULL</span>
        ) : (
          <span className="left">{MAX_SEATS - course.enrolled} seats left</span>
        )}
      </td>
      <td>
        <button className="btn" onClick={() => onTake(course.code)}>Take</button>
      </td>
    </tr>
  );
}

function RegisteredList({
  registered,
  totalCredits,
  onDrop,
}: {
  registered: Course[];
  totalCredits: number;
  onDrop: (code: string) => void;
}) {
  return (
    <div className="box">
      {registered.length === 0 ? (
        <p className="muted">No courses registered yet.</p>
      ) : (
        <ul className="reg-list">
          {registered.map((c) => (
            <li key={c.code}>
              <span>{c.code} - {c.name} ({c.credits} cr)</span>
              <button className="btn drop" onClick={() => onDrop(c.code)}>Drop</button>
            </li>
          ))}
        </ul>
      )}
      <p className="total">Total credits: {totalCredits} / {MAX_CREDITS}</p>
    </div>
  );
}

function MessageBox({ message }: { message: Message }) {
  if (!message) {
    return <div className="msg none">Messages will appear here.</div>;
  }
  return <div className={`msg ${message.type}`}>{message.text}</div>;
}

// ---------- Page ----------
export default function RegisterPage() {
  const [courses, setCourses] = useState<Course[]>(initialCourses);
  const [registered, setRegistered] = useState<Course[]>([]);
  const [message, setMessage] = useState<Message>(null);

  const totalCredits = registered.reduce((sum, c) => sum + c.credits, 0);

  function handleTake(code: string) {
    const course = courses.find((c) => c.code === code);
    if (!course) return;

    // 1. Duplicate
    if (registered.some((r) => r.code === code)) {
      setMessage({ text: `You have already taken ${code}.`, type: "error" });
      return;
    }

    // 2. Prerequisite
    const missing = course.prereq.find((p) => !student.completed.includes(p));
    if (missing) {
      setMessage({
        text: `Cannot take ${code}. Prerequisite not completed: ${missing}.`,
        type: "error",
      });
      return;
    }

    // 3. Seat limit
    if (course.enrolled >= MAX_SEATS) {
      setMessage({ text: `${code} is FULL (${MAX_SEATS}/${MAX_SEATS}).`, type: "error" });
      return;
    }

    // 4. Credit limit
    if (totalCredits + course.credits > MAX_CREDITS) {
      setMessage({
        text: `Cannot take ${code}. Credit limit is ${MAX_CREDITS} (you have ${totalCredits} cr).`,
        type: "error",
      });
      return;
    }

    // Success
    setRegistered([...registered, { ...course, enrolled: course.enrolled + 1 }]);
    setCourses(courses.map((c) => (c.code === code ? { ...c, enrolled: c.enrolled + 1 } : c)));
    setMessage({ text: `${code} registered successfully.`, type: "success" });
  }

  function handleDrop(code: string) {
    setRegistered(registered.filter((c) => c.code !== code));
    setCourses(courses.map((c) => (c.code === code ? { ...c, enrolled: c.enrolled - 1 } : c)));
    setMessage({ text: `${code} dropped.`, type: "success" });
  }

  return (
    <div>
      <h1>Course Registration</h1>
      <p className="muted">{student.name} ({student.id})</p>

      <MessageBox message={message} />

      <h2>Registered courses</h2>
      <RegisteredList registered={registered} totalCredits={totalCredits} onDrop={handleDrop} />

      <h2>Offered courses</h2>
      <div className="scroll">
        <table>
          <thead>
            <tr>
              <th>Code</th>
              <th>Name</th>
              <th>Credits</th>
              <th>Prerequisite</th>
              <th>Seats</th>
              <th></th>
            </tr>
          </thead>
          <tbody>
            {courses.map((c) => (
              <CourseRow key={c.code} course={c} onTake={handleTake} />
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
