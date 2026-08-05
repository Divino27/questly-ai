import Link from "next/link";
export default function Sidebar() {
  return (
    <aside className="w-64 h-screen bg-slate-900 text-white p-6">
      <h1 className="text-2xl font-bold mb-8">
        Questly AI
      </h1>

      <nav className="space-y-4">

  <Link href="/dashboard" className="block hover:text-blue-400">
    🏠 Dashboard
  </Link>

  <Link href="/question-bank" className="block hover:text-blue-400">
    📚 Question Bank
  </Link>

  <Link href="/add-question" className="block hover:text-blue-400">
  ➕ Add Question
</Link>

  <Link href="/curriculum" className="block hover:text-blue-400">
    📖 Curriculum
  </Link>

  <Link href="/assessments" className="block hover:text-blue-400">
    📝 Assessments
  </Link>

  <Link href="/ai-studio" className="block hover:text-blue-400">
    🤖 AI Studio
  </Link>

  <Link href="/analytics" className="block hover:text-blue-400">
    📊 Analytics
  </Link>

  <Link href="/users" className="block hover:text-blue-400">
    👥 Users
  </Link>

  <Link href="/settings" className="block hover:text-blue-400">
    ⚙️ Settings
  </Link>

  <Link
  href="/students"
  className="block px-4 py-2 rounded hover:bg-blue-100"
>
  👨‍🎓 Students
</Link>

<Link
  href="/teachers"
  className="block px-4 py-2 rounded hover:bg-blue-100"
>
  👩‍🏫 Teachers
</Link>

</nav>
    </aside>
  );
}