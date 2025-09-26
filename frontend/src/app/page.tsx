"use client";

export default function Dashboard() {
  return (
    <div className="h-screen flex bg-gray-100">
      {/* Sidebar */}
      <aside className="w-64 bg-emerald-700 text-white flex flex-col">
        <div className="px-6 py-4 text-2xl font-bold border-b border-emerald-600">
          CVA Demo
        </div>
        <nav className="flex-1 px-4 py-6 space-y-4">
          <a href="#" className="block hover:text-emerald-200">Home</a>
          <a href="#" className="block hover:text-emerald-200">Start Conversation</a>
          <a href="#" className="block hover:text-emerald-200">Upload Data</a>
          <a href="#" className="block hover:text-emerald-200">Contact Us</a>
        </nav>
        <div className="px-6 py-4 text-sm text-emerald-200 border-t border-emerald-600">
          © {new Date().getFullYear()} CVA Demo
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col p-6 space-y-6 overflow-auto">
        {/* Header */}
        <h1 className="text-3xl font-extrabold text-gray-800">
          Converse Voice Assistant Dashboard
        </h1>
        <p className="text-gray-600 max-w-2xl">
          This demo uses your computer’s microphone to enable conversation with the AI. 
          Please note that <span className="font-semibold">only English</span> is supported at this time.
        </p>

        {/* Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 flex-1">
          {/* Conversation History */}
          <section className="col-span-2 bg-white rounded-xl shadow p-4 flex flex-col h-[400px]">
            <h2 className="text-xl font-semibold text-gray-700 mb-2">
              Conversation History
            </h2>
            <div className="flex-1 overflow-y-auto border rounded-lg p-4 text-gray-500 bg-gray-50">
              <p className="italic text-sm">No conversation yet. Start speaking to see the transcript here.</p>
            </div>
            <div className="flex gap-4 mt-4">
              <button className="px-4 py-2 bg-emerald-600 text-white rounded-lg shadow hover:bg-emerald-700">
                Start Conversation
              </button>
              <button className="px-4 py-2 bg-white border border-emerald-600 text-emerald-600 rounded-lg shadow hover:bg-emerald-50">
                Download Transcript
              </button>
            </div>
          </section>

          {/* Uploaded Files */}
          <section className="bg-white rounded-xl shadow p-4 flex flex-col h-[400px]">
            <h2 className="text-xl font-semibold text-gray-700 mb-2">
              Uploaded Files
            </h2>
            <div className="flex-1 overflow-y-auto border rounded-lg p-4 bg-gray-50 text-gray-600">
              <ul className="list-disc list-inside text-sm">
                <li>company_policy.pdf</li>
                <li>faq.docx</li>
              </ul>
            </div>
            <button className="mt-4 px-4 py-2 bg-white border border-emerald-600 text-emerald-600 rounded-lg shadow hover:bg-emerald-50 self-start">
              Upload Data
            </button>
            <p className="mt-2 text-xs text-gray-500">
              Supported formats: .pdf, .docx, .xlsx, .csv, .txt
            </p>
          </section>
        </div>
      </main>
    </div>
  );
}
