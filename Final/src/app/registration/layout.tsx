import Link from "next/link";
import "./registration.css";

export default function RegistrationLayout({ children }: { children: React.ReactNode }) {
  return (
    <div>
      <nav className="reg-nav">
        <strong className="brand" style={{ padding: "14px 0" }}>AIUB Registration</strong>
        <Link href="/registration">Home</Link>
        <Link href="/registration/courses">Courses</Link>
        <Link href="/registration/register">Register</Link>
      </nav>
      <main className="reg">{children}</main>
    </div>
  );
}
