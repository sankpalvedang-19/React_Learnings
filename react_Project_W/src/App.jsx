import Sidebar from "./components/Sidebar";

function App() {
  return (
    <div className="flex min-h-screen bg-gray-50">
      <Sidebar />

      <main className="flex-1 p-8">
        <h1 className="text-2xl font-bold text-gray-900">
          Welcome to ExpenseFlow
        </h1>
      </main>
    </div>
  );
}

export default App;