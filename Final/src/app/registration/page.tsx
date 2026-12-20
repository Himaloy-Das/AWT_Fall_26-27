import Link from "next/link";
import { student, MAX_CREDITS, MAX_SEATS } from "./data";

export default function HomePage() {
  return (
    <div>
      <h1>Welcome, {student.name}</h1>
      <p className="muted">AIUB Course Registration System</p>

      <div className="box">
        <p><strong>Name:</strong> {student.name}</p>
        <p><strong>ID:</strong> {student.id}</p>
        <p><strong>Completed courses:</strong> {student.completed.join(", ")}</p>
      </div>

      <h2>Registration rules (checked in this order)</h2>
      <ol>
        <li><strong>No duplicate:</strong> you cannot take a course you already registered.</li>
        <li><strong>Prerequisite:</strong> every prerequisite must be in your completed courses.</li>
        <li><strong>Seat limit:</strong> a course can have at most {MAX_SEATS} students.</li>
        <li><strong>Credit limit:</strong> total registered credits cannot exceed {MAX_CREDITS}.</li>
      </ol>

      <Link href="/registration/register" className="btn">Start registration</Link>
    </div>
  );
}
