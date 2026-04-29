import { useState, useEffect } from "react";

function CounterDemo() {

  //count = nilai sekarang, setCount = fungsi buat ngubah nilainya
  const [count, setCount] = useState(0);

  //useEffect : jalan setiap kali nilai `count` berubah
  useEffect(() => {
    // kalau count bukan 0 dan habis dibagi 10, muncul alert
    if (count !== 0 && count % 10 === 0) {
      alert(`${count} is divisible by 10!`);
    }
  }, [count]);

  return (
    <section id="about" className="py-16 px-6 bg-white text-center">
      
      <h2 className="text-2xl font-bold text-slate-800 mb-2">Counter Demo</h2>
      <p className="text-slate-400 text-sm mb-10">
        coba tekan + sampai kelipatan 10, akan muncul alert!
      </p>

      {/* nampilin nilai count */}
      <p className="text-7xl font-bold text-slate-800 mb-10">{count}</p>

      {/* 3 tombol */}
      <div className="flex justify-center gap-4">
        
        {/* tumboh kurang : setCount dikasih nilai count - 1 */}
        <button
          onClick={() => setCount(count - 1)}
          className="w-14 h-14 rounded-xl bg-blue-100 text-blue-900 font-bold text-2xl hover:bg-blue-200"
        >
          −
        </button>

        {/* reset: langsung set ke 0 */}
        <button
          onClick={() => setCount(0)}
          className="px-6 h-14 rounded-xl bg-slate-100 text-slate-700 font-semibold hover:bg-slate-200"
        >
          Reset
        </button>

        {/* tambah : setCount dikasih nilai count + 1 */}
        <button
          onClick={() => setCount(count + 1)}
          className="w-14 h-14 rounded-xl bg-blue-100 text-blue-700 font-bold text-2xl hover:bg-blue-200"
        >
          +
        </button>
      </div>
    </section>
  );
}

export default CounterDemo;