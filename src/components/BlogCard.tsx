

interface propsType {
  img: string;
  title: string;
  comment: number;
  date: string;
}

export default function BlogCard({ img, title, date, comment }: propsType) {
  return (
     <div className="space-y-3 sm:space-y-4">

      <img
        className="rounded-lg hover:scale-105 transition-transform w-full h-auto"
        src={img}
        alt="post"
      />

      <div className="text-accent font-medium text-xs sm:text-sm space-x-3">
        <span>{date}</span>
        <span>•</span>
        <span>{comment} Comments</span>
      </div>

      <h3 className="font-bold text-base sm:text-lg md:text-xl line-clamp-2">{title}</h3>

    </div>
  )
}
