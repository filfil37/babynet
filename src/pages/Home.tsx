import { ArrowRight, CalendarDays, MessagesSquare, Soup } from "lucide-react";
import { Link } from "react-router";
import heroIllustration from "../assets/hero-hands.png";
import HomeFooter from "../components/home/HomeFooter";

const features = [
  {
    title: "Recipes",
    text: "Discover simple, healthy recipes for your child.",
    to: "/recipes",
    Icon: Soup,
    iconBackground: "bg-pastel-yellow",
  },
  {
    title: "Community",
    text: "Ask questions, share experiences and connect with other parents.",
    to: "/community",
    Icon: MessagesSquare,
    iconBackground: "bg-pastel-blue",
  },
  {
    title: "Consultations",
    text: "Find the right expert for your questions.",
    to: "/consultations",
    Icon: CalendarDays,
    iconBackground: "bg-pastel-lavender",
  },
];

export default function Home() {
  return (
    <div className="bg-community-background font-community text-community-text">
      <main>
        <div className="mx-auto max-w-[1200px] px-4 pb-12 sm:px-6 lg:pb-16">
          <section className="flex flex-col items-center gap-6 pb-10 pt-6 text-center md:pt-10 lg:flex-row lg:justify-center lg:gap-0 lg:pt-12 lg:text-left">
            <div className="max-w-[620px]">
              <h1 className="text-[30px] font-bold leading-[1.12] tracking-[-0.02em] sm:text-[42px] lg:text-[62px] lg:leading-[1.06]">
                For little ones and those{" "}
                <span className="relative inline-block whitespace-nowrap after:absolute after:-bottom-1.5 after:left-0 after:h-3 after:w-full after:rounded-[50%] after:border-b-[3px] after:border-underline-pink after:content-[''] lg:after:-bottom-3 lg:after:h-4 lg:after:border-b-[5px]">
                  raising them.
                </span>
              </h1>

              <p className="mt-5 text-base leading-[1.6] text-community-subtle sm:text-lg mx-auto max-w-[480px] lg:mx-0 lg:mt-7 lg:text-xl lg:leading-8">
                Meal ideas, shared experiences and professional support for your child’s first three years.
              </p>
            </div>

            <img
              src={heroIllustration}
              alt="A baby's hand holding a parent's finger"
              width={746}
              height={800}
              className="order-first my-4 w-[200px] rotate-[24deg] sm:w-[250px] lg:order-none lg:mx-14 lg:my-0 lg:w-[360px]"
            />
          </section>

          <section aria-label="Explore BabyNet" className="grid gap-3 md:grid-cols-3 md:gap-5">
            {features.map((feature) => (
              <Link
                key={feature.title}
                to={feature.to}
                onClick={() => window.scrollTo(0, 0)}
                className="group relative flex items-center gap-4 rounded-[18px] border border-community-border bg-white p-4 transition duration-300 hover:-translate-y-1 hover:shadow-lg hover:shadow-community-text/5 motion-reduce:transition-none motion-reduce:hover:translate-y-0 md:flex-col md:items-start md:gap-0 md:p-6"
              >
                <span
                  className={
                    "flex h-14 w-16 shrink-0 items-center justify-center rounded-[50%] text-community-primary md:h-16 md:w-[76px] " +
                    feature.iconBackground
                  }
                >
                  <feature.Icon size={28} strokeWidth={1.8} aria-hidden="true" />
                </span>
                <div className="pr-8 md:pr-0">
                  <h2 className="text-lg font-bold md:mt-4 md:text-xl">{feature.title}</h2>
                  <p className="mt-1 text-sm leading-normal text-community-subtle md:mt-1.5 md:text-base">{feature.text}</p>
                </div>
                <ArrowRight
                  size={22}
                  aria-hidden="true"
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-community-primary transition-transform duration-300 group-hover:translate-x-1 motion-reduce:transition-none md:right-6 md:top-6 md:translate-y-0"
                />
              </Link>
            ))}
          </section>

          <section className="mt-12 max-w-[850px] md:mt-16">
            <h2 className="text-2xl font-bold md:text-[28px]">About BabyNet</h2>
            <div className="mt-4 space-y-3 text-base leading-[1.75] text-community-body md:text-lg">
              <p>
                Parenthood is one of the most beautiful parts of life, but it also comes with a great deal of
                responsibility. From your child's first meals to their emotional and physical development, there is
                always something new to learn.
              </p>
              <p>
                We created BabyNet to make this journey a little easier. A place where parents can learn from one
                another, find inspiration for everyday meals and turn to professionals when they need guidance.
              </p>
              <p>Parenting comes with many questions, and it's perfectly normal not to have all the answers.</p>
            </div>
          </section>
        </div>
      </main>

      <HomeFooter />
    </div>
  );
}
