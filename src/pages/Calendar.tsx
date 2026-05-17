import React, { useState } from 'react';
import { ChevronLeft, ChevronRight, Plus, Clock, User, Stethoscope } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { useDentalStore } from '@/lib/store';
import { 
  Dialog, 
  DialogContent, 
  DialogHeader, 
  DialogTitle, 
  DialogTrigger 
} from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { toast } from 'sonner';

const HOURS = Array.from({ length: 10 }, (_, i) => i + 8); // 8 AM to 5 PM
const CHAIRS = [1, 2, 3];

export const CalendarPage = () => {
  const { appointments, addAppointment, patients } = useDentalStore();
  const [selectedDate, setSelectedDate] = useState(new Date().toISOString().split('T')[0]);
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);

  const todaysAppts = appointments.filter(a => a.date === selectedDate);

  const handleAddAppointment = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const patientId = formData.get('patientId') as string;
    const patient = patients.find(p => p.id === patientId);

    const newAppt = {
      id: Math.random().toString(36).substr(2, 9),
      patientId: patientId,
      patientName: patient?.name || 'Unknown',
      dentistName: formData.get('dentist') as string,
      date: selectedDate,
      time: formData.get('time') as string,
      duration: Number(formData.get('duration')),
      status: 'Scheduled' as const,
      type: formData.get('type') as any,
      chair: Number(formData.get('chair')),
    };

    addAppointment(newAppt);
    setIsAddModalOpen(false);
    toast.success('Appointment scheduled successfully!');
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Clinic Schedule</h1>
          <div className="flex items-center gap-2 text-slate-500">
            <Button variant="ghost" size="icon" className="h-8 w-8">
              <ChevronLeft size={16} />
            </Button>
            <span className="font-medium">{new Date(selectedDate).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}</span>
            <Button variant="ghost" size="icon" className="h-8 w-8">
              <ChevronRight size={16} />
            </Button>
          </div>
        </div>
        
        <Dialog open={isAddModalOpen} onOpenChange={setIsAddModalOpen}>
          <DialogTrigger asChild>
            <Button className="bg-blue-600 hover:bg-blue-700">
              <Plus size={18} className="mr-2" />
              Add Appointment
            </Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Schedule Appointment</DialogTitle>
            </DialogHeader>
            <form onSubmit={handleAddAppointment} className="space-y-4 py-4">
              <div className="grid gap-4">
                <div className="grid gap-2">
                  <Label htmlFor="patient">Patient</Label>
                  <Select name="patientId" required>
                    <SelectTrigger>
                      <SelectValue placeholder="Select patient" />
                    </SelectTrigger>
                    <SelectContent>
                      {patients.map(p => (
                        <SelectItem key={p.id} value={p.id}>{p.name}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="grid gap-2">
                    <Label htmlFor="time">Time</Label>
                    <Select name="time" required>
                      <SelectTrigger>
                        <SelectValue placeholder="Time" />
                      </SelectTrigger>
                      <SelectContent>
                        {HOURS.map(h => (
                          <SelectItem key={h} value={`${h.toString().padStart(2, '0')}:00`}>
                            {h > 12 ? `${h-12}:00 PM` : `${h}:00 AM`}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="grid gap-2">
                    <Label htmlFor="chair">Chair/Operatory</Label>
                    <Select name="chair" required>
                      <SelectTrigger>
                        <SelectValue placeholder="Select chair" />
                      </SelectTrigger>
                      <SelectContent>
                        {CHAIRS.map(c => (
                          <SelectItem key={c} value={c.toString()}>Chair {c}</SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="grid gap-2">
                    <Label htmlFor="type">Procedure</Label>
                    <Select name="type" required>
                      <SelectTrigger>
                        <SelectValue placeholder="Type" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="Checkup">Checkup</SelectItem>
                        <SelectItem value="Cleaning">Cleaning</SelectItem>
                        <SelectItem value="Filling">Filling</SelectItem>
                        <SelectItem value="Root Canal">Root Canal</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="grid gap-2">
                    <Label htmlFor="duration">Duration (min)</Label>
                    <Input name="duration" type="number" defaultValue="30" required />
                  </div>
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="dentist">Dentist</Label>
                  <Select name="dentist" required>
                    <SelectTrigger>
                      <SelectValue placeholder="Select dentist" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Dr. Smith">Dr. Smith</SelectItem>
                      <SelectItem value="Dr. Lee">Dr. Lee</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
              <Button type="submit" className="w-full bg-blue-600">Schedule</Button>
            </form>
          </DialogContent>
        </Dialog>
      </div>

      <Card className="border-none shadow-sm overflow-x-auto">
        <CardContent className="p-0">
          <div className="min-w-[800px]">
            <div className="grid grid-cols-[100px_repeat(3,1fr)] border-b bg-slate-50">
              <div className="p-4 font-medium text-slate-500 text-sm border-r">Time</div>
              {CHAIRS.map(c => (
                <div key={c} className="p-4 font-bold text-slate-900 text-sm text-center">Chair {c}</div>
              ))}
            </div>
            
            <div className="relative">
              {HOURS.map(hour => (
                <div key={hour} className="grid grid-cols-[100px_repeat(3,1fr)] h-24 border-b group">
                  <div className="p-4 text-xs font-medium text-slate-400 border-r bg-slate-50/50">
                    {hour > 12 ? `${hour-12} PM` : `${hour} AM`}
                  </div>
                  {CHAIRS.map(chair => {
                    const appt = todaysAppts.find(a => 
                      a.chair === chair && 
                      parseInt(a.time.split(':')[0]) === hour
                    );
                    
                    return (
                      <div key={`${hour}-${chair}`} className="relative border-r last:border-r-0 p-2">
                        {appt && (
                          <div className="absolute inset-x-2 inset-y-2 bg-blue-100/80 border-l-4 border-blue-600 rounded-lg p-2 overflow-hidden shadow-sm hover:shadow-md transition-shadow cursor-pointer">
                            <p className="text-xs font-bold text-blue-900 truncate">{appt.patientName}</p>
                            <div className="flex items-center gap-1 mt-1">
                              <Stethoscope size={10} className="text-blue-700" />
                              <p className="text-[10px] text-blue-700 font-medium truncate">{appt.type}</p>
                            </div>
                            <p className="text-[10px] text-blue-600/70">{appt.time} • {appt.duration}m</p>
                          </div>
                        )}
                        {!appt && (
                          <div className="w-full h-full opacity-0 group-hover:opacity-100 flex items-center justify-center">
                            <Button variant="ghost" size="icon" className="h-8 w-8 text-slate-300 hover:text-blue-600">
                              <Plus size={16} />
                            </Button>
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              ))}
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};