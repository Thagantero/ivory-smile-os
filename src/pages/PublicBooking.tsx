import React from 'react';
import { 
  Stethoscope, 
  Calendar, 
  MapPin, 
  Clock, 
  Phone, 
  Star,
  CheckCircle2,
  ArrowRight
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';

export const PublicBooking = () => {
  return (
    <div className="min-h-screen bg-white">
      {/* Navigation */}
      <nav className="border-b sticky top-0 bg-white/80 backdrop-blur-md z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="h-8 w-8 bg-blue-600 rounded-lg flex items-center justify-center text-white">
              <Stethoscope size={20} />
            </div>
            <span className="font-bold text-xl text-slate-900">DentalOS Clinic</span>
          </div>
          <Button variant="outline" className="hidden sm:flex border-blue-600 text-blue-600 hover:bg-blue-50">Log in</Button>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="py-16 md:py-24 px-4 bg-slate-50">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-100 text-blue-700 text-sm font-semibold">
              <Star size={14} fill="currentColor" />
              <span>Top Rated in the City</span>
            </div>
            <h1 className="text-4xl md:text-6xl font-extrabold text-slate-900 leading-tight">
              Modern Dental Care <br />
              <span className="text-blue-600">For Your Entire Family</span>
            </h1>
            <p className="text-lg text-slate-600 max-w-lg">
              Experience gentle, professional dental services using the latest technology. From routine checkups to cosmetic transformations.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 pt-4">
              <Button size="lg" className="bg-blue-600 hover:bg-blue-700 text-white px-8 h-14 text-lg">
                Book Your Visit
              </Button>
              <Button size="lg" variant="outline" className="h-14 px-8 text-lg">
                View Services
              </Button>
            </div>
            <div className="flex items-center gap-6 pt-6">
              <div className="flex -space-x-2">
                {[1, 2, 3, 4].map(i => (
                  <div key={i} className="h-10 w-10 rounded-full border-2 border-white bg-slate-200 overflow-hidden">
                    <img src={`https://i.pravatar.cc/150?u=${i}`} alt="user" />
                  </div>
                ))}
              </div>
              <p className="text-sm font-medium text-slate-500">
                <span className="font-bold text-slate-900">500+</span> Happy Patients
              </p>
            </div>
          </div>
          <div className="relative">
            <div className="aspect-[4/3] rounded-3xl overflow-hidden shadow-2xl">
              <img 
                src="https://storage.googleapis.com/dala-prod-public-storage/generated-images/6ba1e949-f2be-4072-bd20-0aa1cfdd8015/clinic-hero-102493ea-1779036930857.webp" 
                className="w-full h-full object-cover" 
                alt="Modern Dental Clinic" 
              />
            </div>
            <div className="absolute -bottom-6 -left-6 bg-white p-6 rounded-2xl shadow-xl border max-w-[240px] hidden md:block">
              <div className="flex items-center gap-3 mb-2">
                <CheckCircle2 className="text-emerald-500" />
                <p className="font-bold text-slate-900">Certified Specialists</p>
              </div>
              <p className="text-xs text-slate-500">Our team consists of board-certified dentists with 15+ years experience.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Booking Form Section */}
      <section id="booking" className="py-20 px-4">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-slate-900 mb-4">Book Your Appointment</h2>
            <p className="text-slate-600">Quick, easy, and secure. Choose your preferred time below.</p>
          </div>

          <Card className="border shadow-xl overflow-hidden">
            <div className="grid grid-cols-1 md:grid-cols-5 h-full">
              <div className="md:col-span-2 bg-blue-600 p-8 text-white space-y-8">
                <div>
                  <h3 className="text-xl font-bold mb-4">Clinic Info</h3>
                  <div className="space-y-4">
                    <div className="flex items-start gap-3">
                      <MapPin size={18} className="shrink-0 mt-1 opacity-80" />
                      <p className="text-sm">123 Health Ave, Suite 400<br />Medical District, City Center</p>
                    </div>
                    <div className="flex items-start gap-3">
                      <Clock size={18} className="shrink-0 mt-1 opacity-80" />
                      <p className="text-sm">Mon - Fri: 8:00 AM - 6:00 PM<br />Sat: 9:00 AM - 2:00 PM</p>
                    </div>
                    <div className="flex items-start gap-3">
                      <Phone size={18} className="shrink-0 mt-1 opacity-80" />
                      <p className="text-sm">+1 (555) 123-4567</p>
                    </div>
                  </div>
                </div>
                
                <div className="pt-8 border-t border-blue-500">
                  <p className="text-sm font-medium opacity-80 mb-2">Patient Support</p>
                  <p className="font-bold">Chat with us on WhatsApp</p>
                  <Button variant="secondary" className="mt-4 w-full bg-white text-blue-600 hover:bg-slate-100">
                    Message Now
                  </Button>
                </div>
              </div>

              <div className="md:col-span-3 p-8">
                <form className="space-y-6">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="first-name">First Name</Label>
                      <Input id="first-name" placeholder="John" />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="last-name">Last Name</Label>
                      <Input id="last-name" placeholder="Doe" />
                    </div>
                  </div>
                  
                  <div className="space-y-2">
                    <Label htmlFor="service">Service Needed</Label>
                    <Select>
                      <SelectTrigger>
                        <SelectValue placeholder="Select a service" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="checkup">Initial Checkup</SelectItem>
                        <SelectItem value="cleaning">Teeth Cleaning</SelectItem>
                        <SelectItem value="emergency">Emergency Dental</SelectItem>
                        <SelectItem value="whitening">Teeth Whitening</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="date">Preferred Date</Label>
                      <Input id="date" type="date" />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="time">Preferred Time</Label>
                      <Select>
                        <SelectTrigger>
                          <SelectValue placeholder="Choose time" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="morning">Morning (8-12)</SelectItem>
                          <SelectItem value="afternoon">Afternoon (12-4)</SelectItem>
                          <SelectItem value="evening">Evening (4-6)</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="email">Email Address</Label>
                    <Input id="email" type="email" placeholder="john@example.com" />
                  </div>

                  <Button className="w-full bg-blue-600 h-12 text-lg">
                    Confirm Appointment Request
                  </Button>
                  <p className="text-[10px] text-center text-slate-400">
                    By clicking confirm, you agree to our Terms of Service and Privacy Policy.
                  </p>
                </form>
              </div>
            </div>
          </Card>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-slate-900 text-white py-12 px-4">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="flex items-center gap-2">
            <div className="h-8 w-8 bg-blue-600 rounded-lg flex items-center justify-center text-white">
              <Stethoscope size={20} />
            </div>
            <span className="font-bold text-xl">DentalOS</span>
          </div>
          <div className="flex gap-8 text-sm text-slate-400">
            <a href="#" className="hover:text-white transition-colors">Privacy</a>
            <a href="#" className="hover:text-white transition-colors">Terms</a>
            <a href="#" className="hover:text-white transition-colors">Careers</a>
            <a href="#" className="hover:text-white transition-colors">Contact</a>
          </div>
          <p className="text-sm text-slate-500">© 2024 DentalOS Clinic. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
};