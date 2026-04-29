import Navbar from "./components/Navbar";
import CardSection from "./components/CardSection";
import CounterDemo from "./components/CounterDemo";

function App() {
  return (
    <div className="min-h-screen bg-slate-50">

      <Navbar />

      {/* hero section singkat */}
      <section id="home" className="bg-slate-900 text-white text-center py-20 px-6">
        <h1 className="text-4xl font-bold mb-3">Hai ini lisa</h1>
        <p className="text-slate-400 max-w-md mx-auto">
          tugas TP modul 10, kirain udah selesai..
        </p>
      </section>

      <CardSection />
      <CounterDemo />

      <footer className="bg-slate-900 text-slate-400 text-center py-6 text-sm">
        © 2025 lisa
      </footer>

    </div>
  );
}

export default App;