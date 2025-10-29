import { Card, CardContent } from "@/components/ui/card";
import {
  Users,
  MessageSquare,
  Shield,
  GraduationCap,
  Globe,
  Zap,
} from "lucide-react";

const features = [
  {
    icon: Users,
    title: "Alumni Directory",
    description:
      "Browse and reconnect with CSE 44 batch mates. Find classmates by industry, location, or company.",
  },
  {
    icon: MessageSquare,
    title: "Career Profiles",
    description:
      "Showcase your professional journey, achievements, and career milestones with detailed alumni profiles.",
  },
  {
    icon: Shield,
    title: "Verified Alumni",
    description:
      "Only verified BUBT CSE 44 graduates can access the network, ensuring authentic connections.",
  },
  {
    icon: GraduationCap,
    title: "Batch Reunions",
    description:
      "Organize and stay informed about CSE 44 batch reunions, networking events, and alumni gatherings.",
  },
  {
    icon: Globe,
    title: "Global Network",
    description:
      "Connect with CSE 44 alumni worldwide, find mentors, or discover job opportunities through your network.",
  },
  {
    icon: Zap,
    title: "Career Growth",
    description:
      "Share job opportunities, get career advice, and support each other's professional development.",
  },
];

export function FeaturesSection() {
  return (
    <section className="py-20 md:py-28 bg-white">
      <div className="max-w-7xl mx-auto px-4">
        <div className="text-center max-w-3xl mx-auto mb-20 animate-in fade-in slide-in-from-bottom duration-700">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-100 text-blue-800 text-sm font-semibold mb-6">
            <Zap className="h-4 w-4" />
            Exclusive for CSE 44 Alumni
          </div>
          <h2 className="text-4xl md:text-5xl font-bold mb-6 text-balance bg-linear-to-r from-blue-900 to-purple-900 bg-clip-text text-transparent">
            Stay Connected After Graduation
          </h2>
          <p className="text-xl text-gray-600 text-pretty leading-relaxed">
            Built specifically for{" "}
            <span className="font-semibold text-blue-900">
              BUBT CSE 44 Intake
            </span>{" "}
            graduates to maintain lifelong connections and professional
            networking
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
          {features.map((feature, index) => (
            <Card
              key={feature.title}
              className="border-2 border-gray-100 hover:border-blue-300 transition-all hover:scale-105 hover:shadow-2xl animate-in fade-in slide-in-from-bottom duration-500 group cursor-pointer"
              style={{ animationDelay: `${(index + 1) * 100}ms` }}
            >
              <CardContent className="p-8">
                <div className="h-16 w-16 rounded-2xl bg-linear-to-br from-blue-500 to-purple-600 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                  <feature.icon className="h-8 w-8 text-white" />
                </div>
                <h3 className="text-2xl font-bold mb-4 text-gray-800 group-hover:text-blue-900 transition-colors">
                  {feature.title}
                </h3>
                <p className="text-gray-600 leading-relaxed text-lg">
                  {feature.description}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
