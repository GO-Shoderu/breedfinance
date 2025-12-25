import { Card, CardContent } from "@/components/ui/card";

export function LoanInfoSection() {
  return (
    <section className="py-20 bg-muted/30">
      <div className="container">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground">
            Loan Details
          </h2>
          <p className="mt-4 text-muted-foreground">
            Transparent terms with no hidden fees
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl mx-auto">
          <Card className="border-border/50 text-center">
            <CardContent className="p-8">
              <p className="text-sm text-muted-foreground mb-2">Loan Amount</p>
              <p className="text-3xl font-bold text-foreground">R1,000 - R250,000</p>
            </CardContent>
          </Card>
          <Card className="border-border/50 text-center">
            <CardContent className="p-8">
              <p className="text-sm text-muted-foreground mb-2">Repayment Period</p>
              <p className="text-3xl font-bold text-foreground">3 - 72 Months</p>
            </CardContent>
          </Card>
          <Card className="border-border/50 text-center">
            <CardContent className="p-8">
              <p className="text-sm text-muted-foreground mb-2">Interest Rate From</p>
              <p className="text-3xl font-bold text-foreground">15% p.a.</p>
            </CardContent>
          </Card>
        </div>
        <p className="text-center text-sm text-muted-foreground mt-8 max-w-2xl mx-auto">
          * Interest rates vary based on credit profile and loan amount. All loans are subject to 
          credit approval. Breed Finance is a registered credit provider (NCRCP12345).
        </p>
      </div>
    </section>
  );
}
