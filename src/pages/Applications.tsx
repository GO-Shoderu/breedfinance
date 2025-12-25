import { Link } from "react-router-dom";
import { FileText, PlusCircle } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

export default function Applications() {
  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-foreground">My Applications</h1>
          <p className="text-muted-foreground mt-1">View and manage your loan applications.</p>
        </div>
        <Button className="bg-gradient-primary hover:opacity-90" asChild>
          <Link to="/applications/new">
            <PlusCircle className="mr-2 h-4 w-4" /> New Application
          </Link>
        </Button>
      </div>

      <Card>
        <CardContent className="p-12 text-center">
          <div className="h-16 w-16 mx-auto rounded-2xl bg-muted flex items-center justify-center mb-4">
            <FileText className="h-8 w-8 text-muted-foreground" />
          </div>
          <h3 className="text-xl font-semibold text-foreground mb-2">No applications yet</h3>
          <p className="text-muted-foreground mb-6">
            Start your first loan application to see it here.
          </p>
          <Button className="bg-gradient-primary hover:opacity-90" asChild>
            <Link to="/applications/new">Start Application</Link>
          </Button>
        </CardContent>
      </Card>
    </div>
  );
}
