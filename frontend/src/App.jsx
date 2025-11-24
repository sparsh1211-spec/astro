export default function App() {
  return (
    <div className="flex min-h-screen bg-gray-100">

      {/* Sidebar */}
      <aside className="w-64 bg-gray-900 text-white flex flex-col">
        <h2 className="text-2xl font-bold p-6 border-b border-gray-700">
          Astro Admin
        </h2>

        <nav className="flex-1 p-4 space-y-4 text-gray-200">
          <a className="block hover:text-white" href="#">📊 Dashboard</a>
          <a className="block hover:text-white" href="#">📚 Courses</a>
          <a className="block hover:text-white" href="#">👤 Users</a>
          <a className="block hover:text-white" href="#">💰 Purchases</a>
          <a className="block hover:text-white" href="#">⚙ Settings</a>
        </nav>

        <button className="m-4 mt-auto bg-red-600 hover:bg-red-700 py-2 rounded-lg">
          Logout
        </button>
      </aside>

      {/* Main Content */}
      <main className="flex-1 p-8">

        {/* Navbar */}
        <header className="flex justify-between items-center mb-8">
          <h1 className="text-3xl font-semibold text-gray-800">Dashboard</h1>
          <div className="flex items-center gap-4">
            <input
              className="px-3 py-2 rounded-md border border-gray-300 focus:ring w-60"
              type="text"
              placeholder="Search..."
            />
            <img
              src="https://ui-avatars.com/api/?name=Admin"
              alt="Admin"
              className="w-10 h-10 rounded-full border"
            />
          </div>
        </header>

        {/* Stats Cards */}
        <section className="grid grid-cols-4 gap-6 mb-8">
          <div className="bg-white shadow rounded-xl p-6">
            <h3 className="text-gray-500 text-sm">Total Courses</h3>
            <p className="text-2xl font-bold">18</p>
          </div>
          <div className="bg-white shadow rounded-xl p-6">
            <h3 className="text-gray-500 text-sm">Students</h3>
            <p className="text-2xl font-bold">1,245</p>
          </div>
          <div className="bg-white shadow rounded-xl p-6">
            <h3 className="text-gray-500 text-sm">Total Revenue</h3>
            <p className="text-2xl font-bold">₹ 4,52,300</p>
          </div>
          <div className="bg-white shadow rounded-xl p-6">
            <h3 className="text-gray-500 text-sm">New Enrollments</h3>
            <p className="text-2xl font-bold">63</p>
          </div>
        </section>

        {/* Recent Purchases Table */}
        <section className="bg-white shadow rounded-xl p-6">
          <h2 className="text-xl font-semibold mb-4">Recent Purchases</h2>

          <table className="w-full border-collapse">
            <thead>
              <tr className="border-b text-gray-500">
                <th className="text-left py-3">Student</th>
                <th className="text-left py-3">Course</th>
                <th className="text-left py-3">Amount</th>
                <th className="text-left py-3">Date</th>
                <th className="text-left py-3"></th>
              </tr>
            </thead>
            <tbody>
              {[
                { student: "Rahul Sharma", course: "Vedic Astrology", amount: "₹4999", date: "23 Nov" },
                { student: "Priya Verma", course: "Palmistry Mastery", amount: "₹3499", date: "22 Nov" },
                { student: "Aman Gupta", course: "Numerology Pro", amount: "₹2999", date: "22 Nov" },
              ].map((row, i) => (
                <tr key={i} className="border-b hover:bg-gray-50">
                  <td className="py-3">{row.student}</td>
                  <td className="py-3">{row.course}</td>
                  <td className="py-3 font-semibold">{row.amount}</td>
                  <td className="py-3">{row.date}</td>
                  <td className="py-3">
                    <button className="px-3 py-1 bg-blue-600 text-white rounded-md hover:bg-blue-700">
                      View
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </section>
      </main>
    </div>
  );
}
