import Link from "next/link";
import { notFound } from "next/navigation";
import { initialCourses, student, MAX_SEATS } from "../../data";

export default async function CourseDetailPage({
  params,
}: {
  params: Promise<{ code: string }>;
}) {
  const { code } = await params;
  const course = initialCourses.find((c) => c.code.replace(" ", "-") === code);

  if (!course) {
    notFound();
  }

  const missing = course.prereq.find((p) => !student.completed.includes(p));
  const full = course.enrolled >= MAX_SEATS;

  return (
    <div>
      <h1>{course.code}: {course.name}</h1>

      <div className="box">
        <p><strong>Credits:</strong> {course.credits}</p>
        <p><strong>Prerequisite:</strong> {course.prereq.length === 0 ? "None" : course.prereq.join(", ")}</p>
        <p>
          <strong>Seats:</strong> {course.enrolled} / {MAX_SEATS}{" "}
          {full ? <span className="full">FULL</span> : <span className="left">{MAX_SEATS - course.enrolled} seats left</span>}
        </p>
        <p>
          {missing ? (
            <span className="bad">Not eligible: missing {missing}</span>
          ) : (
            <span className="ok">Eligible</span>
          )}
        </p>
      </div>

      <p style={{ marginTop: 16 }}>
        <Link href="/registration/courses" className="btn">Back to courses</Link>
      </p>
    </div>
  );
}
