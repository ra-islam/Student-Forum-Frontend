import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

export function CTASection() {
  return (
    <section className="py-20 md:py-28 bg-linear-to-br from-blue-900 to-purple-900">
      <div className="container mx-auto px-4">
        <Card className="max-w-5xl mx-auto bg-linear-to-br from-white to-blue-50 border-0 shadow-2xl animate-in fade-in zoom-in duration-700 overflow-hidden">
          <CardContent className="p-12 text-center relative">
            <div className="absolute top-0 right-0 w-32 h-32 bg-blue-200 rounded-full -translate-y-16 translate-x-16"></div>
            <div className="absolute bottom-0 left-0 w-24 h-24 bg-purple-200 rounded-full translate-y-12 -translate-x-12"></div>

            <div className="relative z-10 space-y-8">
              <div className="space-y-4">
                <h2 className="text-4xl md:text-5xl font-bold text-balance bg-linear-to-r from-blue-900 to-purple-900 bg-clip-text text-transparent">
                  Ready to Reconnect with CSE 44?
                </h2>
                <p className="text-xl text-gray-600 text-pretty max-w-2xl mx-auto leading-relaxed">
                  Join hundreds of{" "}
                  <span className="font-semibold text-blue-900">
                    BUBT CSE 44 alumni
                  </span>{" "}
                  already using our network to maintain friendships, find
                  career opportunities, and celebrate their post-graduation
                  success together.
                </p>
              </div>

              <div className="flex flex-col sm:flex-row gap-6 justify-center items-center pt-8">
                <Link href="/auth/register">
                  <Button
                    size="lg"
                    className="bg-linear-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white px-12 py-6 text-lg font-semibold hover:scale-105 transition-all duration-300 shadow-lg"
                  >
                    Join CSE 44 Network
                  </Button>
                </Link>
                <Link href="/students">
                  <Button
                    size="lg"
                    variant="outline"
                    className="border-2 border-blue-600 text-blue-600 hover:bg-blue-600 hover:text-white px-12 py-6 text-lg font-semibold hover:scale-105 transition-all duration-300"
                  >
                    Browse Alumni
                  </Button>
                </Link>
              </div>

              <div className="pt-8">
                <p className="text-gray-500 text-sm">
                  Verified access for BUBT CSE 44 Intake graduates only
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </section>
  );
}
