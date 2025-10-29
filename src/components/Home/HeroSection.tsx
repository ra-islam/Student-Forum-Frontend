import Link from "next/link";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { Award, Building } from "lucide-react";

export function HeroSection() {
  return (
    <section
      className="relative overflow-hidden min-h-screen flex items-center bg-cover bg-center bg-no-repeat"
      style={{
        backgroundImage:
          "linear-gradient(135deg, rgba(6, 48, 117, 0.6) 0%, rgba(37, 99, 235, 0.5) 50%, rgba(124, 58, 237, 0.6) 85%), url('/images/03.jpg')",
      }}
    >
      <div className="absolute inset-0 bg-black/20"></div>

      <div className="max-w-7xl mx-auto px-4 relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div className="space-y-8 animate-in fade-in slide-in-from-left duration-700 text-white">
            <div className="inline-flex items-center gap-3 px-6 py-3 rounded-full bg-white/20 backdrop-blur-sm text-white text-base font-semibold border border-white/30 animate-in fade-in duration-500">
              <Award className="h-5 w-5" />
              BUBT CSE 44 Intake Alumni Network
            </div>

            <div className="space-y-4">
              <h1 className="text-5xl md:text-7xl font-bold tracking-tight text-balance leading-tight">
                BUBT CSE{" "}
                <span className="bg-linear-to-r from-yellow-400 to-amber-400 bg-clip-text text-transparent">
                  44
                </span>{" "}
                Alumni
              </h1>

              <div className="flex items-center gap-3 text-blue-100">
                <Building className="h-5 w-5" />
                <p className="text-lg font-medium">
                  Bangladesh University of Business & Technology
                </p>
              </div>
            </div>

            <p className="text-xl md:text-2xl text-blue-100 text-pretty leading-relaxed">
              Stay connected with your{" "}
              <span className="font-semibold text-white">
                CSE 44 batch mates
              </span>{" "}
              after graduation. Share career updates, find mentors, and
              maintain the bonds you built during your academic journey.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 items-start pt-4">
              <Link href="/auth/register">
                <Button
                  size="lg"
                  className="w-full sm:w-auto bg-white text-blue-900 hover:bg-blue-50 hover:scale-105 transition-all duration-300 font-semibold text-lg px-8 py-6 shadow-lg"
                >
                  Join Our Network
                </Button>
              </Link>
              <Link href="/auth/login">
                <Button
                  size="lg"
                  variant="outline"
                  className="w-full sm:w-auto bg-transparent border-white text-white hover:bg-white/20 hover:scale-105 transition-all duration-300 font-semibold text-lg px-8 py-6"
                >
                  Alumni Login
                </Button>
              </Link>
            </div>
          </div>

          <div className="relative animate-in fade-in slide-in-from-right duration-700 delay-300">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-4">
                <div className="relative h-48 rounded-2xl overflow-hidden shadow-2xl transform rotate-3 hover:rotate-0 transition-transform duration-500">
                  <Image
                    src="/images/03.jpg"
                    alt="BUBT Graduation"
                    fill
                    className="object-cover hover:scale-110 transition-transform duration-500"
                  />
                </div>
                <div className="relative h-32 rounded-2xl overflow-hidden shadow-2xl transform -rotate-2 hover:rotate-0 transition-transform duration-500">
                  <Image
                    src="/images/home2.jpg"
                    alt="Alumni Networking"
                    fill
                    className="object-cover hover:scale-110 transition-transform duration-500"
                  />
                </div>
              </div>
              <div className="space-y-4 pt-8">
                <div className="relative h-32 rounded-2xl overflow-hidden shadow-2xl transform rotate-2 hover:rotate-0 transition-transform duration-500">
                  <Image
                    src="/images/2.png"
                    alt="CSE 44 Celebration"
                    fill
                    className="object-cover hover:scale-110 transition-transform duration-500"
                  />
                </div>
                <div className="relative h-48 rounded-2xl overflow-hidden shadow-2xl transform -rotate-3 hover:rotate-0 transition-transform duration-500">
                  <Image
                    src="/images/13.jpg"
                    alt="Graduates Celebrating"
                    fill
                    className="object-cover hover:scale-110 transition-transform duration-500"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="absolute top-10 right-10 w-72 h-72 bg-yellow-400/10 rounded-full blur-3xl animate-pulse" />
      <div className="absolute bottom-10 left-10 w-96 h-96 bg-blue-400/10 rounded-full blur-3xl animate-pulse" />
      <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-purple-400/10 rounded-full blur-3xl animate-pulse" />
    </section>
  );
}
 