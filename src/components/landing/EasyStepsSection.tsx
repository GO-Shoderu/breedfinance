import { FileText, UserCheck, CreditCard } from "lucide-react";

const steps = [
  {
    step: 1,
    icon: FileText,
    title: "Apply Online",
    description: "Complete our simple online application form in just a few minutes.",
  },
  {
    step: 2,
    icon: UserCheck,
    title: "Get Approved",
    description: "Our team reviews your application and gets back to you within 24 hours.",
  },
  {
    step: 3,
    icon: CreditCard,
    title: "Receive Funds",
    description: "Once approved, funds are deposited directly into your bank account.",
  },
];

export function EasyStepsSection() {
  return (
    <section id="how-it-works" className="py-20 bg-background">
      <div className="container">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground">
            Getting a Loan is Easy
          </h2>
          <p className="mt-4 text-muted-foreground">
            Three simple steps to get the funds you need
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {steps.map((item) => {
            const Icon = item.icon;
            return (
              <div key={item.step} className="relative text-center">
                <div className="h-20 w-20 mx-auto rounded-2xl bg-gradient-primary flex items-center justify-center mb-6 relative">
                  <Icon className="h-10 w-10 text-primary-foreground" />
                  <span className="absolute -top-2 -right-2 h-8 w-8 rounded-full bg-background border-2 border-primary flex items-center justify-center text-sm font-bold text-primary">
                    {item.step}
                  </span>
                </div>
                <h3 className="text-xl font-semibold text-foreground mb-2">{item.title}</h3>
                <p className="text-muted-foreground">{item.description}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
