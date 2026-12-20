"use client"; 
import { useState, useEffect } from "react";

type Course = { id: number; name: string; students: number };
//component

const initialCourses: Course[] = [
  { id: 1, name: "Web Technologies", students: 40 },
  { id: 2, name: "Data Structures", students: 35 },
  { id: 3, name: "Machine Learning", students: 0 },
];


function Header() {
  return <h1 style={{ margin: 0 }}>Course Manager ⚛️</h1>;
}

// Step 2 + 3: CourseCard component, props diye data ashe
function CourseCard({ name, students }: { name: string; students: number }) {
  return (
    <div
      style={{
        border: "1px solid #ccc",
        borderRadius: 8,
        padding: "10px 14px",
        marginBottom: 10,
      }}
    >
      <strong>{name}</strong>
      <div>
        {students} students{" "}
        {/* Conditional rendering (&&): 40 ba beshi hole Popular dekhabe */}
        {students >= 40 && <span>🔥 Popular</span>}
      </div>
    </div>
  );
}

export default function CourseManagerPage() {
  // Step 5: course list state e
  const [courses, setCourses] = useState<Course[]>(initialCourses);
  // Controlled input er value
  const [newName, setNewName] = useState("");
  // Step 7: list show/hide (boolean state)
  const [showList, setShowList] = useState(true);

  // Step 6: Add button click
  function handleAdd() {
    // Requirement 6: empty name hole add hobe na
    if (newName.trim() === "") return;

    const newCourse: Course = {
      id: Date.now(), // unique id
      name: newName.trim(),
      students: 0,
    };

    // Spread (...) diye notun array: purano courses + notun course
    setCourses([...courses, newCourse]);
    setNewName(""); // input faka kore dao
  }

  // Step 8: browser tab title (Requirement 9)
  // courses.length change hole ei code abar cholbe
  useEffect(() => {
    document.title = `Courses: ${courses.length}`;
  }, [courses]);

  return (
    <main style={{ maxWidth: 520, margin: "40px auto", fontFamily: "sans-serif", padding: "0 16px" }}>
      <Header />

      {/* Requirement 8: { } diye value dekhano */}
      <p>Total courses: {courses.length}</p>

      <div style={{ display: "flex", gap: 8, marginBottom: 16 }}>
        <input
          type="text"
          placeholder="New course name"
          value={newName} // controlled input
          onChange={(e) => setNewName(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && handleAdd()}
          style={{ flex: 1, padding: 8 }}
        />
        <button onClick={handleAdd}>Add</button>
        <button onClick={() => setShowList(!showList)}>
          {showList ? "Hide" : "Show"}
        </button>
      </div>

      {/* Requirement 4 + 7: showList true hole .map() diye cards, na hole kichu na */}
      {showList
        ? courses.map((course) => (
            <CourseCard
              key={course.id} // list e key must
              name={course.name}
              students={course.students}
            />
          ))
        : null}
    </main>
  );
}
