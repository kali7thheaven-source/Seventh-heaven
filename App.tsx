import React, { useState, useMemo } from 'react';
import Header from './components/Header';
import ClientList from './components/ClientList';
import ClientModal from './components/ClientModal';
import ClientDetailModal from './components/ClientDetailModal';
import ReportsModal from './components/ReportsModal'; // New Import
import { Client, DeliveryItemStatus } from './types';
import { initialClients } from './constants';
import * as XLSX from 'xlsx';

const App: React.FC = () => {
  const [clients, setClients] = useState<Client[]>(initialClients);
  const [searchQuery, setSearchQuery] = useState('');
  const [isClientModalOpen, setIsClientModalOpen] = useState(false);
  const [isDetailModalOpen, setIsDetailModalOpen] = useState(false);
  const [isReportsModalOpen, setIsReportsModalOpen] = useState(false); // New State
  const [editingClient, setEditingClient] = useState<Client | null>(null);
  const [viewingClient, setViewingClient] = useState<Client | null>(null);

  const handleAddClient = () => {
    setEditingClient(null);
    setIsClientModalOpen(true);
  };

  const handleEditClient = (client: Client) => {
    setEditingClient(client);
    setIsDetailModalOpen(false); // Close detail modal if open
    setIsClientModalOpen(true);
  };
  
  const handleDeleteClient = (clientId: string) => {
    setClients(prevClients => prevClients.filter(c => c.id !== clientId));
    setIsDetailModalOpen(false);
    setViewingClient(null);
  };

  const handleSaveClient = (client: Client) => {
    // Add default deliverables for new clients
    if (!client.mainWeddingDeliverables || client.mainWeddingDeliverables.length === 0) {
        client.mainWeddingDeliverables = [
            { name: 'Wedding Album', status: DeliveryItemStatus.Pending },
            { name: 'Traditional Video', status: DeliveryItemStatus.Pending },
            { name: 'Candid Video', status: DeliveryItemStatus.Pending },
            { name: 'Frames', status: DeliveryItemStatus.Pending },
        ];
    }
    
    setClients(prevClients => {
      const index = prevClients.findIndex(c => c.id === client.id);
      if (index > -1) {
        const newClients = [...prevClients];
        newClients[index] = client;
        return newClients;
      }
      return [client, ...prevClients];
    });
    setIsClientModalOpen(false);
    setEditingClient(null);
  };

  const handleViewDetails = (client: Client) => {
    setViewingClient(client);
    setIsDetailModalOpen(true);
  };
  
  const handleUpdateDeliveryStatus = (
    clientId: string,
    shootType: 'main' | 'pre' | 'post',
    itemName: string,
    newStatus: DeliveryItemStatus
  ) => {
    setClients(prevClients => 
      prevClients.map(client => {
        if (client.id === clientId) {
          const updatedClient = { ...client };
          let items;
          if (shootType === 'main') {
            items = updatedClient.mainWeddingDeliverables;
          } else if (shootType === 'pre' && updatedClient.preWeddingShoot) {
            items = updatedClient.preWeddingShoot.deliveryItems;
          } else if (shootType === 'post' && updatedClient.postWeddingShoot) {
            items = updatedClient.postWeddingShoot.deliveryItems;
          }

          if (items) {
            const itemIndex = items.findIndex(item => item.name === itemName);
            if (itemIndex > -1) {
              items[itemIndex] = { ...items[itemIndex], status: newStatus };
            }
          }
          // Also update the viewing client state to re-render the modal immediately
          if (viewingClient?.id === clientId) {
            setViewingClient(updatedClient);
          }
          return updatedClient;
        }
        return client;
      })
    );
  };

  const filteredClients = useMemo(() => {
    if (!searchQuery) {
      return clients;
    }
    return clients.filter(client =>
      client.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      client.email.toLowerCase().includes(searchQuery.toLowerCase()) ||
      client.phone.includes(searchQuery)
    );
  }, [clients, searchQuery]);
  
  // --- Reporting Functions ---

  const exportToExcel = (data: any[], fileName: string) => {
    const ws = XLSX.utils.json_to_sheet(data);
    const wb = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(wb, ws, "Report");
    XLSX.writeFile(wb, `${fileName}.xlsx`);
  };

  const handleGenerateBookingReport = (type: 'monthly' | 'yearly', year: number, month?: number) => {
    let filtered: Client[];
    let fileName: string;

    if (type === 'monthly' && month) {
        filtered = clients.filter(c => {
            const bookingDate = new Date(c.bookingDate);
            return bookingDate.getFullYear() === year && bookingDate.getMonth() + 1 === month;
        });
        fileName = `Monthly_Booking_Report_${year}_${String(month).padStart(2, '0')}`;
    } else {
        filtered = clients.filter(c => new Date(c.bookingDate).getFullYear() === year);
        fileName = `Yearly_Booking_Report_${year}`;
    }

    if (filtered.length === 0) {
      alert('No booking data found for the selected period.');
      return;
    }

    const reportData = filtered.map(c => ({
      "Client Name": c.name,
      "Booking Date": new Date(c.bookingDate).toLocaleDateString(),
      "Wedding Date": new Date(c.weddingDate).toLocaleDateString(),
      "Booking Location": c.bookingLocation || "N/A",
      "Booking Status": c.bookingStatus,
      "Email": c.email,
      "Phone": c.phone,
    }));
    exportToExcel(reportData, fileName);
  };
  
  const handleGeneratePaymentReport = (type: 'monthly' | 'yearly', year: number, month?: number) => {
    let periodClients: Client[];
    let fileName: string;

    if (type === 'monthly' && month) {
        periodClients = clients.filter(c => {
            const weddingDate = new Date(c.weddingDate);
            return weddingDate.getFullYear() === year && weddingDate.getMonth() + 1 === month;
        });
        fileName = `Monthly_Payment_Report_${year}_${String(month).padStart(2, '0')}`;
    } else {
        periodClients = clients.filter(c => new Date(c.weddingDate).getFullYear() === year);
        fileName = `Yearly_Payment_Report_${year}`;
    }
     
    if (periodClients.length === 0) {
      alert('No payment data found for the selected period.');
      return;
    }

    let totalAmount = 0;
    let totalPaid = 0;
    const reportData = periodClients.map(c => {
        const balance = c.totalAmount - c.amountPaid;
        totalAmount += c.totalAmount;
        totalPaid += c.amountPaid;
        return {
            "Client Name": c.name,
            "Wedding Date": new Date(c.weddingDate).toLocaleDateString(),
            "Total Amount": c.totalAmount,
            "Amount Paid": c.amountPaid,
            "Balance": balance,
            "Payment Status": c.paymentStatus
        };
    });

    const ws = XLSX.utils.json_to_sheet(reportData);
    
    const totalBalance = totalAmount - totalPaid;
    XLSX.utils.sheet_add_aoa(ws, [
      [],
      ["", "TOTALS", totalAmount, totalPaid, totalBalance]
    ], { origin: -1 });

    const wb = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(wb, ws, "Payment Report");
    XLSX.writeFile(wb, `${fileName}.xlsx`);
  };

  return (
    <div className="bg-gray-100 min-h-screen">
      <Header 
        onAddClient={handleAddClient} 
        onSearch={setSearchQuery}
        onOpenReportsModal={() => setIsReportsModalOpen(true)}
      />
      <main>
        <ClientList clients={filteredClients} onViewDetails={handleViewDetails} />
      </main>

      <ClientModal
        isOpen={isClientModalOpen}
        onClose={() => setIsClientModalOpen(false)}
        onSave={handleSaveClient}
        client={editingClient}
      />
      
      <ClientDetailModal
        isOpen={isDetailModalOpen}
        onClose={() => setIsDetailModalOpen(false)}
        onEdit={handleEditClient}
        onDelete={handleDeleteClient}
        client={viewingClient}
        onUpdateDeliveryStatus={handleUpdateDeliveryStatus}
      />

      <ReportsModal
        isOpen={isReportsModalOpen}
        onClose={() => setIsReportsModalOpen(false)}
        onGenerateBookingReport={handleGenerateBookingReport}
        onGeneratePaymentReport={handleGeneratePaymentReport}
      />
    </div>
  );
};

export default App;