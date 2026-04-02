import BlogCard from "./BlogCard";


const data = [
  {
    img: "/s.jpg",
    title: "Lorem ipsum dolor sit amet",
    date: "Sep 27, 2023",
    comment: 8,
  },
  {
    img: "/s3.jpg",
    title: "Lorem ipsum dolor sit amet",
    date: "Sep 25, 2023",
    comment: 1,
  },
  {
    img: "/s2.jpg",
    title: "Lorem ipsum dolor sit amet",
    date: "Sep 30, 2023",
    comment: 6,
  },
]

export default function BolgSection() {
  return (
     <div className="container mx-auto px-4 pt-16 sm:pt-24 md:pt-32">

      <h2 className="font-bold text-xl sm:text-2xl md:text-3xl">Latest News</h2>

      <p className="text-gray-500 text-sm sm:text-base mt-2">
        Present posts in a best way to highlight interesting moments of your blog.
      </p>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 md:gap-8 pt-6 sm:pt-8 md:pt-12">

        {data.map((item) => (
          <BlogCard
            key={item.date}
            img={item.img}
            title={item.title}
            date={item.date}
            comment={item.comment}
          />
        ))}

      </div>

    </div>
  );
}
