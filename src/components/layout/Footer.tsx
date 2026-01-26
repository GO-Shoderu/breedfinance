import { Link } from "react-router-dom";
export function Footer() {
  return <footer className="border-t border-border bg-muted/30">
      <div className="container py-12">
        

        <div className="mt-8 pt-8 border-t border-border text-center text-sm text-muted-foreground">
          <p>© {new Date().getFullYear()} Breed Finance. All rights reserved.</p>
          <p className="mt-1">Registered Credit Provider</p>
        </div>
      </div>
    </footer>;
}