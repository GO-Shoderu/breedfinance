import { useState } from "react";
import { ArrowRight, Shield, Clock, CheckCircle, Mail, FileText } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

export function HeroSection() {
  const [isDialogOpen, setIsDialogOpen] = useState(false);

  const handleApplyNow = () => {
    setIsDialogOpen(true);
  };

  const emailAddress = "loans@breedfinance.co.za";
  const subject = "Loan Requirements";

  return (
    <>
      <section id="home" className="relative overflow-hidden bg-gradient-to-br from-background via-background to-primary/5 py-20 md:py-32">
        <div className="container relative z-10">
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="text-4xl md:text-6xl font-bold text-foreground leading-tight">
              Your Trusted{" "}
              <span className="text-gradient-primary">
                Financial Partner
              </span>
            </h1>
            <p className="mt-6 text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto">
              Get access to quick, affordable personal loans with flexible repayment terms. 
              We make borrowing simple, transparent, and stress-free.
            </p>
            <div className="mt-8 flex justify-center">
              <Button 
                size="lg" 
                className="bg-gradient-primary hover:opacity-90 text-lg px-8 text-white shadow-lg"
                onClick={handleApplyNow}
              >
                Apply Now <ArrowRight className="ml-2" size={20} />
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

      <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              <Mail className="h-5 w-5 text-primary" />
              Apply for a Loan
            </DialogTitle>
            <DialogDescription>
              Start your loan application by sending us an email with your documents.
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4 py-4">
            <div className="rounded-lg bg-muted p-4 space-y-3">
              <div className="flex items-center gap-2 text-sm font-medium">
                <Mail className="h-4 w-4 text-primary" />
                <span>Email us at:</span>
              </div>
              <a 
                href={`mailto:${emailAddress}?subject=${encodeURIComponent(subject)}`}
                className="block text-lg font-semibold text-primary hover:underline"
              >
                {emailAddress}
              </a>
              <p className="text-sm text-muted-foreground">
                <strong>Subject:</strong> {subject}
              </p>
            </div>
            
            <div className="space-y-2">
              <div className="flex items-center gap-2 text-sm font-medium">
                <FileText className="h-4 w-4 text-primary" />
                <span>In your email, please include:</span>
              </div>
              <ul className="text-sm text-muted-foreground space-y-1 ml-6 list-disc">
                <li>How much you would like to borrow</li>
                <li>Latest 3 months bank statements</li>
                <li>Latest payslip</li>
                <li>Copy of ID document</li>
                <li>Proof of residence</li>
              </ul>
            </div>

            <Button 
              className="w-full bg-gradient-primary hover:opacity-90 text-white shadow-md"
              asChild
            >
              <a href={`mailto:${emailAddress}?subject=${encodeURIComponent(subject)}`}>
                <Mail className="mr-2 h-4 w-4" />
                Open Email Client
              </a>
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </>
  );
}
