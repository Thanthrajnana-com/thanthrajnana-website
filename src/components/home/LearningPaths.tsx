import Image from "next/image";
import Reveal from "@/src/components/home/Reveal";

const paths = [
  {
    title: "IoT",
    text: "Connect sensors to a board and watch live readings on your own dashboard.",
    image: "/course-iot.jpg",
    alt: "A student building a plant-watering project with a soil sensor and pump, holding a phone that shows a live IoT dashboard",
  },
  {
    title: "Web Development",
    text: "Build web apps by snapping visual blocks together, then see them run.",
    image: "/course-web.jpg",
    alt: "A student at a laptop building a task tracker app with visual code blocks",
  },
  {
    title: "Robotics",
    text: "Build a robot, program how it senses and moves, and test it on your desk.",
    image: "/course-robotics.jpg",
    alt: "A student tightening a small wheeled robot built from the Brain Board Kit, with block code open on a laptop",
  },
  {
    title: "Automation",
    text: "Make a model smart home react to motion and light, then program it yourself.",
    image: "/course-automation.jpg",
    alt: "A student working on a model smart home with lights and a solar panel, with block code open on a laptop",
  },
];

/** Four picture cards that show what students can learn, above the list of courses. */
export default function LearningPaths() {
  return (
    <div className="mb-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
      {paths.map((path, i) => (
        <Reveal key={path.title} delay={(i % 4) * 100} className="h-full">
          <article className="card-lift group flex h-full flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
            <div className="overflow-hidden">
              <Image
                src={path.image}
                alt={path.alt}
                width={1000}
                height={563}
                sizes="(min-width: 1280px) 300px, (min-width: 1024px) 23vw, (min-width: 640px) 45vw, 100vw"
                className="aspect-[16/10] w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
              />
            </div>
            <div className="p-5">
              <h3 className="text-lg font-bold text-brand-blue">{path.title}</h3>
              <p className="mt-2 text-sm leading-6 text-slate-600">{path.text}</p>
            </div>
          </article>
        </Reveal>
      ))}
    </div>
  );
}
