"use client";

export default function Dashboard() {
  return (
    <div className="h-screen flex flex-col bg-gray-100">
      {/* Header */}
      <header className="bg-emerald-700 text-white px-6 py-4 flex justify-between items-center shadow">
        <h1 className="text-2xl font-bold">CVA Demo</h1>
        <span className="text-sm text-emerald-200">Demo v0.1</span>
      </header>

      <div className="flex flex-1">
        {/* Sidebar */}
        <aside className="w-64 bg-white border-r border-gray-200 p-6 space-y-6">
          <nav className="space-y-3">
            <a href="#" className="block text-gray-700 hover:text-emerald-600">Home</a>
            <a href="#" className="block text-gray-700 hover:text-emerald-600">Upload Data</a>
            <a href="#" className="block text-gray-700 hover:text-emerald-600">Conversation</a>
            <a href="#" className="block text-gray-700 hover:text-emerald-600">Settings</a>
            <a href="#" className="block text-gray-700 hover:text-emerald-600">Contact Us</a>
          </nav>
        </aside>

        {/* Main Content */}
        <main className="flex-1 p-6 space-y-6 overflow-auto">
          {/* Instructions */}
          <div className="bg-yellow-50 border border-yellow-200 text-yellow-700 p-4 rounded-lg">
            <p className="text-sm">
              Upload files such as company policies, FAQs, and manuals. The AI will
              use these documents as reference when answering questions during your
              conversation.
            </p>
          </div>

          {/* Start Conversation Section */}
          <div className="bg-white rounded-xl shadow p-6 text-center">
            <h2 className="text-xl font-semibold text-gray-700 mb-4">
              Start a Conversation
            </h2>
            <div className="flex flex-col sm:flex-row justify-center gap-4">
              <button className="px-8 py-3 bg-emerald-600 text-white text-lg rounded-lg shadow hover:bg-emerald-700">
                🎤 Start Conversation
              </button>
              <button className="px-8 py-3 bg-white border border-emerald-600 text-emerald-600 rounded-lg shadow hover:bg-emerald-50">
                ⬇️ Download Transcript
              </button>
            </div>

            {/* Voice Selection */}
            <div className="mt-6 flex justify-center gap-4">
              <button className="px-4 py-2 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300">
                Male Voice
              </button>
              <button className="px-4 py-2 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300">
                Female Voice
              </button>
            </div>

            {/* Status Indicator */}
            <div className="mt-4 text-sm text-gray-500">
              <span>Status: </span>
              <span className="font-semibold text-emerald-600">Idle</span>
            </div>
          </div>

          {/* Content Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Conversation History */}
            <section className="col-span-2 bg-white rounded-xl shadow p-4 flex flex-col h-[350px]">
              <h2 className="text-xl font-semibold text-gray-700 mb-2">
                Conversation History
              </h2>
              <div className="flex-1 flex items-center justify-center text-gray-400 text-sm border rounded-lg bg-gray-50">
                <p>No conversation yet. Start speaking to see the transcript here.</p>
              </div>
            </section>

            {/* Uploaded Files */}
            <section className="bg-white rounded-xl shadow p-4 flex flex-col h-[350px]">
              <h2 className="text-xl font-semibold text-gray-700 mb-2">
                Uploaded Files
              </h2>
              <div className="flex-1 flex items-center justify-center text-gray-400 text-sm border rounded-lg bg-gray-50">
                <p>No files uploaded yet.</p>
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
    </div>
  );
}
