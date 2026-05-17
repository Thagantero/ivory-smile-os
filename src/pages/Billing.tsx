import React from 'react';
import { Plus, Download, Filter, FileText, CheckCircle2, Clock, AlertCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { useDentalStore } from '@/lib/store';

export const BillingPage = () => {
  const { invoices } = useDentalStore();

  const totalBilled = invoices.reduce((acc, inv) => acc + inv.amount, 0);
  const totalPaid = invoices.reduce((acc, inv) => acc + inv.paid, 0);
  const outstanding = totalBilled - totalPaid;

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'Paid': return <Badge variant="outline" className="bg-emerald-50 text-emerald-700 border-emerald-100">Paid</Badge>;
      case 'Partial': return <Badge variant="outline" className="bg-orange-50 text-orange-700 border-orange-100">Partial</Badge>;
      default: return <Badge variant="outline" className="bg-red-50 text-red-700 border-red-100">Unpaid</Badge>;
    }
  };

  return (
    <div className="space-y-8">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-slate-900">Billing & Payments</h1>
          <p className="text-slate-500">Manage invoices, receipts, and clinic revenue.</p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline"><Download size={18} className="mr-2" /> Export</Button>
          <Button className="bg-blue-600"><Plus size={18} className="mr-2" /> Create Invoice</Button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card className="border-none shadow-sm bg-white">
          <CardContent className="p-6">
            <p className="text-sm font-medium text-slate-500 mb-1">Total Outstanding</p>
            <p className="text-3xl font-bold text-slate-900">KES {outstanding.toLocaleString()}</p>
            <div className="flex items-center gap-1 mt-2 text-red-600 text-xs font-medium">
              <AlertCircle size={14} />
              <span>Includes 4 overdue payments</span>
            </div>
          </CardContent>
        </Card>
        <Card className="border-none shadow-sm bg-white">
          <CardContent className="p-6">
            <p className="text-sm font-medium text-slate-500 mb-1">Collected This Month</p>
            <p className="text-3xl font-bold text-slate-900">KES {(totalPaid * 0.4).toLocaleString()}</p>
            <div className="flex items-center gap-1 mt-2 text-emerald-600 text-xs font-medium">
              <CheckCircle2 size={14} />
              <span>+12% from last month</span>
            </div>
          </CardContent>
        </Card>
        <Card className="border-none shadow-sm bg-white">
          <CardContent className="p-6">
            <p className="text-sm font-medium text-slate-500 mb-1">Pending Insurance</p>
            <p className="text-3xl font-bold text-slate-900">KES 2,450</p>
            <div className="flex items-center gap-1 mt-2 text-blue-600 text-xs font-medium">
              <Clock size={14} />
              <span>8 claims awaiting review</span>
            </div>
          </CardContent>
        </Card>
      </div>

      <Card className="border-none shadow-sm overflow-hidden">
        <CardHeader className="bg-white border-b flex flex-row items-center justify-between">
          <CardTitle className="text-lg font-semibold">Invoices</CardTitle>
          <div className="flex gap-2">
            <Button variant="ghost" size="sm" className="h-8"><Filter size={14} className="mr-2" /> Filter</Button>
          </div>
        </CardHeader>
        <CardContent className="p-0">
          <Table>
            <TableHeader className="bg-slate-50/50">
              <TableRow>
                <TableHead className="w-[120px]">Invoice ID</TableHead>
                <TableHead>Patient</TableHead>
                <TableHead>Date</TableHead>
                <TableHead>Amount</TableHead>
                <TableHead>Paid</TableHead>
                <TableHead>Status</TableHead>
                <TableHead className="text-right">Action</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody className="bg-white">
              {invoices.map((invoice) => (
                <TableRow key={invoice.id} className="hover:bg-slate-50">
                  <TableCell className="font-medium text-blue-600">#{invoice.id.toUpperCase()}</TableCell>
                  <TableCell className="font-semibold text-slate-900">{invoice.patientName}</TableCell>
                  <TableCell className="text-slate-500">{invoice.date}</TableCell>
                  <TableCell className="font-semibold">KES {invoice.amount}</TableCell>
                  <TableCell className="text-emerald-600 font-medium">KES {invoice.paid}</TableCell>
                  <TableCell>{getStatusBadge(invoice.status)}</TableCell>
                  <TableCell className="text-right">
                    <Button variant="ghost" size="sm">
                      <FileText size={16} />
                    </Button>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
};