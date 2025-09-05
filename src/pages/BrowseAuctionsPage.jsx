import React, { useState, useMemo } from "react";

// --- ICONS ---
const SearchIcon = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <circle cx="11" cy="11" r="8" />
    <path d="m21 21-4.3-4.3" />
  </svg>
);
const MapPinIcon = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" />
    <circle cx="12" cy="10" r="3" />
  </svg>
);
const XIcon = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M18 6 6 18" />
    <path d="m6 6 12 12" />
  </svg>
);

// --- MAIN COMPONENT ---
export default function BrowseAuctionsPage() {
  // --- STATE MANAGEMENT ---
  const [searchTerm, setSearchTerm] = useState("");
  const [propertyType, setPropertyType] = useState("All");
  const [priceRange, setPriceRange] = useState({ min: "", max: "" });
  const [dateRange, setDateRange] = useState({ start: "", end: "" });
  const [sortBy, setSortBy] = useState("auctionDate-asc");
  const [selectedProperty, setSelectedProperty] = useState(null); // For modal

  // --- DATA ---
  const properties = [
    {
      id: 1,
      name: "Oceanfront Villa",
      location: "Malibu, California",
      price: 5250000,
      image:
        "https://www.bonaireoceanfrontvillas.com/sites/default/files/villa_slideshow_images/1_cr13.jpg",
      bids: 12,
      endsIn: "2 days",
      propertyType: "Residential",
      auctionDate: "2025-09-15",
      emdAmount: 250000,
      emdDeadline: "2025-09-13",
      paymentTerms:
        "25% of Auction less EMD Deposit. 100% of BID Amount or Extension Request Received within 15 Days for Max up to 90 Day Max (Get Approval).",
    },
    {
      id: 2,
      name: "Modern Downtown Loft",
      location: "New York, New York",
      price: 1800000,
      image:
        "https://a0.muscache.com/im/pictures/5615088/b34ddaa6_original.jpg?im_w=720",
      bids: 8,
      endsIn: "5 days",
      propertyType: "Residential",
      auctionDate: "2025-09-20",
      emdAmount: 100000,
      emdDeadline: "2025-09-18",
      paymentTerms: "There after Demand for 75% date.",
    },
    {
      id: 3,
      name: "Cozy Mountain Cabin",
      location: "Aspen, Colorado",
      price: 950000,
      image:
        "https://i.pinimg.com/originals/d5/38/c9/d538c9f69f7e0289f64709196fb582f7.jpg",
      bids: 21,
      endsIn: "1 day",
      propertyType: "Residential",
      auctionDate: "2025-09-12",
      emdAmount: 50000,
      emdDeadline: "2025-09-10",
      paymentTerms: "Standard payment terms apply.",
    },
    {
      id: 4,
      name: "Lakeside Retreat",
      location: "Lake Tahoe, Nevada",
      price: 2100000,
      image:
        "https://www.idesignarch.com/wp-content/uploads/Lakeside-Retreat-with-Coastal-Architecture-Lake-Geneva_1.jpg",
      bids: 5,
      endsIn: "10 days",
      propertyType: "Land",
      auctionDate: "2025-10-01",
      emdAmount: 150000,
      emdDeadline: "2025-09-29",
      paymentTerms: "Flexible payment options available upon request.",
    },
    {
      id: 5,
      name: "Urban Penthouse",
      location: "Chicago, Illinois",
      price: 3500000,
      image:
        "https://i.pinimg.com/736x/a1/e2/e3/a1e2e39f79a54c24f18a4a580d2825f9.jpg",
      bids: 15,
      endsIn: "3 days",
      propertyType: "Commercial",
      auctionDate: "2025-09-18",
      emdAmount: 200000,
      emdDeadline: "2025-09-16",
      paymentTerms: "Commercial financing terms apply.",
    },
    {
      id: 6,
      name: "Ranch Estate",
      location: "Austin, Texas",
      price: 4750000,
      image:
        "https://s3-us-west-2.amazonaws.com/montana-surveytoolimages/general/full-size/635968352629486305.jpg",
      bids: 9,
      endsIn: "12 days",
      propertyType: "Land",
      auctionDate: "2025-10-05",
      emdAmount: 300000,
      emdDeadline: "2025-10-03",
      paymentTerms: "Contact us for special financing on land purchases.",
    },
  ];

  // --- FILTERING & SORTING LOGIC ---
  const filteredAndSortedProperties = useMemo(() => {
    let filtered = properties.filter((prop) => {
      const searchTermLower = searchTerm.toLowerCase();
      const matchesSearch =
        prop.name.toLowerCase().includes(searchTermLower) ||
        prop.location.toLowerCase().includes(searchTermLower);
      const matchesPropType =
        propertyType === "All" || prop.propertyType === propertyType;
      const minPrice = parseFloat(priceRange.min);
      const maxPrice = parseFloat(priceRange.max);
      const matchesPrice =
        (!minPrice || prop.price >= minPrice) &&
        (!maxPrice || prop.price <= maxPrice);
      const startDate = dateRange.start ? new Date(dateRange.start) : null;
      const endDate = dateRange.end ? new Date(dateRange.end) : null;
      const auctionDate = new Date(prop.auctionDate);
      const matchesDate =
        (!startDate || auctionDate >= startDate) &&
        (!endDate || auctionDate <= endDate);
      return matchesSearch && matchesPropType && matchesPrice && matchesDate;
    });

    const [sortKey, sortOrder] = sortBy.split("-");
    filtered.sort((a, b) => {
      let valA = sortKey === "auctionDate" ? new Date(a.auctionDate) : a.price;
      let valB = sortKey === "auctionDate" ? new Date(b.auctionDate) : b.price;
      if (valA < valB) return sortOrder === "asc" ? -1 : 1;
      if (valA > valB) return sortOrder === "asc" ? 1 : -1;
      return 0;
    });

    return filtered;
  }, [properties, searchTerm, propertyType, priceRange, dateRange, sortBy]);

  // --- RENDER ---
  return (
    <div className="bg-gray-100 min-h-screen">
      <div className="container mx-auto px-6 py-12">
        <h1 className="text-4xl font-bold text-center text-gray-800 mb-4">
          Current Auctions
        </h1>
        <p className="text-center text-gray-600 mb-12">
          Discover exclusive properties from around the globe.
        </p>

        {/* --- Filters Section --- */}
        <div className="bg-white p-6 rounded-lg shadow-md mb-8 space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <input
              type="text"
              placeholder="Search by name, location..."
              className="w-full p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
            <select
              className="w-full p-3 border rounded-lg bg-white focus:outline-none focus:ring-2 focus:ring-blue-500"
              value={propertyType}
              onChange={(e) => setPropertyType(e.target.value)}
            >
              <option value="All">All Property Types</option>
              <option value="Residential">Residential</option>
              <option value="Commercial">Commercial</option>
              <option value="Land">Land</option>
            </select>
            <select
              className="w-full p-3 border rounded-lg bg-white focus:outline-none focus:ring-2 focus:ring-blue-500"
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
            >
              <option value="auctionDate-asc">Sort by Date (Asc)</option>
              <option value="auctionDate-desc">Sort by Date (Desc)</option>
              <option value="price-asc">Sort by Price (Low-High)</option>
              <option value="price-desc">Sort by Price (High-Low)</option>
            </select>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            <input
              type="number"
              placeholder="Min Price"
              className="w-full p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              value={priceRange.min}
              onChange={(e) =>
                setPriceRange({ ...priceRange, min: e.target.value })
              }
            />
            <input
              type="number"
              placeholder="Max Price"
              className="w-full p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              value={priceRange.max}
              onChange={(e) =>
                setPriceRange({ ...priceRange, max: e.target.value })
              }
            />
            <input
              type="date"
              placeholder="Start Date"
              className="w-full p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              value={dateRange.start}
              onChange={(e) =>
                setDateRange({ ...dateRange, start: e.target.value })
              }
            />
            <input
              type="date"
              placeholder="End Date"
              className="w-full p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              value={dateRange.end}
              onChange={(e) =>
                setDateRange({ ...dateRange, end: e.target.value })
              }
            />
          </div>
        </div>

        {/* --- Property Listings --- */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredAndSortedProperties.map((prop) => (
            <div
              key={prop.id}
              className="bg-white rounded-lg shadow-lg overflow-hidden transform hover:-translate-y-2 transition-transform duration-300 flex flex-col"
            >
              <img
                src={prop.image}
                alt={prop.name}
                className="w-full h-56 object-cover"
                onError={(e) => {
                  e.target.onerror = null;
                  e.target.src =
                    "https://placehold.co/600x400/cccccc/ffffff?text=Image+Error";
                }}
              />
              <div className="p-6 flex flex-col flex-grow">
                <span className="text-sm font-semibold text-blue-600 bg-blue-100 px-2 py-1 rounded-full self-start mb-2">
                  {prop.propertyType}
                </span>
                <h3 className="text-xl font-bold mb-2 text-gray-800">
                  {prop.name}
                </h3>
                <p className="text-gray-600 mb-4 flex items-center">
                  <MapPinIcon className="w-4 h-4 mr-2 text-gray-500 flex-shrink-0" />{" "}
                  {prop.location}
                </p>
                <div className="border-t border-gray-200 pt-4 mt-auto space-y-3">
                  <div className="flex justify-between items-center">
                    <span className="text-gray-500 text-sm">Price</span>
                    <span className="text-lg font-bold text-gray-800">
                      ${prop.price.toLocaleString()}
                    </span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-gray-500 text-sm">EMD Amount</span>
                    <span className="font-semibold text-gray-700">
                      ${prop.emdAmount.toLocaleString()}
                    </span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-gray-500 text-sm">Auction Date</span>
                    <span className="font-semibold text-gray-700">
                      {new Date(prop.auctionDate).toLocaleDateString()}
                    </span>
                  </div>
                </div>
                <button
                  onClick={() => setSelectedProperty(prop)}
                  className="w-full bg-gray-800 text-white py-3 rounded-lg hover:bg-gray-900 transition-colors duration-300 mt-6 font-bold"
                >
                  View Details
                </button>
              </div>
            </div>
          ))}
        </div>
        {filteredAndSortedProperties.length === 0 && (
          <div className="text-center py-12">
            <h2 className="text-2xl font-semibold text-gray-700">
              No Properties Found
            </h2>
            <p className="text-gray-500 mt-2">
              Try adjusting your search filters.
            </p>
          </div>
        )}
      </div>

      {/* --- Details Modal --- */}
      {selectedProperty && (
        <div className="fixed inset-0 bg-black bg-opacity-75 z-50 flex">
          <div className="w-full h-full bg-white rounded-none shadow-none overflow-y-auto flex flex-col">
            <div className="sticky top-0 bg-white p-4 border-b flex justify-between items-center z-10">
              <h2 className="text-2xl font-bold text-gray-800">
                Auction Details
              </h2>
              <button
                onClick={() => setSelectedProperty(null)}
                className="text-gray-500 hover:text-gray-800"
              >
                <XIcon />
              </button>
            </div>
            <div className="p-6 md:p-8 flex-1">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {/* Image Column */}
                <div>
                  <img
                    src={selectedProperty.image}
                    alt={selectedProperty.name}
                    className="w-full h-80 object-cover rounded-lg shadow-md"
                    onError={(e) => {
                      e.target.onerror = null;
                      e.target.src =
                        "https://placehold.co/600x400/cccccc/ffffff?text=Image+Error";
                    }}
                  />
                  <h3 className="text-3xl font-bold mt-4 text-gray-900">
                    {selectedProperty.name}
                  </h3>
                  <p className="text-gray-600 mt-2 flex items-center text-lg">
                    <MapPinIcon className="w-5 h-5 mr-2 text-gray-500 flex-shrink-0" />{" "}
                    {selectedProperty.location}
                  </p>
                </div>
                {/* Details Column */}
                <div className="space-y-6">
                  <h4 className="text-xl font-semibold text-gray-800 border-b pb-2">
                    Auction Specifics
                  </h4>
                  <div className="space-y-4">
                    <div className="flex justify-between items-baseline">
                      <p className="font-medium text-gray-600">
                        Auction Price:
                      </p>
                      <p className="text-2xl font-bold text-blue-600">
                        ${selectedProperty.price.toLocaleString()}
                      </p>
                    </div>
                    <div className="flex justify-between items-baseline">
                      <p className="font-medium text-gray-600">Auction Date:</p>
                      <p className="font-semibold text-gray-800 text-lg">
                        {new Date(
                          selectedProperty.auctionDate
                        ).toLocaleDateString("en-US", {
                          year: "numeric",
                          month: "long",
                          day: "numeric",
                        })}
                      </p>
                    </div>
                    <div className="flex justify-between items-baseline">
                      <p className="font-medium text-gray-600">EMD Amount:</p>
                      <p className="font-semibold text-gray-800 text-lg">
                        ${selectedProperty.emdAmount.toLocaleString()}
                      </p>
                    </div>
                    <div className="flex justify-between items-baseline">
                      <p className="font-medium text-gray-600">
                        EMD Deposit Deadline:
                      </p>
                      <p className="font-semibold text-red-600 text-lg">
                        {new Date(
                          selectedProperty.emdDeadline
                        ).toLocaleDateString("en-US", {
                          year: "numeric",
                          month: "long",
                          day: "numeric",
                        })}
                      </p>
                    </div>
                  </div>
                  <h4 className="text-xl font-semibold text-gray-800 border-b pb-2 pt-4">
                    Payment Information
                  </h4>
                  <div>
                    <p className="font-medium text-gray-600 mb-2">
                      Payment Terms:
                    </p>
                    <p className="text-gray-700 bg-gray-100 p-4 rounded-lg">
                      {selectedProperty.paymentTerms}
                    </p>
                  </div>
                  <button className="w-full bg-blue-600 text-white py-3 mt-6 rounded-lg hover:bg-blue-700 transition-colors duration-300 font-bold text-lg">
                    Place Bid
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
