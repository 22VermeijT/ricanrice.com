import type { Metadata } from "next";
import AnimatedSection from "@/components/ui/AnimatedSection";
import MenuGrid from "@/components/menu/MenuGrid";
import MenuHero from "@/components/menu/MenuHero";
import MenuCTA from "@/components/menu/MenuCTA";
import SofritoSpotlight from "@/components/home/SofritoSpotlight";
import CookingCourseButton from "@/components/course/CookingCourseButton";

export const metadata: Metadata = {
  title: "Full Menu — Authentic Puerto Rican Food Madison WI",
  description:
    "Explore our full menu of authentic Puerto Rican dishes — arroz con gandules, pernil, mofongo, pasteles, and more. Available for catering in Madison, Wisconsin.",
  openGraph: {
    title: "Full Menu — Rican Rice | Authentic Puerto Rican Food Madison WI",
    description: "Explore our full menu of authentic Puerto Rican dishes. Available for catering in Madison, Wisconsin.",
    url: "https://ricanrice.com/menu",
    images: [{ url: "/og", width: 1200, height: 630, alt: "Rican Rice Full Menu" }],
  },
};

export default function MenuPage() {
  return (
    <div className="min-h-screen bg-white">
      <MenuHero />

      <section className="bg-[#3B160D] py-8">
        <div className="max-w-7xl mx-auto px-8 sm:px-12 flex justify-center">
          <CookingCourseButton className="max-w-xl w-full shadow-[0_0_24px_rgba(200,149,44,0.35)]" />
        </div>
      </section>

      <SofritoSpotlight />

      {/* Menu */}
      <section className="py-16 sm:py-24">
        <div className="max-w-7xl mx-auto px-8 sm:px-12">
          <AnimatedSection>
            <MenuGrid showFilters={true} />
          </AnimatedSection>
        </div>
      </section>

      {/* Bottom CTA */}
      <MenuCTA />
    </div>
  );
}
