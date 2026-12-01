import LeftPanel from "./components/LeftPanel";
import LoginCard from "./components/LoginCard";

export default function App() {
  return (
    <div className="min-h-screen grid grid-cols-1 lg:grid-cols-2 bg-[#f7f7fb]">
      <LeftPanel />
      <main className="flex items-center justify-center px-5 py-12">
        <LoginCard />
      </main>
    </div>
  );
}