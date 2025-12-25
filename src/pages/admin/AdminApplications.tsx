import { FileText } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

export default function AdminApplications() {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold text-foreground">All Applications</h1>
        <p className="text-muted-foreground mt-1">Review and manage loan applications.</p>
      </div>

      <Card>
        <CardContent className="p-12 text-center">
          <div className="h-16 w-16 mx-auto rounded-2xl bg-muted flex items-center justify-center mb-4">
            <FileText className="h-8 w-8 text-muted-foreground" />
          </div>
          <h3 className="text-xl font-semibold text-foreground mb-2">No applications yet</h3>
          <p className="text-muted-foreground">Applications will appear here when users submit them.</p>
        </CardContent>
      </Card>
    </div>
  );
}
