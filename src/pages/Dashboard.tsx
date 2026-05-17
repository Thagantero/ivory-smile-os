import React from 'react';
import { 
  Users, 
  Calendar, 
  TrendingUp, 
  AlertCircle,
  Plus,
  CreditCard,
  MessageSquare
} from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { useDentalStore } from '@/lib/store';
import { useNavigate } from 'react-router-dom';

export const Dashboard = () => {
  const { appointments, patients, invoices } = useDentalStore();
  const navigate = useNavigate();

  const todayStr = new Date().toISOString().split('T')[0];
  const todaysAppts = appointments.filter(a => a.date === todayStr);
  const totalRevenue = invoices.reduce((acc, inv) => acc + inv.paid, 0);
  const outstanding = invoices.reduce((acc, inv) => acc + (inv.amount - inv.paid), 0);

  const stats = [
    { label: "Today's Appointments", value: todaysAppts.length, icon: Calendar, color: 'text-blue-600', bg: 'bg-blue-50' },
    { label: "Active Patients", value: patients.length, icon: Users, color: 'text-purple-600', bg: 'bg-purple-50' },
    { label: "Total Revenue", value: `KES ${totalRevenue.toLocaleString()}`, icon: TrendingUp, color: 'text-emerald-600', bg: 'bg-emerald-50' },
    { label: "Outstanding Balances", value: `KES ${outstanding.toLocaleString()}`, icon: AlertCircle, color: 'text-orange-600', bg: 'bg-orange-50' },
  ];

  return (
    <div className="space-y-8">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-slate-900">Clinic Overview</h1>
          <p className="text-slate-500">Here's what's happening today at DentalOS.</p>
        </div>
        <div className="flex gap-2">
          <Button onClick={() => navigate('/calendar')} className="bg-blue-600 hover:bg-blue-700">
            <Plus size={18} className="mr-2" />
            Book Appointment
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((stat, i) => (
          <Card key={i} className="border-none shadow-sm">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div className={`p-3 rounded-xl ${stat.bg} ${stat.color}`}>
                  <stat.icon size={24} />
                </div>
                <div className="text-right">
                  <p className="text-sm font-medium text-slate-500">{stat.label}</p>
                  <p className="text-2xl font-bold text-slate-900">{stat.value}</p>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <Card className="lg:col-span-2 border-none shadow-sm">
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle className="text-lg font-semibold">Today's Schedule</CardTitle>
            <Button variant="ghost" size="sm" onClick={() => navigate('/calendar')} className="text-blue-600">View Calendar</Button>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {todaysAppts.length > 0 ? todaysAppts.map((appt) => (
                <div key={appt.id} className="flex items-center justify-between p-4 rounded-xl border border-slate-100 hover:border-blue-100 transition-colors bg-white">
                  <div className="flex items-center gap-4">
                    <div className="text-center min-w-[60px]">
                      <p className="text-sm font-bold text-slate-900">{appt.time}</p>
                      <p className="text-xs text-slate-500">{appt.duration} min</p>
                    </div>
                    <div className="h-8 w-[1px] bg-slate-100"></div>
                    <div>
                      <p className="font-semibold text-slate-900">{appt.patientName}</p>
                      <p className="text-xs text-slate-500">{appt.type} • {appt.dentistName}</p>
                    </div>
                  </div>
                  <Badge variant={appt.status === 'Scheduled' ? 'secondary' : 'default'} className="bg-blue-50 text-blue-700 hover:bg-blue-100 border-none">
                    {appt.status}
                  </Badge>
                </div>
              )) : (
                <div className="text-center py-12 text-slate-400">
                  <Calendar size={48} className="mx-auto mb-2 opacity-20" />
                  <p>No appointments scheduled for today.</p>
                </div>
              )}
            </div>
          </CardContent>
        </Card>

        <Card className="border-none shadow-sm">
          <CardHeader>
            <CardTitle className="text-lg font-semibold">Quick Actions</CardTitle>
          </CardHeader>
          <CardContent className="grid grid-cols-1 gap-3">
            <Button variant="outline" className="justify-start gap-3 h-12" onClick={() => navigate('/patients')}>
              <Users size={18} className="text-slate-500" />
              Add New Patient
            </Button>
            <Button variant="outline" className="justify-start gap-3 h-12" onClick={() => navigate('/billing')}>
              <CreditCard size={18} className="text-slate-500" />
              Create New Invoice
            </Button>
            <Button variant="outline" className="justify-start gap-3 h-12" onClick={() => navigate('/messages')}>
              <MessageSquare size={18} className="text-slate-500" />
              Send Reminder
            </Button>
            <div className="pt-4 mt-4 border-t">
              <p className="text-sm font-medium text-slate-900 mb-3">Inventory Alerts</p>
              <div className="space-y-2">
                <div className="flex items-center justify-between p-2 rounded-lg bg-orange-50 text-orange-700 text-xs">
                  <span>Dental Gloves (M)</span>
                  <span className="font-bold">15 Left</span>
                </div>
                <div className="flex items-center justify-between p-2 rounded-lg bg-red-50 text-red-700 text-xs">
                  <span>Local Anesthesia</span>
                  <span className="font-bold">8 Left</span>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};