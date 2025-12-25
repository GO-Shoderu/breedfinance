import { Link } from "react-router-dom";

export function Footer() {
  return (
    <footer className="border-t border-border bg-muted/30">
      <div className="container py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <div className="h-10 w-10 rounded-lg bg-gradient-primary flex items-center justify-center">
                <span className="text-lg font-bold text-primary-foreground">BF</span>
              </div>
              <span className="text-xl font-bold text-foreground">Breed Finance</span>
            </div>
            <p className="text-sm text-muted-foreground">
              Your trusted financial partner in South Africa. Fast, secure, and transparent personal loans.
            </p>
          </div>

          <div>
            <h4 className="font-semibold text-foreground mb-4">Quick Links</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li><Link to="/" className="hover:text-foreground transition-colors">Home</Link></li>
              <li><Link to="/#how-it-works" className="hover:text-foreground transition-colors">How it works</Link></li>
              <li><Link to="/#requirements" className="hover:text-foreground transition-colors">Requirements</Link></li>
              <li><Link to="/#contact" className="hover:text-foreground transition-colors">Contact</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold text-foreground mb-4">Legal</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li><Link to="/privacy" className="hover:text-foreground transition-colors">Privacy Policy</Link></li>
              <li><Link to="/terms" className="hover:text-foreground transition-colors">Terms of Service</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold text-foreground mb-4">Contact</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li>Email: info@breedfinance.co.za</li>
              <li>Phone: +27 11 123 4567</li>
              <li>Johannesburg, South Africa</li>
            </ul>
          </div>
        </div>

        <div className="mt-8 pt-8 border-t border-border text-center text-sm text-muted-foreground">
          <p>© {new Date().getFullYear()} Breed Finance. All rights reserved.</p>
          <p className="mt-1">Registered Credit Provider: NCRCP12345</p>
        </div>
      </div>
    </footer>
  );
}
