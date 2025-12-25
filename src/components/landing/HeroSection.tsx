import { Link } from "react-router-dom";
import { ArrowRight, Shield, Clock, CheckCircle } from "lucide-react";
import { Button } from "@/components/ui/button";

export function HeroSection() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-background via-background to-primary/5 py-20 md:py-32">
      <div className="container relative z-10">
        <div className="max-w-3xl mx-auto text-center">
          <h1 className="text-4xl md:text-6xl font-bold text-foreground leading-tight">
            Your Trusted{" "}
            <span className="bg-gradient-primary bg-clip-text text-transparent">
              Financial Partner
            </span>
          </h1>
          <p className="mt-6 text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto">
            Get access to quick, affordable personal loans with flexible repayment terms. 
            We make borrowing simple, transparent, and stress-free.
          </p>
          <div className="mt-8 flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" className="bg-gradient-primary hover:opacity-90 text-lg px-8" asChild>
              <Link to="/register">
                Apply Now <ArrowRight className="ml-2" size={20} />
              </Link>
            </Button>
            <Button size="lg" variant="outline" className="text-lg px-8" asChild>
              <Link to="#how-it-works">Learn More</Link>
            </Button>
          </div>
          <div className="mt-12 grid grid-cols-1 sm:grid-cols-3 gap-6">
            <div className="flex items-center justify-center gap-3 text-muted-foreground">
              <Shield className="h-6 w-6 text-primary" />
              <span className="text-sm font-medium">Secure & Private</span>
            </div>
            <div className="flex items-center justify-center gap-3 text-muted-foreground">
              <Clock className="h-6 w-6 text-primary" />
              <span className="text-sm font-medium">Fast Approval</span>
            </div>
            <div className="flex items-center justify-center gap-3 text-muted-foreground">
              <CheckCircle className="h-6 w-6 text-primary" />
              <span className="text-sm font-medium">NCR Registered</span>
            </div>
          </div>
        </div>
      </div>
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-primary/10 via-transparent to-transparent" />
    </section>
  );
}
