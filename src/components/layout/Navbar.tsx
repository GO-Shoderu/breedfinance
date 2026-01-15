import { useState } from "react";
import { Link } from "react-router-dom";
import { Menu, X, Mail, FileText } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

const navLinks = [
  { label: "Home", href: "/" },
  { label: "How it works", href: "/#how-it-works" },
  { label: "Requirements", href: "/#requirements" },
  { label: "Testimonials", href: "/#testimonials" },
  { label: "Contact", href: "/#contact" },
];

export function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isDialogOpen, setIsDialogOpen] = useState(false);

  const emailAddress = "info@breedfinance.co.za";
  const subject = "Loan Requirements";

  const handleApplyNow = () => {
    setIsDialogOpen(true);
    setMobileMenuOpen(false);
  };

  return (
    <>
      <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <nav className="container flex h-16 items-center justify-between">
          <Link to="/" className="flex items-center gap-2">
            <div className="h-10 w-10 rounded-lg bg-gradient-primary flex items-center justify-center">
              <span className="text-lg font-bold text-primary-foreground">BF</span>
            </div>
            <span className="text-xl font-bold text-foreground">Breed Finance</span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-6">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                to={link.href}
                className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
              >
                {link.label}
              </Link>
            ))}
          </div>

          {/* Desktop Actions */}
          <div className="hidden md:flex items-center gap-3">
            <Button className="bg-gradient-primary hover:opacity-90 text-white shadow-md" onClick={handleApplyNow}>
              Apply Now
            </Button>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden p-2"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </nav>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden border-t border-border bg-background">
            <div className="container py-4 space-y-4">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  to={link.href}
                  className="block text-sm font-medium text-muted-foreground hover:text-foreground"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  {link.label}
                </Link>
              ))}
              <div className="pt-4 border-t border-border">
                <Button className="w-full bg-gradient-primary text-white shadow-md" onClick={handleApplyNow}>
                  Apply Now
                </Button>
              </div>
            </div>
          </div>
        )}
      </header>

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
