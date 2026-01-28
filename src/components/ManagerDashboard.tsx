import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Input } from './ui/input';
import { TravelRequestDetails } from './TravelRequestDetails';
import { getPendingRequestsForManager } from './mockData';
import { Search, Calendar, MapPin, UserCheck, ArrowLeft, Clock } from 'lucide-react';
import { format } from 'date-fns';

interface ManagerDashboardProps {
  currentUser: {
    id: string;
    name: string;
    role: string;
  };
}

export function ManagerDashboard({ currentUser }: ManagerDashboardProps) {
  const [selectedRequestId, setSelectedRequestId] = useState<string | null>(null);
  const [searchTerm, setSearchTerm] = useState('');
  
  const requests = getPendingRequestsForManager('2'); // Assuming current user is manager with ID 2
  
  const filteredRequests = requests.filter(request =>
    request.employeeName.toLowerCase().includes(searchTerm.toLowerCase()) ||
    request.clientName.toLowerCase().includes(searchTerm.toLowerCase()) ||
    request.id.toLowerCase().includes(searchTerm.toLowerCase())
  );

  if (selectedRequestId) {
    return (
      <div>
        <Button
          variant="outline"
          onClick={() => setSelectedRequestId(null)}
          className="mb-6"
        >
          <ArrowLeft className="w-4 h-4 mr-2" />
          Back to Pending Requests
        </Button>
        <TravelRequestDetails 
          requestId={selectedRequestId} 
          userRole="manager"
          onClose={() => setSelectedRequestId(null)}
        />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <Card>
        <CardHeader>
          <CardTitle className="text-[#003366] flex items-center gap-2">
            <UserCheck className="w-5 h-5" />
            Pending Approvals
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="relative flex-1 max-w-md">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
                <Input
                  placeholder="Search by employee, client, or request ID..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10"
                />
              </div>
            </div>
            <div className="flex items-center gap-4">
              <div className="text-sm text-muted-foreground">
                Total Pending: {requests.length}
              </div>
              {requests.length > 0 && (
                <Badge className="bg-orange-100 text-orange-800 border-orange-200">
                  <Clock className="w-3 h-3 mr-1" />
                  Needs Action
                </Badge>
              )}
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Request Cards */}
      <div className="grid grid-cols-1 gap-4">
        {filteredRequests.length === 0 ? (
          <Card>
            <CardContent className="py-12 text-center">
              <div className="text-muted-foreground">
                {requests.length === 0 
                  ? "No pending travel requests require your approval."
                  : "No requests match your search criteria."
                }
              </div>
            </CardContent>
          </Card>
        ) : (
          filteredRequests.map((request) => (
            <Card key={request.id} className="hover:shadow-md transition-shadow border-l-4 border-l-orange-400">
              <CardContent className="p-6">
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-3">
                      <h3 className="text-lg font-medium text-[#003366]">
                        {request.id}
                      </h3>
                      <Badge className="bg-orange-100 text-orange-800 border-orange-200">
                        <Clock className="w-3 h-3 mr-1" />
                        Pending Approval
                      </Badge>
                      <Badge variant="outline" className="text-xs">
                        {request.travelType === 'international' ? 'International' : 'Domestic'}
                      </Badge>
                    </div>
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mb-4">
                      <div className="flex items-center gap-2 text-sm">
                        <UserCheck className="w-4 h-4 text-muted-foreground" />
                        <span className="text-muted-foreground">Employee:</span>
                        <span className="font-medium">{request.employeeName}</span>
                      </div>
                      
                      <div className="flex items-center gap-2 text-sm">
                        <MapPin className="w-4 h-4 text-muted-foreground" />
                        <span className="text-muted-foreground">Client:</span>
                        <span>{request.clientName}</span>
                      </div>
                      
                      <div className="flex items-center gap-2 text-sm">
                        <Calendar className="w-4 h-4 text-muted-foreground" />
                        <span className="text-muted-foreground">Travel:</span>
                        <span>
                          {format(request.travelStartDate, 'MMM dd')} - {format(request.travelEndDate, 'MMM dd, yyyy')}
                        </span>
                      </div>
                    </div>
                    
                    <div className="flex items-center gap-4 mb-4">
                      <div className="flex flex-wrap gap-2">
                        {request.travelOptions.map((option) => (
                          <Badge key={option} variant="secondary" className="text-xs">
                            {option.replace('-', ' ')}
                          </Badge>
                        ))}
                      </div>
                      <div className="text-sm text-muted-foreground">
                        Submitted: {format(request.submittedAt, 'MMM dd, yyyy')}
                      </div>
                    </div>

                    {request.clientBillable && (
                      <Badge variant="outline" className="text-xs bg-green-50 text-green-700 border-green-200">
                        Client Billable
                      </Badge>
                    )}
                  </div>
                  
                  <Button
                    onClick={() => setSelectedRequestId(request.id)}
                    className="ml-4 bg-[#007BFF] hover:bg-[#0056B3]"
                  >
                    Review & Approve
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))
        )}
      </div>
    </div>
  );
}