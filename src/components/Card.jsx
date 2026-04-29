function Card({ id, title, body, image }) {
  return (
    <div className="bg-white rounded-xl shadow-sm border border-slate-100 overflow-hidden flex flex-col">
      
      {/*gambar di atas */}
      <img src={image} alt={title} className="w-full h-48 object-cover" />

      {/*konten di bawah gambar */}
      <div className="p-4 flex flex-col gap-2 flex-1">
        
        <span className="text-xs text-purple-300 font-semibold">Post #{id}</span>
        
        {/* Title */}
        <h2 className="text-slate-800 font-bold text-sm leading-snug capitalize">
          {title}
        </h2>
        
        {/* Body */}
        <p className="text-slate-500 text-sm leading-relaxed flex-1">
          {body}
        </p>

        <button className="mt-2 text-sm text-white text-purple-200 hover:text-purple-300 rounded-lg py-2 px-4 w-fit">
          Read More
        </button>

      </div>
    </div>
  );
}

export default Card;