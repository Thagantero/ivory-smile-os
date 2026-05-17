import React, { useState, useEffect } from 'react';
import { Patient, Appointment, Invoice, InventoryItem, ChatMessage } from './types';
import { mockPatients, mockAppointments, mockInvoices, mockInventory, mockMessages } from './mock-data';

export const useDentalStore = () => {
  const [patients, setPatients] = useState<Patient[]>(() => {
    const saved = localStorage.getItem('dentalos_patients');
    return saved ? JSON.parse(saved) : mockPatients;
  });

  const [appointments, setAppointments] = useState<Appointment[]>(() => {
    const saved = localStorage.getItem('dentalos_appointments');
    return saved ? JSON.parse(saved) : mockAppointments;
  });

  const [invoices, setInvoices] = useState<Invoice[]>(() => {
    const saved = localStorage.getItem('dentalos_invoices');
    return saved ? JSON.parse(saved) : mockInvoices;
  });

  const [inventory, setInventory] = useState<InventoryItem[]>(() => {
    const saved = localStorage.getItem('dentalos_inventory');
    return saved ? JSON.parse(saved) : mockInventory;
  });

  const [messages, setMessages] = useState<ChatMessage[]>(() => {
    const saved = localStorage.getItem('dentalos_messages');
    return saved ? JSON.parse(saved) : mockMessages;
  });

  useEffect(() => {
    localStorage.setItem('dentalos_patients', JSON.stringify(patients));
    localStorage.setItem('dentalos_appointments', JSON.stringify(appointments));
    localStorage.setItem('dentalos_invoices', JSON.stringify(invoices));
    localStorage.setItem('dentalos_inventory', JSON.stringify(inventory));
    localStorage.setItem('dentalos_messages', JSON.stringify(messages));
  }, [patients, appointments, invoices, inventory, messages]);

  const addAppointment = (appt: Appointment) => setAppointments([...appointments, appt]);
  const updateAppointmentStatus = (id: string, status: Appointment['status']) => {
    setAppointments(appointments.map(a => a.id === id ? { ...a, status } : a));
  };

  const addPatient = (patient: Patient) => setPatients([...patients, patient]);
  const addInvoice = (invoice: Invoice) => setInvoices([...invoices, invoice]);
  const sendMessage = (msg: ChatMessage) => setMessages([...messages, msg]);

  return {
    patients, appointments, invoices, inventory, messages,
    addAppointment, updateAppointmentStatus, addPatient, addInvoice, sendMessage
  };
};