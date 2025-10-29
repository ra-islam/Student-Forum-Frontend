import Image from "next/image";
import { GraduationCap } from "lucide-react";

const memories = [
  {
    image: "/images/13.jpg",
    subtitle: "BUBT Campus",
    title: "Graduation Day 2024",
    description: "Our final moments as BUBT students",
  },
  {
    image: "/images/home2.jpg",
    subtitle: "CSE 44 Intake",
    title: "Farewell Celebration",
    description: "Four years of friendship and learning",
  },
  {
    image: "/images/03.jpg",
    subtitle: "Alumni Network",
    title: "Professional Meetup",
    description: "Connecting as successful professionals",
  },
];

export function MemoriesSection() {
  return (
    <section className="py-20 md:py-28 bg-linear-to-br from-gray-50 to-blue-50">
      <div className="max-w-7xl mx-auto px-4">
        <div className="text-center max-w-3xl mx-auto mb-20">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-amber-100 text-amber-800 text-sm font-semibold mb-6">
            <GraduationCap className="h-4 w-4" />
            BUBT CSE 44 Journey
          </div>
          <h2 className="text-4xl md:text-5xl font-bold mb-6 text-balance bg-linear-to-r from-blue-900 to-amber-700 bg-clip-text text-transparent">
            Memories That Last Forever
          </h2>
          <p className="text-xl text-gray-600 text-pretty leading-relaxed">
            Celebrating the journey from BUBT students to successful
            professionals around the world
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {memories.map((memory, index) => (
            <div
              key={memory.title}
              className="relative h-80 rounded-3xl overflow-hidden group animate-in fade-in zoom-in duration-500 cursor-pointer"
              style={{ animationDelay: `${(index + 1) * 200}ms` }}
            >
              <Image
                src={memory.image}
                alt={memory.title}
                fill
                className="object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-linear-to-t from-black/70 via-transparent to-transparent flex items-end p-8">
                <div className="text-white">
                  <p className="text-sm font-semibold text-amber-300 mb-2">
                    {memory.subtitle}
                  </p>
                  <h3 className="text-2xl font-bold">{memory.title}</h3>
                  <p className="text-blue-100 mt-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    {memory.description}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
