import { Zap, Percent, Users, FileCheck } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

const advantages = [
  {
    icon: Zap,
    title: "Quick Approval",
    description: "Get your loan approved within 24 hours with our streamlined process.",
  },
  {
    icon: Percent,
    title: "Competitive Rates",
    description: "Enjoy some of the best interest rates in the South African market.",
  },
  {
    icon: Users,
    title: "Personal Service",
    description: "Dedicated support team to guide you through every step.",
  },
  {
    icon: FileCheck,
    title: "Simple Application",
    description: "Easy online application with minimal documentation required.",
  },
];

export function AdvantagesSection() {
  return (
    <section className="py-20 bg-muted/30">
      <div className="container">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground">
            Why Choose Breed Finance?
          </h2>
          <p className="mt-4 text-muted-foreground">
            We're committed to making your borrowing experience simple, transparent, and rewarding.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {advantages.map((advantage) => {
            const Icon = advantage.icon;
            return (
              <Card key={advantage.title} className="border-border/50 hover:shadow-lg transition-shadow">
                <CardContent className="p-6 text-center">
                  <div className="h-14 w-14 mx-auto rounded-xl bg-gradient-primary flex items-center justify-center mb-4">
                    <Icon className="h-7 w-7 text-primary-foreground" />
                  </div>
                  <h3 className="text-lg font-semibold text-foreground mb-2">{advantage.title}</h3>
                  <p className="text-sm text-muted-foreground">{advantage.description}</p>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
}
