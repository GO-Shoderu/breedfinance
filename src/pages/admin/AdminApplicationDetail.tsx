import { useParams } from "react-router-dom";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function AdminApplicationDetail() {
  const { id } = useParams();

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold text-foreground">Application Review</h1>
        <p className="text-muted-foreground mt-1">Application ID: {id}</p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Application Details</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-muted-foreground">Application review interface will appear here.</p>
        </CardContent>
      </Card>
    </div>
  );
}
