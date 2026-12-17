import Link from "next/link";

const LABEL = "Puerto Rican Cooking Classes Available Now — Click to Register";

export default function CookingCourseButton({
  className = "",
}: {
  className?: string;
}) {
  return (
    <Link
      href="/cooking-course"
      className={`inline-flex items-center justify-center text-center bg-[#C8952C] text-[#3B160D] font-bold leading-snug px-5 py-3.5 transition-colors hover:bg-[#d9a63d] ${className}`}
    >
      {LABEL}
    </Link>
  );
}
