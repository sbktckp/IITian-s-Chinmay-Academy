import { ArrowUpRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { rupees } from "@/lib/format";
import type { Course } from "@/lib/types";

export function CourseCard({ course, owned = false }: { course: Course; owned?: boolean }) {
  return (
    <Link href={`/courses/${course.slug}`} className="card card-hover group flex h-full flex-col overflow-hidden">
      <div className="relative aspect-[4/3] overflow-hidden bg-cream">
        <Image
          src={course.thumbnail}
          alt=""
          fill
          sizes="(min-width:1024px) 420px, (min-width:640px) 50vw, 100vw"
          quality={85}
          className="object-cover transition duration-1000 ease-out-expo group-hover:scale-110"
        />
        {course.isSample && (
          <span className="absolute top-4 right-4 rounded-full bg-sun-400 px-3 py-1 text-[11px] font-bold tracking-wider text-ink uppercase">Sample</span>
        )}
      </div>
      <div className="flex flex-1 flex-col p-6">
        <p className="text-[11px] font-bold tracking-[0.2em] text-flame-600 uppercase">
          {course.category} · {course.lessons.length} lessons
        </p>
        <h3 className="mt-3 text-2xl leading-snug font-semibold">{course.title}</h3>
        <p className="mt-2 text-[15px] leading-7 text-muted">{course.subtitle}</p>
        <div className="mt-auto flex items-center justify-between border-t border-line pt-5 max-sm:mt-5">
          <span className="font-display text-3xl font-semibold tracking-tight">{owned ? "Purchased" : rupees(course.pricePaise)}</span>
          <span className="grid size-12 place-items-center rounded-full border border-ink/20 transition duration-500 group-hover:rotate-45 group-hover:border-flame-500 group-hover:bg-flame-500 group-hover:text-white">
            <ArrowUpRight className="size-5" aria-hidden />
            <span className="sr-only">View course</span>
          </span>
        </div>
      </div>
    </Link>
  );
}
