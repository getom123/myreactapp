import type { ReactNode } from "react";

type BlogProps = {
  title: string;
  author: string;
  date: string;
  children: ReactNode;
};

function BlogCard({ title, author, date, children }: BlogProps) {
  return (
    <div>
      <h1>{title}</h1>
      <p>
        {author === "Admin"} && {"Featured post"} {author}
      </p>
      <p>at {date}</p>
      <div>{children}</div>
    </div>
  );
}

export default BlogCard;
