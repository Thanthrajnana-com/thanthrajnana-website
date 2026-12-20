import Image from "next/image";
import { toneAt } from "@/src/components/fun/ui";
import Reveal from "@/src/components/home/Reveal";

/** One picture per course, in the order the courses are shown. Courses are matched to a picture by slug. */
export const learningPaths = [
  {
    slug: "robotics",
    emoji: "🤖",
    title: "Robotics",
    text: "Build a robot, program how it senses and moves, and test it on your desk.",
    image: "/course-robotics.jpg",
    alt: "A student tightening a small wheeled robot built from the Brain Board Kit, with block code open on a laptop",
  },
  {
    slug: "iot",
    emoji: "📶",
    title: "IoT",
    text: "Connect sensors to a board and watch live readings on your own dashboard.",
    image: "/course-iot.jpg",
    alt: "A student building a plant-watering project with a soil sensor and pump, holding a phone that shows a live IoT dashboard",
  },
  {
    slug: "automation",
    emoji: "🏠",
    title: "Automation",
    text: "Make a model smart home react to motion and light, then program it yourself.",
    image: "/course-automation.jpg",
    alt: "A student working on a model smart home with lights and a solar panel, with block code open on a laptop",
  },
  {
    slug: "web-development",
    emoji: "🌐",
    title: "Web Development",
    text: "Build web apps by snapping visual blocks together, then see them run.",
    image: "/course-web.jpg",
    alt: "A student at a laptop building a task tracker app with visual code blocks",
  },
];

/** Four picture cards that stand in for the course list when the courses cannot be loaded. */
export default function LearningPaths() {
  return (
    <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
      {learningPaths.map((path, i) => {
        const { color, tint } = toneAt(i);
        return (
          <Reveal key={path.title} from="pop" delay={i * 110} className="h-full">
            <article className="card-fun card-pop group flex h-full flex-col overflow-hidden border-b-[7px]" style={{ borderBottomColor: color }}>
              <div className="overflow-hidden">
                <Image
                  src={path.image}
                  alt={path.alt}
                  width={1000}
                  height={563}
                  sizes="(min-width: 1160px) 270px, (min-width: 1024px) 23vw, (min-width: 640px) 45vw, 100vw"
                  className="aspect-[16/10] w-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
                />
              </div>
              <div className="relative flex-1 p-5 pt-8">
                <span aria-hidden="true" className="absolute -top-7 left-4 grid size-14 place-items-center rounded-[20px] border-4 border-white text-3xl leading-none shadow-sm" style={{ background: tint }}>{path.emoji}</span>
                <h3 className="text-xl font-extrabold leading-snug" style={{ color }}>{path.title}</h3>
                <p className="mt-1.5 text-sm leading-6 text-slate-600">{path.text}</p>
              </div>
            </article>
          </Reveal>
        );
      })}
    </div>
  );
}
