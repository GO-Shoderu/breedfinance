import { useParams } from "react-router-dom";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function ApplicationDetail() {
  const { id } = useParams();

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold text-foreground">Application Details</h1>
        <p className="text-muted-foreground mt-1">Application ID: {id}</p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Application Information</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-muted-foreground">Application details will appear here.</p>
        </CardContent>
      </Card>
    </div>
  );
}
