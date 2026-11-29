import { GraduationCap, ChevronRight } from "lucide-react";
import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { JourneyIndex } from "@/components/blog/JourneyIndex";
import { PostFilterBar } from "@/components/blog/PostFilterBar";
import { getAllPosts } from "@/services/postService";

export default function HomePage() {
  const posts = getAllPosts();
  return (
    <>
      <section className="border-b border-slate-200 bg-gradient-to-b from-white to-paper">
        <Container><div className="max-w-3xl py-10 sm:py-14"><div className="mb-4 inline-flex items-center gap-2 rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1 font-mono text-xs text-emerald-800"><GraduationCap className="h-3.5 w-3.5" />BS Computer Science • 1st Year to 486-Hour OJT</div><h1 className="mb-4 font-serif text-4xl font-bold tracking-tight sm:text-5xl">From Segmentation Faults in CS101 to Shipping Production Code.</h1><p className="mb-6 text-base leading-relaxed text-slate-600 sm:text-lg">An eight-part engineering journal covering freshman C pointers, sophomore Big-O proofs, junior Scrum sprints, an IoT thesis, and 486 hours of On-the-Job Training.</p><div className="flex flex-wrap gap-3"><Link href={`/posts/${posts[0]?.id}`} className="flex items-center gap-2 rounded-lg bg-slate-900 px-4 py-2.5 text-sm font-semibold text-white">Start at Post #1 <ChevronRight className="h-4 w-4" /></Link><Link href="/about" className="rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-sm font-medium">View Curriculum & OJT Tracker</Link></div></div></Container>
      </section>
      <Container><div className="space-y-8 py-8 sm:py-12"><JourneyIndex posts={posts} /><PostFilterBar posts={posts} /></div></Container>
    </>
  );
}
