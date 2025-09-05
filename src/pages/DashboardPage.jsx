import React, { useState, useEffect } from "react";
import { FaGavel, FaCheckCircle, FaHistory, FaMapMarkerAlt } from "react-icons/fa";

// --- Expanded Mock Data for Property Auction ---
const mockPropertyBids = {
  active: [
    { id: 1, title: "Modern Downtown Loft", location: "New York, New York", type: "Modern Penthouse", image: "https://images.pexels.com/photos/276724/pexels-photo-276724.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1", currentBid: 1800000, bidsCount: 8, auctionEndDate: "2025-09-05T23:59:59" },
    { id: 2, title: "Beachfront Villa", location: "Malibu, California", type: "Beachfront Villa", image: "https://images.pexels.com/photos/106399/pexels-photo-106399.jpeg?auto=compress&cs=tinysrgb&w=600", currentBid: 3200000, bidsCount: 12, auctionEndDate: "2025-09-08T23:59:59" },
  ],
  completed: [
    { id: 3, title: "Rustic Farmhouse", location: "Oakhaven, Vermont", type: "Rustic Farmhouse", image: "https://images.pexels.com/photos/1396122/pexels-photo-1396122.jpeg?auto=compress&cs=tinysrgb&w=600", winningBid: 975000, winner: "You", bidsCount: 25, auctionEndDate: "2025-08-15T23:59:59" },
    { id: 4, title: "Suburban Family Home", location: "Springfield, Illinois", type: "Suburban Family Home", image: "https://images.pexels.com/photos/208736/pexels-photo-208736.jpeg?auto=compress&cs=tinysrgb&w=600", winningBid: 620000, winner: "Jane Doe", bidsCount: 18, auctionEndDate: "2025-08-10T23:59:59" },
  ],
  last: [
     { id: 5, title: "Historic Townhouse", location: "London, UK", type: "Historic Townhouse", image: "https://images.pexels.com/photos/259588/pexels-photo-259588.jpeg?auto=compress&cs=tinysrgb&w=600", yourBid: 1100000, status: "Outbid", bidsCount: 15, auctionEndDate: "2025-08-20T23:59:59" },
     { id: 3, title: "Rustic Farmhouse", location: "Oakhaven, Vermont", type: "Rustic Farmhouse", image: "https://images.pexels.com/photos/1396122/pexels-photo-1396122.jpeg?auto=compress&cs=tinysrgb&w=600", yourBid: 975000, status: "Won", bidsCount: 25, auctionEndDate: "2025-08-15T23:59:59" },
  ],
};


// --- Helper function to calculate time left ---
const calculateTimeLeft = (endDate) => {
    const difference = +new Date(endDate) - +new Date();
    if (difference <= 0) return "Auction ended";

    const days = Math.floor(difference / (1000 * 60 * 60 * 24));
    const hours = Math.floor((difference / (1000 * 60 * 60)) % 24);
    
    if (days > 0) return `${days} day${days > 1 ? 's' : ''}`;
    if (hours > 0) return `${hours} hour${hours > 1 ? 's' : ''}`;
    return "Less than an hour";
};


// --- Components ---

const LoadingSpinner = () => (
  <div className="flex justify-center items-center py-20">
    <div className="animate-spin rounded-full h-16 w-16 border-t-2 border-b-2 border-blue-500"></div>
  </div>
);

const TabButton = ({ title, icon, onClick, isActive }) => (
  <button onClick={onClick} className={`flex items-center justify-center w-full px-4 py-3 font-semibold text-lg rounded-t-lg transition-colors duration-300 focus:outline-none ${ isActive ? 'bg-white text-blue-600 border-b-2 border-blue-600' : 'bg-gray-100 text-gray-500 hover:bg-gray-200'}`}>
    {icon}
    <span className="ml-3">{title}</span>
  </button>
);

const PropertyBidItem = ({ bid, type, onViewDetails }) => {
  const formatCurrency = (num) => `$${num.toLocaleString()}`;
  return (
    <div className="bg-white rounded-lg shadow-md overflow-hidden flex transition-transform transform hover:scale-[1.02] duration-300">
      <img src={bid.image} alt={bid.title} className="w-1/3 h-auto object-cover" />
      <div className="p-4 flex flex-col justify-between w-2/3">
        <div>
          <p className="text-sm font-semibold text-blue-500">{bid.type}</p>
          <h3 className="font-bold text-gray-800 text-lg">{bid.title}</h3>
          <p className="text-sm text-gray-500">{bid.location}</p>
        </div>
        <button onClick={() => onViewDetails(bid)} className="bg-blue-500 text-white font-bold py-2 px-4 rounded-full hover:bg-blue-600 transition-colors duration-300 self-end mt-4">
          View Details
        </button>
      </div>
    </div>
  );
};

// --- NEW: Property Details Page Component ---
const PropertyDetailsPage = ({ property, onBack }) => {
  const timeLeft = calculateTimeLeft(property.auctionEndDate);

  return (
    <div className="bg-gray-50 min-h-screen">
        {/* We can assume a header/navbar would be here in a real app */}
        <div className="max-w-4xl mx-auto py-12 px-4">
            <button onClick={onBack} className="mb-6 bg-white text-gray-700 font-semibold py-2 px-4 border border-gray-300 rounded-lg shadow-sm hover:bg-gray-50 transition-colors">
                &larr; Back
            </button>
            <div className="bg-white p-6 rounded-lg shadow-lg">
                <img src={property.image} alt={property.title} className="w-full h-96 object-cover rounded-lg mb-6"/>
                <h1 className="text-4xl font-bold text-gray-900">{property.title}</h1>
                <div className="flex items-center text-gray-500 my-2">
                    <FaMapMarkerAlt className="mr-2" />
                    <span>{property.location}</span>
                </div>

                <div className="mt-6 border-t pt-6">
                    <p className="text-4xl font-light text-blue-600 mb-4">
                        {property.currentBid ? `$${property.currentBid.toLocaleString()}` : `$${property.winningBid.toLocaleString()}`}
                        <span className="text-lg text-gray-500 font-normal ml-2">{property.currentBid ? 'Current Bid' : 'Winning Bid'}</span>
                    </p>
                    <p className="text-lg text-gray-700">
                        <span className="font-semibold">Bids:</span> {property.bidsCount}
                    </p>
                    <p className="text-lg text-red-500 font-semibold">
                        Auction ends in: {timeLeft}
                    </p>
                </div>
            </div>
        </div>
    </div>
  );
};


// --- Main App Component ---
export default function DashboardPage() {
  const [bids, setBids] = useState({ active: [], completed: [], last: [] });
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('active');
  const [selectedProperty, setSelectedProperty] = useState(null); // <-- NEW state for navigation

  useEffect(() => {
    setTimeout(() => {
      setBids(mockPropertyBids);
      setLoading(false);
    }, 1000);
  }, []);
  
  const handleViewDetails = (property) => {
    setSelectedProperty(property);
  };
  
  const handleGoBack = () => {
    setSelectedProperty(null);
  };

 
  if (selectedProperty) {
    return <PropertyDetailsPage property={selectedProperty} onBack={handleGoBack} />;
  }


  const renderDashboardContent = () => {
    if (loading) return <LoadingSpinner />;
    const data = bids[activeTab];
    if (data.length === 0) return <p className="text-center text-gray-500 py-10">No properties found.</p>;
    return (
      <div className="space-y-6">
        {data.map(bid => <PropertyBidItem key={bid.id} bid={bid} type={activeTab} onViewDetails={handleViewDetails} />)}
      </div>
    );
  };

  return (
    <div className="bg-gray-50 min-h-screen">
      <div className="max-w-4xl mx-auto py-12 px-4">
        <header className="mb-8 text-center">
          <h1 className="text-4xl font-bold tracking-tight text-gray-900">Property Auction Dashboard</h1>
          <p className="mt-2 text-lg text-gray-600">Manage your property bids all in one place.</p>
        </header>
        
        <div className="grid grid-cols-3 gap-1 mb-6">
          <TabButton title="Active Bids" icon={<FaGavel />} isActive={activeTab === 'active'} onClick={() => setActiveTab('active')} />
          <TabButton title="Completed Bids" icon={<FaCheckCircle />} isActive={activeTab === 'completed'} onClick={() => setActiveTab('completed')} />
          <TabButton title="Published Bids" icon={<FaHistory />} isActive={activeTab === 'last'} onClick={() => setActiveTab('last')} />
        </div>

        <div className="bg-white rounded-b-lg shadow p-6">
          {renderDashboardContent()}
        </div>
      </div>
    </div>
  );
}
