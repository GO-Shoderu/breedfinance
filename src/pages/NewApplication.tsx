import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

export default function NewApplication() {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold text-foreground">New Loan Application</h1>
        <p className="text-muted-foreground mt-1">Complete the form below to apply for a loan.</p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Application Form</CardTitle>
        </CardHeader>
        <CardContent className="text-center py-12">
          <p className="text-muted-foreground mb-4">Multi-step application wizard coming soon.</p>
          <Button variant="outline" disabled>Start Application</Button>
        </CardContent>
      </Card>
    </div>
  );
}
