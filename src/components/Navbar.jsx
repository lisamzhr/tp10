function Navbar() {
  return (
    <nav className="bg-slate-700 text-white px-6 py-4 flex justify-between items-center">
      
      {/*nama*/}
      <span className="font-bold text-lg text-pink-100">KhalisaZM</span>

      {/*menu*/}
      <ul className="flex gap-6 text-sm">
        <li><a href="#home" className=" hover:text-purple-200">Home</a></li>
        <li><a href="#portfolio" className=" hover:text-purple-200">Portfolio</a></li>
        <li><a href="#about" className="hover:text-purple-200">About Me</a></li>
      </ul>
    </nav>
  );
}

export default Navbar;