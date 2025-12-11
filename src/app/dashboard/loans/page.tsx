import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { loans } from "@/lib/data";
import { Separator } from "@/components/ui/separator";

export default function LoansPage() {
  return (
    <div className="flex flex-col gap-8">
      <div>
        <h1 className="text-3xl font-bold font-headline tracking-tight">
          Loan Information
        </h1>
        <p className="text-muted-foreground">
          View details for all your active loans.
        </p>
      </div>

      {loans.map((loan) => (
        <Card key={loan.id} className="shadow-sm">
          <CardHeader>
            <CardTitle>{loan.type} ({loan.id})</CardTitle>
            <CardDescription>
              Principal Amount: ${loan.principal.toLocaleString('en-US', { minimumFractionDigits: 2 })}
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4 mb-6">
              <div>
                <p className="text-sm text-muted-foreground">Remaining Balance</p>
                <p className="text-2xl font-bold">
                  ${loan.balance.toLocaleString('en-US', { minimumFractionDigits: 2 })}
                </p>
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Interest Rate</p>
                <p className="text-2xl font-bold">{loan.interestRate}%</p>
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Next Payment</p>
                <p className="text-2xl font-bold">
                  ${loan.nextPaymentAmount.toLocaleString('en-US', { minimumFractionDigits: 2 })}
                </p>
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Due Date</p>
                <p className="text-2xl font-bold">
                  {new Date(loan.nextPaymentDate).toLocaleDateString()}
                </p>
              </div>
            </div>

            <Separator className="my-6"/>

            <h3 className="text-lg font-semibold mb-4">Payment History</h3>
            <div className="rounded-md border">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Date</TableHead>
                    <TableHead className="text-right">Total Paid</TableHead>
                    <TableHead className="text-right">Principal</TableHead>
                    <TableHead className="text-right">Interest</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {loan.history.map((payment, index) => (
                    <TableRow key={index}>
                      <TableCell>
                        {new Date(payment.date).toLocaleDateString()}
                      </TableCell>
                      <TableCell className="text-right font-medium">
                        ${payment.amount.toFixed(2)}
                      </TableCell>
                      <TableCell className="text-right">
                        ${payment.principal.toFixed(2)}
                      </TableCell>
                      <TableCell className="text-right">
                        ${payment.interest.toFixed(2)}
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}
