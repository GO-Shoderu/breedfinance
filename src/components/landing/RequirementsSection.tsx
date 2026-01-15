import { Check } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const requirements = [
  "South African citizen or permanent resident",
  "Be 18 years or older",
  "Have a valid South African ID",
  "Be permanently employed",
  "Have a bank account in your name",
  "Earn a minimum of R3,500 per month",
  "Have a clean credit record (no judgments)",
  "Provide 3 months' bank statements",
  "Provide proof of residence",
  "Provide most recent payslip",
];

export function RequirementsSection() {
  return (
    <section id="requirements" className="py-20 bg-background">
      <div className="container">
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground">
              Requirements
            </h2>
            <p className="mt-4 text-muted-foreground">
              Make sure you meet these criteria before applying
            </p>
          </div>
          <Card className="border-border/50">
            <CardHeader>
              <CardTitle>What you need to apply</CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {requirements.map((requirement) => (
                  <li key={requirement} className="flex items-start gap-3">
                    <div className="h-6 w-6 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0 mt-0.5">
                      <Check className="h-4 w-4 text-primary" />
                    </div>
                    <span className="text-muted-foreground">{requirement}</span>
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
}
