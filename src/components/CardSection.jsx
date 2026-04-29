import Card from "./Card";
import posts from "../data/posts";

function CardSection() {
  return (
    <section id="portfolio" className="py-12 px-6 bg-slate-50">
      <h2 className="text-2xl font-bold text-center text-slate-800 mb-8">
        Portfolio
      </h2>
      {/*
        grid-cols (1 kolom di hp), sm:grid-cols-2 (2 kolom di tablet), lg:grid-cols-3 (3 kolom di laptop)
      */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 max-w-5xl mx-auto">
        {posts.map((post) => (
          <Card
            key={post.id}
            id={post.id}
            title={post.title}
            body={post.body}
            image={post.image}
          />
        ))}
      </div>
    </section>
  );
}
export default CardSection;