// Admin users for assignment
export interface AdminUser {
  id: string;
  name: string;
  email: string;
  department: string;
}

export const adminUsers: AdminUser[] = [
  { id: 'admin1', name: 'Alice Johnson', email: 'alice.johnson@company.com', department: 'Travel Management' },
  { id: 'admin2', name: 'Robert Smith', email: 'robert.smith@company.com', department: 'Operations' },
  { id: 'admin3', name: 'Sarah Williams', email: 'sarah.williams@company.com', department: 'Finance' },
  { id: 'admin4', name: 'Michael Brown', email: 'michael.brown@company.com', department: 'Travel Services' },
  { id: 'admin5', name: 'Emily Davis', email: 'emily.davis@company.com', department: 'Admin' },
  { id: 'admin6', name: 'David Wilson', email: 'david.wilson@company.com', department: 'Facilities' }
];

export interface TravelRequest {
  id: string;
  employeeId: string;
  employeeName: string;
  employeeEmail: string;
  managerId: string;
  managerName: string;
  status: 'pending' | 'manager-approved' | 'manager-rejected' | 'admin-processing' | 'booked' | 'completed';
  travelType: 'domestic' | 'international';
  travelOptions: string[];
  clientBillable: boolean;
  travellerName: string;
  approverName: string;
  clientName: string;
  clientAddress: string;
  travelStartDate: Date;
  travelEndDate: Date;
  timeZone: string;
  tripType: 'one-way' | 'round-trip' | 'multi-city';
  departureCity: string;
  departureDate: Date | null;
  returnDate: Date | null;
  arrivalCity: string;
  hotelCity: string;
  checkInDate: Date | null;
  checkOutDate: Date | null;
  pickupCity: string;
  pickupLandmark: string;
  dropCity: string;
  dropLandmark: string;
  pickupDateTime: Date | null;
  cabUsageType: string;
  raiseOnBehalfOf: string;
  mealAllowance: boolean;
  frequentFlyerNumber: string;
  seatPreference: string;
  selfAccommodation: boolean;
  notesToAdmin: string;
  submittedAt: Date;
  lastUpdated: Date;
  managerComments?: string;
  adminComments?: string;
  bookingDetails?: {
    flight?: {
      bookingRef: string;
      airline: string;
      flightNumber: string;
      departureAirport: string;
      arrivalAirport: string;
      departureTime: string;
      arrivalTime: string;
      seatNumber: string;
      ticketClass: string;
      ticketPrice: number;
      currency: string;
      returnFlightNumber?: string;
      returnDepartureTime?: string;
      returnArrivalTime?: string;
      returnSeatNumber?: string;
      documents: {
        tickets: File[];
        invoices: File[];
      };
    };
    hotel?: {
      bookingRef: string;
      hotelName: string;
      hotelAddress: string;
      roomType: string;
      checkInDate: string;
      checkOutDate: string;
      numberOfNights: number;
      roomRate: number;
      totalAmount: number;
      currency: string;
      amenities: string[];
      documents: {
        vouchers: File[];
        invoices: File[];
      };
    };
    vehicle?: {
      bookingRef: string;
      vehicleType: string;
      provider: string;
      pickupLocation: string;
      dropLocation: string;
      pickupTime: string;
      dropTime: string;
      driverName?: string;
      driverContact?: string;
      vehicleNumber?: string;
      ratePerKm?: number;
      totalAmount: number;
      currency: string;
      documents: {
        vouchers: File[];
        invoices: File[];
      };
    };

  };
}

// Mock travel requests data
export const mockTravelRequests: TravelRequest[] = [
  {
    id: 'TR001',
    employeeId: '1',
    employeeName: 'John Doe',
    employeeEmail: 'john.doe@company.com',
    managerId: '2',
    managerName: 'Sarah Wilson',
    status: 'pending',
    travelType: 'domestic',
    travelOptions: ['flight', 'hotel'],
    clientBillable: true,
    travellerName: 'John Doe',
    approverName: 'Sarah Wilson',
    clientName: 'ABC Corp',
    clientAddress: '123 Business St, New York, NY 10001',
    travelStartDate: new Date('2024-02-15'),
    travelEndDate: new Date('2024-02-18'),
    timeZone: 'EST (UTC-5)',
    tripType: 'round-trip',
    departureCity: 'New York',
    departureDate: new Date('2024-02-15T08:00:00'),
    returnDate: new Date('2024-02-18T18:00:00'),
    arrivalCity: 'San Francisco',
    hotelCity: 'San Francisco',
    checkInDate: new Date('2024-02-15'),
    checkOutDate: new Date('2024-02-18'),
    pickupCity: '',
    pickupLandmark: '',
    dropCity: '',
    dropLandmark: '',
    pickupDateTime: null,
    cabUsageType: '',
    raiseOnBehalfOf: 'self',
    mealAllowance: true,
    frequentFlyerNumber: 'AA123456789',
    seatPreference: 'aisle',
    selfAccommodation: false,
    notesToAdmin: 'Prefer morning flights',
    submittedAt: new Date('2024-01-20T10:30:00'),
    lastUpdated: new Date('2024-01-20T10:30:00')
  },
  {
    id: 'TR002',
    employeeId: '1',
    employeeName: 'John Doe',
    employeeEmail: 'john.doe@company.com',
    managerId: '2',
    managerName: 'Sarah Wilson',
    status: 'booked',
    travelType: 'international',
    travelOptions: ['flight', 'hotel', 'company-vehicle'],
    clientBillable: false,
    travellerName: 'John Doe',
    approverName: 'Sarah Wilson',
    clientName: 'XYZ International',
    clientAddress: '456 Global Ave, London, UK',
    travelStartDate: new Date('2024-03-10'),
    travelEndDate: new Date('2024-03-15'),
    timeZone: 'GMT (UTC+0)',
    tripType: 'round-trip',
    departureCity: 'New York',
    departureDate: new Date('2024-03-10T09:00:00'),
    returnDate: new Date('2024-03-15T16:00:00'),
    arrivalCity: 'London',
    hotelCity: 'London',
    checkInDate: new Date('2024-03-10'),
    checkOutDate: new Date('2024-03-15'),
    pickupCity: 'London',
    pickupLandmark: 'Heathrow Airport',
    dropCity: 'London',
    dropLandmark: 'Client Office',
    pickupDateTime: new Date('2024-03-10T11:00:00'),
    cabUsageType: 'airport-transfer',
    raiseOnBehalfOf: 'self',
    mealAllowance: true,
    frequentFlyerNumber: 'BA987654321',
    seatPreference: 'window',
    selfAccommodation: false,
    notesToAdmin: 'Need visa assistance',
    submittedAt: new Date('2024-01-15T14:20:00'),
    lastUpdated: new Date('2024-01-18T09:15:00'),
    managerComments: 'Approved for client visit. Important business meeting.',
    bookingDetails: {
      flight: {
        bookingRef: 'BA987654321',
        airline: 'British Airways',
        flightNumber: 'BA178',
        departureAirport: 'JFK New York',
        arrivalAirport: 'LHR London',
        departureTime: '2024-03-10T21:00:00',
        arrivalTime: '2024-03-11T08:15:00',
        seatNumber: '14A',
        ticketClass: 'business',
        ticketPrice: 2850.00,
        currency: 'USD',
        returnFlightNumber: 'BA179',
        returnDepartureTime: '2024-03-15T11:30:00',
        returnArrivalTime: '2024-03-15T14:45:00',
        returnSeatNumber: '12C',
        documents: {
          tickets: [
            new File(['ticket content'], 'BA178_ticket.pdf', { type: 'application/pdf' }),
            new File(['return ticket content'], 'BA179_return_ticket.pdf', { type: 'application/pdf' })
          ],
          invoices: [
            new File(['invoice content'], 'flight_invoice_BA987654321.pdf', { type: 'application/pdf' })
          ]
        }
      },
      hotel: {
        bookingRef: 'HTL456789012',
        hotelName: 'The London Hilton',
        hotelAddress: '22 Park Lane, Mayfair, London W1K 1BE, UK',
        roomType: 'deluxe',
        checkInDate: '2024-03-10',
        checkOutDate: '2024-03-15',
        numberOfNights: 5,
        roomRate: 180.00,
        totalAmount: 900.00,
        currency: 'GBP',
        amenities: ['WiFi', 'Breakfast', 'Gym'],
        documents: {
          vouchers: [
            new File(['voucher content'], 'hotel_voucher_HTL456789012.pdf', { type: 'application/pdf' })
          ],
          invoices: [
            new File(['hotel invoice content'], 'hotel_invoice_HTL456789012.pdf', { type: 'application/pdf' })
          ]
        }
      },
      vehicle: {
        bookingRef: 'CAR789012345',
        vehicleType: 'luxury',
        provider: 'Addison Lee',
        pickupLocation: 'LHR Airport Terminal 5',
        dropLocation: 'The London Hilton, Park Lane',
        pickupTime: '2024-03-11T08:30:00',
        dropTime: '2024-03-11T09:15:00',
        driverName: 'James Thompson',
        driverContact: '+44 7700 900123',
        vehicleNumber: 'LN15 ABC',
        ratePerKm: 0,
        totalAmount: 85.00,
        currency: 'GBP',
        documents: {
          vouchers: [
            new File(['car voucher'], 'car_voucher_CAR789012345.pdf', { type: 'application/pdf' })
          ],
          invoices: [
            new File(['car invoice'], 'car_invoice_CAR789012345.pdf', { type: 'application/pdf' })
          ]
        }
      }
    }
  },
  {
    id: 'TR003',
    employeeId: '3',
    employeeName: 'Mike Johnson',
    employeeEmail: 'mike.johnson@company.com',
    managerId: '2',
    managerName: 'Sarah Wilson',
    status: 'pending',
    travelType: 'domestic',
    travelOptions: ['flight'],
    clientBillable: true,
    travellerName: 'Mike Johnson',
    approverName: 'Sarah Wilson',
    clientName: 'Tech Solutions Inc',
    clientAddress: '789 Tech Park, Austin, TX 78701',
    travelStartDate: new Date('2024-02-20'),
    travelEndDate: new Date('2024-02-21'),
    timeZone: 'CST (UTC-6)',
    tripType: 'round-trip',
    departureCity: 'Chicago',
    departureDate: new Date('2024-02-20T07:00:00'),
    returnDate: new Date('2024-02-21T19:00:00'),
    arrivalCity: 'Austin',
    hotelCity: '',
    checkInDate: null,
    checkOutDate: null,
    pickupCity: '',
    pickupLandmark: '',
    dropCity: '',
    dropLandmark: '',
    pickupDateTime: null,
    cabUsageType: '',
    raiseOnBehalfOf: 'self',
    mealAllowance: false,
    frequentFlyerNumber: '',
    seatPreference: 'no-preference',
    selfAccommodation: true,
    notesToAdmin: 'Day trip only',
    submittedAt: new Date('2024-01-22T11:45:00'),
    lastUpdated: new Date('2024-01-22T11:45:00')
  },
  {
    id: 'TR004',
    employeeId: '4',
    employeeName: 'Emily Davis',
    employeeEmail: 'emily.davis@company.com',
    managerId: '2',
    managerName: 'Sarah Wilson',
    status: 'admin-processing',
    travelType: 'domestic',
    travelOptions: ['flight', 'hotel'],
    clientBillable: true,
    travellerName: 'Emily Davis',
    approverName: 'Sarah Wilson',
    clientName: 'StartupCo',
    clientAddress: '321 Innovation Blvd, Seattle, WA 98101',
    travelStartDate: new Date('2024-02-25'),
    travelEndDate: new Date('2024-02-28'),
    timeZone: 'PST (UTC-8)',
    tripType: 'round-trip',
    departureCity: 'Boston',
    departureDate: new Date('2024-02-25T10:00:00'),
    returnDate: new Date('2024-02-28T15:00:00'),
    arrivalCity: 'Seattle',
    hotelCity: 'Seattle',
    checkInDate: new Date('2024-02-25'),
    checkOutDate: new Date('2024-02-28'),
    pickupCity: '',
    pickupLandmark: '',
    dropCity: '',
    dropLandmark: '',
    pickupDateTime: null,
    cabUsageType: '',
    raiseOnBehalfOf: 'self',
    mealAllowance: true,
    frequentFlyerNumber: 'UA555666777',
    seatPreference: 'aisle',
    selfAccommodation: false,
    notesToAdmin: 'Conference attendance',
    submittedAt: new Date('2024-01-10T16:30:00'),
    lastUpdated: new Date('2024-01-25T10:20:00'),
    managerComments: 'Approved for industry conference. Good networking opportunity.',
    adminComments: 'Processing flight and hotel bookings. Will update with confirmation numbers.'
  },
  {
    id: 'TR005',
    employeeId: '5',
    employeeName: 'David Chen',
    employeeEmail: 'david.chen@company.com',
    managerId: '2',
    managerName: 'Sarah Wilson',
    status: 'manager-approved',
    travelType: 'domestic',
    travelOptions: ['company-vehicle'],
    clientBillable: true,
    travellerName: 'David Chen',
    approverName: 'Sarah Wilson',
    clientName: 'LocalTech Solutions',
    clientAddress: '789 Business Park, San Jose, CA 95110',
    travelStartDate: new Date('2024-03-05'),
    travelEndDate: new Date('2024-03-06'),
    timeZone: 'PST (UTC-8)',
    tripType: 'one-way',
    departureCity: 'San Francisco',
    departureDate: new Date('2024-03-05T09:00:00'),
    returnDate: null,
    arrivalCity: 'San Jose',
    hotelCity: '',
    checkInDate: null,
    checkOutDate: null,
    pickupCity: 'San Francisco',
    pickupLandmark: 'Company Office',
    dropCity: 'San Jose',
    dropLandmark: 'Client Office',
    pickupDateTime: new Date('2024-03-05T09:00:00'),
    cabUsageType: '',
    raiseOnBehalfOf: 'self',
    mealAllowance: false,
    frequentFlyerNumber: '',
    seatPreference: '',
    selfAccommodation: true,
    notesToAdmin: 'Important client presentation. Need reliable transportation.',
    submittedAt: new Date('2024-01-28T13:15:00'),
    lastUpdated: new Date('2024-02-01T08:30:00'),
    managerComments: 'Approved for high-priority client meeting. Use company vehicle for professional appearance.'
  },
  {
    id: 'TR006',
    employeeId: '1',
    employeeName: 'Sarah Johnson',
    employeeEmail: 'sarah.johnson@company.com',
    managerId: '2',
    managerName: 'Michael Chen',
    status: 'completed',
    travelType: 'domestic',
    travelOptions: ['flight', 'hotel'],
    clientBillable: true,
    travellerName: 'Sarah Johnson',
    approverName: 'Michael Chen',
    clientName: 'Innovation Labs',
    clientAddress: '789 Tech Avenue, Austin, TX 78701',
    travelStartDate: new Date('2024-01-15'),
    travelEndDate: new Date('2024-01-17'),
    timeZone: 'CST (UTC-6)',
    tripType: 'round-trip',
    departureCity: 'San Francisco',
    departureDate: new Date('2024-01-15T08:00:00'),
    returnDate: new Date('2024-01-17T17:00:00'),
    arrivalCity: 'Austin',
    hotelCity: 'Austin',
    checkInDate: new Date('2024-01-15'),
    checkOutDate: new Date('2024-01-17'),
    pickupCity: '',
    pickupLandmark: '',
    dropCity: '',
    dropLandmark: '',
    pickupDateTime: null,
    cabUsageType: '',
    raiseOnBehalfOf: 'self',
    mealAllowance: true,
    frequentFlyerNumber: 'AA987654321',
    seatPreference: 'window',
    selfAccommodation: false,
    notesToAdmin: 'Product demonstration at client site',
    submittedAt: new Date('2024-01-02T09:30:00'),
    lastUpdated: new Date('2024-01-20T14:15:00'),
    managerComments: 'Approved for important product demo. Travel completed successfully.'
  },
  {
    id: 'TR007',
    employeeId: '1',
    employeeName: 'Sarah Johnson',
    employeeEmail: 'sarah.johnson@company.com',
    managerId: '2',
    managerName: 'Michael Chen',
    status: 'pending',
    travelType: 'international',
    travelOptions: ['flight', 'hotel'],
    clientBillable: false,
    travellerName: 'Sarah Johnson',
    approverName: 'Michael Chen',
    clientName: 'Global Tech Summit',
    clientAddress: 'Conference Center, Tokyo, Japan',
    travelStartDate: new Date('2024-03-20'),
    travelEndDate: new Date('2024-03-25'),
    timeZone: 'JST (UTC+9)',
    tripType: 'round-trip',
    departureCity: 'San Francisco',
    departureDate: new Date('2024-03-20T11:00:00'),
    returnDate: new Date('2024-03-25T14:00:00'),
    arrivalCity: 'Tokyo',
    hotelCity: 'Tokyo',
    checkInDate: new Date('2024-03-20'),
    checkOutDate: new Date('2024-03-25'),
    pickupCity: '',
    pickupLandmark: '',
    dropCity: '',
    dropLandmark: '',
    pickupDateTime: null,
    cabUsageType: '',
    raiseOnBehalfOf: 'self',
    mealAllowance: true,
    frequentFlyerNumber: 'UA123789456',
    seatPreference: 'aisle',
    selfAccommodation: false,
    notesToAdmin: 'Attending international tech conference as company representative. Need visa assistance.',
    submittedAt: new Date('2024-02-05T10:15:00'),
    lastUpdated: new Date('2024-02-05T10:15:00')
  },
  {
    id: 'TR008',
    employeeId: '1',
    employeeName: 'Sarah Johnson',
    employeeEmail: 'sarah.johnson@company.com',
    managerId: '2',
    managerName: 'Michael Chen',
    status: 'manager-approved',
    travelType: 'domestic',
    travelOptions: ['company-vehicle'],
    clientBillable: true,
    travellerName: 'Sarah Johnson',
    approverName: 'Michael Chen',
    clientName: 'Regional Partners Inc',
    clientAddress: '456 Business Plaza, Los Angeles, CA 90210',
    travelStartDate: new Date('2024-02-28'),
    travelEndDate: new Date('2024-02-29'),
    timeZone: 'PST (UTC-8)',
    tripType: 'round-trip',
    departureCity: 'San Francisco',
    departureDate: new Date('2024-02-28T07:00:00'),
    returnDate: new Date('2024-02-29T19:00:00'),
    arrivalCity: 'Los Angeles',
    hotelCity: '',
    checkInDate: null,
    checkOutDate: null,
    pickupCity: 'San Francisco',
    pickupLandmark: 'Company Office - 123 Market Street',
    dropCity: 'Los Angeles',
    dropLandmark: 'Regional Partners Office',
    pickupDateTime: new Date('2024-02-28T07:00:00'),
    cabUsageType: 'round-trip',
    raiseOnBehalfOf: 'self',
    mealAllowance: true,
    frequentFlyerNumber: '',
    seatPreference: '',
    selfAccommodation: true,
    notesToAdmin: 'Client site visit for quarterly business review. Staying overnight.',
    submittedAt: new Date('2024-02-10T14:45:00'),
    lastUpdated: new Date('2024-02-12T11:20:00'),
    managerComments: 'Approved for quarterly client review. Company vehicle arranged for professional presentation.'
  },
  {
    id: 'TR009',
    employeeId: '1',
    employeeName: 'Sarah Johnson',
    employeeEmail: 'sarah.johnson@company.com',
    managerId: '2',
    managerName: 'Michael Chen',
    status: 'manager-rejected',
    travelType: 'domestic',
    travelOptions: ['flight', 'hotel'],
    clientBillable: false,
    travellerName: 'Sarah Johnson',
    approverName: 'Michael Chen',
    clientName: 'Optional Training Conference',
    clientAddress: '321 Learning Center, Denver, CO 80202',
    travelStartDate: new Date('2024-02-12'),
    travelEndDate: new Date('2024-02-14'),
    timeZone: 'MST (UTC-7)',
    tripType: 'round-trip',
    departureCity: 'San Francisco',
    departureDate: new Date('2024-02-12T09:00:00'),
    returnDate: new Date('2024-02-14T16:00:00'),
    arrivalCity: 'Denver',
    hotelCity: 'Denver',
    checkInDate: new Date('2024-02-12'),
    checkOutDate: new Date('2024-02-14'),
    pickupCity: '',
    pickupLandmark: '',
    dropCity: '',
    dropLandmark: '',
    pickupDateTime: null,
    cabUsageType: '',
    raiseOnBehalfOf: 'self',
    mealAllowance: false,
    frequentFlyerNumber: 'SW555666777',
    seatPreference: 'no-preference',
    selfAccommodation: false,
    notesToAdmin: 'Professional development training opportunity',
    submittedAt: new Date('2024-01-25T16:30:00'),
    lastUpdated: new Date('2024-01-28T09:45:00'),
    managerComments: 'Request denied due to budget constraints and conflicting project deadlines. Consider virtual attendance options.'
  }
];

export const getRequestsByEmployee = (employeeId: string): TravelRequest[] => {
  return mockTravelRequests.filter(request => request.employeeId === employeeId);
};

export const getPendingRequestsForManager = (managerId: string): TravelRequest[] => {
  return mockTravelRequests.filter(request => 
    request.managerId === managerId && request.status === 'pending'
  );
};

export const getRequestsForAdmin = (): TravelRequest[] => {
  return mockTravelRequests.filter(request => 
    ['manager-approved', 'admin-processing'].includes(request.status)
  );
};

export const getRequestById = (id: string): TravelRequest | undefined => {
  return mockTravelRequests.find(request => request.id === id);
};

export const updateRequestStatus = (
  id: string, 
  status: TravelRequest['status'], 
  comments?: string
): boolean => {
  const request = mockTravelRequests.find(r => r.id === id);
  if (request) {
    request.status = status;
    request.lastUpdated = new Date();
    
    if (status === 'manager-approved' || status === 'manager-rejected') {
      request.managerComments = comments;
    } else if (status === 'admin-processing' || status === 'booked') {
      request.adminComments = comments;
    }
    
    return true;
  }
  return false;
};

export const getAdminUsers = (): AdminUser[] => {
  return adminUsers;
};

export const assignRequestToAdmin = (
  requestId: string,
  adminId: string,
  section: 'flight' | 'hotel' | 'vehicle'
): boolean => {
  // In a real application, this would make an API call to assign the request
  const request = mockTravelRequests.find(r => r.id === requestId);
  const admin = adminUsers.find(a => a.id === adminId);
  
  if (request && admin) {
    console.log(`Assigned ${section} booking for request ${requestId} to admin ${admin.name}`);
    return true;
  }
  return false;
};