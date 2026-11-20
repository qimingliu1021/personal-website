import { NightLink as Link } from "./NightNavigation";
import { posts } from "@/lib/posts";

export default function ArticleList({ night = false }) {
  if (night) return (
    <ol className="divide-y divide-white/10 border-y border-white/10">
      {posts.map((post, i) => (
        <li key={post.slug}>
          <Link href={`/blog/${post.slug}`} className="group grid grid-cols-[3rem_1fr_auto] items-center gap-3 py-4 transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 sm:grid-cols-[5.5rem_1fr_auto] sm:py-5">
            <span className="text-xs font-semibold tracking-[0.18em] text-[#f6efd9]/55">{String(i + 1).padStart(2, "0")}</span>
            <h2 className="font-display text-2xl font-normal tracking-tight text-[#f6efd9] transition-colors group-hover:text-[#efd7a5] sm:text-[clamp(22px,2vw,28px)]">{post.title}</h2>
            <span aria-hidden="true" className="text-xl text-[#f6efd9] transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 motion-reduce:transform-none">↗</span>
          </Link>
        </li>
      ))}
    </ol>
  );
  return (
    <ol className="divide-y divide-[#2C2F3B]/20">
      {posts.map((post) => (
        <li key={post.slug}>
          <Link href={`/blog/${post.slug}`} className="group grid grid-cols-[1fr_auto] items-baseline gap-3 rounded-lg py-4 transition-colors hover:bg-black/5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 sm:gap-6 sm:py-4">
            <div>
              <h2 className="font-display text-base font-medium leading-relaxed tracking-tight sm:text-xl">{post.title}</h2>
            </div>
            <span aria-hidden="true" className="text-xl transition-transform group-hover:translate-x-1 motion-reduce:transform-none">↗</span>
          </Link>
        </li>
      ))}
    </ol>
  );
}
