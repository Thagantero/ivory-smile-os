import React from 'react';
import { 
  Plus, 
  Search, 
  AlertTriangle, 
  ArrowRightLeft,
  Package,
  ShoppingCart,
  Layers
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { useDentalStore } from '@/lib/store';

export const InventoryPage = () => {
  const { inventory } = useDentalStore();

  const lowStockItems = inventory.filter(item => item.stock <= item.minStock);

  return (
    <div className="space-y-8">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-slate-900">Inventory Management</h1>
          <p className="text-slate-500">Track supplies, stock levels, and order history.</p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" className="gap-2"><ShoppingCart size={18} /> Orders</Button>
          <Button className="bg-blue-600 gap-2"><Plus size={18} /> Add Item</Button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card className="border-none shadow-sm bg-white">
          <CardContent className="p-6 flex items-center gap-4">
            <div className="p-3 bg-blue-50 text-blue-600 rounded-xl">
              <Layers size={24} />
            </div>
            <div>
              <p className="text-sm font-medium text-slate-500">Total SKU</p>
              <p className="text-2xl font-bold text-slate-900">{inventory.length}</p>
            </div>
          </CardContent>
        </Card>
        <Card className="border-none shadow-sm bg-white">
          <CardContent className="p-6 flex items-center gap-4">
            <div className="p-3 bg-orange-50 text-orange-600 rounded-xl">
              <AlertTriangle size={24} />
            </div>
            <div>
              <p className="text-sm font-medium text-slate-500">Low Stock Alerts</p>
              <p className="text-2xl font-bold text-slate-900">{lowStockItems.length}</p>
            </div>
          </CardContent>
        </Card>
        <Card className="border-none shadow-sm bg-white">
          <CardContent className="p-6 flex items-center gap-4">
            <div className="p-3 bg-emerald-50 text-emerald-600 rounded-xl">
              <ArrowRightLeft size={24} />
            </div>
            <div>
              <p className="text-sm font-medium text-slate-500">Last 7 Days Usage</p>
              <p className="text-2xl font-bold text-slate-900">142 Units</p>
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="flex flex-col md:flex-row gap-4">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
          <Input className="pl-10 bg-white border-none shadow-sm h-11" placeholder="Search supplies by name or category..." />
        </div>
        <Button variant="outline" className="h-11 px-6">Filter</Button>
      </div>

      <Card className="border-none shadow-sm overflow-hidden">
        <CardContent className="p-0">
          <Table>
            <TableHeader className="bg-slate-50/50">
              <TableRow>
                <TableHead>Item Name</TableHead>
                <TableHead>Category</TableHead>
                <TableHead>Stock Level</TableHead>
                <TableHead>Min. Level</TableHead>
                <TableHead>Unit</TableHead>
                <TableHead>Status</TableHead>
                <TableHead className="text-right">Action</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody className="bg-white">
              {inventory.map((item) => (
                <TableRow key={item.id} className="hover:bg-slate-50">
                  <TableCell className="font-semibold text-slate-900">{item.name}</TableCell>
                  <TableCell>
                    <Badge variant="outline" className="font-normal text-slate-500 bg-slate-50">{item.category}</Badge>
                  </TableCell>
                  <TableCell className="font-bold">{item.stock}</TableCell>
                  <TableCell className="text-slate-500">{item.minStock}</TableCell>
                  <TableCell className="text-slate-500">{item.unit}</TableCell>
                  <TableCell>
                    {item.stock <= item.minStock ? (
                      <Badge variant="outline" className="bg-red-50 text-red-700 border-red-100">Low Stock</Badge>
                    ) : (
                      <Badge variant="outline" className="bg-emerald-50 text-emerald-700 border-emerald-100">In Stock</Badge>
                    )}
                  </TableCell>
                  <TableCell className="text-right">
                    <Button variant="ghost" size="sm" className="text-blue-600">Update</Button>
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