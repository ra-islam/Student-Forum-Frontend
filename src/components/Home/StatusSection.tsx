import React from "react";

const stats = [
  {
    value: "500+",
    label: "Graduated Alumni",
    subtitle: "CSE 44 Intake",
    delay: 100,
  },
  {
    value: "50+",
    label: "Companies Joined",
    subtitle: "Top Tech & Corporate",
    delay: 200,
  },
  {
    value: "15+",
    label: "Countries Worldwide",
    subtitle: "Global Presence",
    delay: 300,
  },
  {
    value: "100%",
    label: "BUBT Verified",
    subtitle: "Authentic Network",
    delay: 400,
  },
];

function StatusSection() {
  return (
    <section className="py-20 bg-linear-to-b from-blue-50 to-white border-y">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-4 gap-8 max-w-5xl mx-auto">
          {stats.map((stat) => (
            <div
              key={stat.label}
              className="text-center space-y-4 animate-in fade-in zoom-in duration-500 p-6 rounded-2xl bg-white shadow-lg hover:shadow-xl transition-shadow"
              style={{ animationDelay: `${stat.delay}ms` }}
            >
              <div className="text-5xl md:text-6xl font-bold text-blue-900 bg-linear-to-br from-blue-600 to-purple-600 bg-clip-text">
                {stat.value}
              </div>
              <div className="text-lg font-semibold text-gray-700">
                {stat.label}
              </div>
              <div className="text-sm text-gray-500">{stat.subtitle}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default StatusSection;
