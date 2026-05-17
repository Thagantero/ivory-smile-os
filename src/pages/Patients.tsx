import React, { useState } from 'react';
import { Search, Plus, Phone, Mail, Calendar, FileText, ChevronRight, Users } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { useDentalStore } from '@/lib/store';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';

export const PatientsPage = () => {
  const { patients } = useDentalStore();
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedPatientId, setSelectedPatientId] = useState<string | null>(null);

  const filteredPatients = patients.filter(p => 
    p.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    p.phone.includes(searchTerm)
  );

  const selectedPatient = patients.find(p => p.id === selectedPatientId);

  return (
    <div className="h-[calc(100vh-140px)] flex gap-6 overflow-hidden">
      {/* Patient List */}
      <div className={`flex-1 flex flex-col min-w-0 ${selectedPatientId ? 'hidden lg:flex' : 'flex'}`}>
        <div className="flex items-center justify-between mb-6">
          <h1 className="text-2xl font-bold text-slate-900">Patient Database</h1>
          <Button className="bg-blue-600 hover:bg-blue-700">
            <Plus size={18} className="mr-2" />
            New Patient
          </Button>
        </div>

        <div className="relative mb-6">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
          <Input 
            className="pl-10 bg-white border-none shadow-sm h-11" 
            placeholder="Search by name, phone, or email..." 
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>

        <div className="flex-1 overflow-y-auto space-y-2 pr-2 custom-scrollbar">
          {filteredPatients.map(patient => (
            <Card 
              key={patient.id} 
              className={`border-none shadow-sm cursor-pointer transition-all ${selectedPatientId === patient.id ? 'ring-2 ring-blue-500 bg-blue-50/30' : 'hover:bg-slate-50'}`}
              onClick={() => setSelectedPatientId(patient.id)}
            >
              <CardContent className="p-4 flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <Avatar className="h-12 w-12 border">
                    <AvatarFallback className="bg-slate-100 text-slate-600">{patient.name.split(' ').map(n => n[0]).join('')}</AvatarFallback>
                  </Avatar>
                  <div>
                    <p className="font-semibold text-slate-900">{patient.name}</p>
                    <div className="flex items-center gap-2 text-xs text-slate-500 mt-0.5">
                      <span>{patient.phone}</span>
                      <span>•</span>
                      <span>Last visit: {patient.lastVisit || 'Never'}</span>
                    </div>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  {patient.balance > 0 && (
                    <Badge variant="outline" className="text-orange-600 bg-orange-50 border-orange-100">
                      KES {patient.balance} Due
                    </Badge>
                  )}
                  <ChevronRight size={18} className="text-slate-300" />
                </div>
              </CardContent>
            </Card>
          ))}
          {filteredPatients.length === 0 && (
            <div className="text-center py-20 text-slate-400">
              <Users size={48} className="mx-auto mb-2 opacity-20" />
              <p>No patients found matching your search.</p>
            </div>
          )}
        </div>
      </div>

      {/* Patient Profile View */}
      {selectedPatientId && selectedPatient ? (
        <div className="flex-[1.5] flex flex-col min-w-0 bg-white rounded-2xl shadow-sm border overflow-hidden">
          <div className="p-6 border-b bg-slate-50/50">
            <div className="flex items-center justify-between mb-6">
              <Button variant="ghost" size="sm" className="lg:hidden" onClick={() => setSelectedPatientId(null)}>
                ← Back to list
              </Button>
              <div className="flex gap-2">
                <Button variant="outline" size="sm">Edit</Button>
                <Button variant="outline" size="sm" className="text-red-600 hover:bg-red-50 hover:text-red-700">Archive</Button>
              </div>
            </div>
            
            <div className="flex items-start gap-6">
              <Avatar className="h-20 w-20 border-4 border-white shadow-sm">
                <AvatarFallback className="text-xl bg-blue-600 text-white">{selectedPatient.name.split(' ').map(n => n[0]).join('')}</AvatarFallback>
              </Avatar>
              <div className="flex-1">
                <h2 className="text-2xl font-bold text-slate-900">{selectedPatient.name}</h2>
                <div className="flex flex-wrap gap-x-6 gap-y-2 mt-2">
                  <div className="flex items-center gap-2 text-sm text-slate-600">
                    <Phone size={14} className="text-slate-400" />
                    {selectedPatient.phone}
                  </div>
                  <div className="flex items-center gap-2 text-sm text-slate-600">
                    <Mail size={14} className="text-slate-400" />
                    {selectedPatient.email}
                  </div>
                  <div className="flex items-center gap-2 text-sm text-slate-600">
                    <Calendar size={14} className="text-slate-400" />
                    DOB: {selectedPatient.dob}
                  </div>
                </div>
              </div>
            </div>
          </div>

          <Tabs defaultValue="history" className="flex-1 flex flex-col min-h-0">
            <div className="px-6 border-b">
              <TabsList className="bg-transparent border-b-0 h-12 p-0 gap-8">
                <TabsTrigger value="history" className="data-[state=active]:border-b-2 data-[state=active]:border-blue-600 data-[state=active]:shadow-none rounded-none h-full px-0">Timeline</TabsTrigger>
                <TabsTrigger value="notes" className="data-[state=active]:border-b-2 data-[state=active]:border-blue-600 data-[state=active]:shadow-none rounded-none h-full px-0">Clinical Notes</TabsTrigger>
                <TabsTrigger value="files" className="data-[state=active]:border-b-2 data-[state=active]:border-blue-600 data-[state=active]:shadow-none rounded-none h-full px-0">X-Rays & Files</TabsTrigger>
                <TabsTrigger value="billing" className="data-[state=active]:border-b-2 data-[state=active]:border-blue-600 data-[state=active]:shadow-none rounded-none h-full px-0">Financial</TabsTrigger>
              </TabsList>
            </div>

            <div className="flex-1 overflow-y-auto p-6">
              <TabsContent value="history" className="mt-0 space-y-6">
                {selectedPatient.history.map((item, i) => (
                  <div key={i} className="flex gap-4 relative">
                    {i !== selectedPatient.history.length - 1 && (
                      <div className="absolute left-[15px] top-8 bottom-[-24px] w-[2px] bg-slate-100"></div>
                    )}
                    <div className="h-8 w-8 rounded-full bg-blue-50 flex items-center justify-center text-blue-600 z-10">
                      <FileText size={16} />
                    </div>
                    <div className="flex-1 pb-6">
                      <div className="flex items-center justify-between mb-1">
                        <h4 className="font-bold text-slate-900">{item.procedure}</h4>
                        <span className="text-xs font-medium text-slate-400">{item.date}</span>
                      </div>
                      <p className="text-sm text-slate-600 leading-relaxed">{item.notes}</p>
                    </div>
                  </div>
                ))}
                {selectedPatient.history.length === 0 && (
                  <div className="text-center py-12 text-slate-400">
                    <p>No medical history recorded for this patient.</p>
                  </div>
                )}
              </TabsContent>

              <TabsContent value="files" className="mt-0">
                <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                  <div className="aspect-square rounded-xl border-2 border-dashed border-slate-200 flex flex-col items-center justify-center text-slate-400 hover:border-blue-300 hover:text-blue-500 cursor-pointer transition-colors">
                    <Plus size={24} />
                    <span className="text-xs font-medium mt-2">Upload New</span>
                  </div>
                  <div className="group relative aspect-square rounded-xl overflow-hidden border">
                    <img src="https://storage.googleapis.com/dala-prod-public-storage/generated-images/6ba1e949-f2be-4072-bd20-0aa1cfdd8015/xray-sample-f809e7d8-1779036930097.webp" className="w-full h-full object-cover" alt="X-ray" />
                    <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                      <Button variant="secondary" size="sm">View</Button>
                    </div>
                  </div>
                </div>
              </TabsContent>

              <TabsContent value="billing" className="mt-0 space-y-4">
                <Card className="bg-slate-50 border-none">
                  <div className="p-4 flex items-center justify-between">
                    <div>
                      <p className="text-xs text-slate-500 font-medium">TOTAL OUTSTANDING</p>
                      <p className="text-2xl font-bold text-slate-900">KES {selectedPatient.balance}</p>
                    </div>
                    <Button size="sm" className="bg-blue-600">Request Payment</Button>
                  </div>
                </Card>
                <div className="space-y-2">
                  <h4 className="text-sm font-semibold text-slate-900">Recent Invoices</h4>
                  <div className="rounded-lg border divide-y overflow-hidden">
                    <div className="p-3 flex items-center justify-between text-sm hover:bg-slate-50">
                      <div>
                        <p className="font-medium">INV-10293</p>
                        <p className="text-xs text-slate-500">Regular Cleaning • Oct 20</p>
                      </div>
                      <Badge variant="outline" className="text-emerald-600 bg-emerald-50 border-emerald-100">Paid</Badge>
                    </div>
                    <div className="p-3 flex items-center justify-between text-sm hover:bg-slate-50">
                      <div>
                        <p className="font-medium">INV-10452</p>
                        <p className="text-xs text-slate-500">Composite Filling • Nov 12</p>
                      </div>
                      <Badge variant="outline" className="text-orange-600 bg-orange-50 border-orange-100">Partial</Badge>
                    </div>
                  </div>
                </div>
              </TabsContent>
            </div>
          </Tabs>
        </div>
      ) : (
        <div className="hidden lg:flex flex-[1.5] items-center justify-center bg-white rounded-2xl border shadow-sm text-slate-400">
          <div className="text-center">
            <Users size={64} className="mx-auto mb-4 opacity-10" />
            <p>Select a patient to view their profile and records.</p>
          </div>
        </div>
      )}
    </div>
  );
};