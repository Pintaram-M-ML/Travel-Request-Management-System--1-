import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Badge } from './ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from './ui/table';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { 
  Download, 
  FileText, 
  Search, 
  Filter, 
  Calendar,
  User,
  Building2,
  AlertCircle,
  CheckCircle,
  Clock,
  Eye,
  CreditCard
} from 'lucide-react';
import { toast } from 'sonner@2.0.3';
import { mockTravelRequests, type TravelRequest } from './mockData';

interface DocumentInfo {
  id: string;
  name: string;
  type: 'passport' | 'visa';
  uploadDate: string;
  size: string;
  status: 'verified' | 'pending' | 'expired';
}

export function FinanceDashboard() {
  const [searchTerm, setSearchTerm] = useState('');




  // Filter for international travel requests only
  const internationalRequests = mockTravelRequests.filter(
    request => request.travelType === 'international'
  );

  // Mock document data for international travel requests
  const getDocumentsForRequest = (request: TravelRequest): DocumentInfo[] => {
    const docs: DocumentInfo[] = [];
    
    // Add passport document
    docs.push({
      id: `${request.id}-passport`,
      name: `${request.employeeName.replace(' ', '_')}_Passport.pdf`,
      type: 'passport',
      uploadDate: request.submittedAt.toISOString().split('T')[0],
      size: '2.4 MB',
      status: Math.random() > 0.3 ? 'verified' : 'pending'
    });

    // Add visa document (80% chance)
    if (Math.random() > 0.2) {
      docs.push({
        id: `${request.id}-visa`,
        name: `${request.employeeName.replace(' ', '_')}_Visa.pdf`,
        type: 'visa',
        uploadDate: request.submittedAt.toISOString().split('T')[0],
        size: '1.8 MB',
        status: Math.random() > 0.4 ? 'verified' : 'pending'
      });
    }

    return docs;
  };

  // Get all documents with request context
  const allDocuments = internationalRequests.flatMap(request => 
    getDocumentsForRequest(request).map(doc => ({
      ...doc,
      request
    }))
  );

  // Apply filters
  const filteredDocuments = allDocuments.filter(item => {
    const matchesSearch = 
      item.request.employeeName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.request.arrivalCity.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.request.id.toLowerCase().includes(searchTerm.toLowerCase());

    return matchesSearch;
  });



  const handleDownload = (doc: DocumentInfo) => {
    // In a real application, this would download the actual file
    toast.success(`Downloading ${doc.name}`);
  };



  const getRequestStatusBadge = (requestStatus: string) => {
    switch (requestStatus) {
      case 'approved':
        return <Badge className="bg-green-100 text-green-800 border-green-200"><CheckCircle className="w-3 h-3 mr-1" />Approved</Badge>;
      case 'pending':
        return <Badge className="bg-yellow-100 text-yellow-800 border-yellow-200"><Clock className="w-3 h-3 mr-1" />Pending</Badge>;
      case 'rejected':
        return <Badge className="bg-red-100 text-red-800 border-red-200"><AlertCircle className="w-3 h-3 mr-1" />Rejected</Badge>;
      default:
        return null;
    }
  };

  return (
    <div className="max-w-7xl mx-auto p-6 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl text-[#003366] mb-2">Finance Document Center</h1>
          <p className="text-muted-foreground">Download passport and visa documents for international travel requests</p>
        </div>
        <div className="flex items-center gap-2 text-sm text-muted-foreground">
          <CreditCard className="w-4 h-4" />
          <span>Finance Team Access</span>
        </div>
      </div>



      {/* Filters and Search */}
      <Card>
        <CardHeader>
          <CardTitle className="text-[#003366] flex items-center gap-2">
            <Filter className="w-5 h-5" />
            Filters & Search
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-1 gap-4">
            <div>
              <Label htmlFor="search">Search</Label>
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                <Input
                  id="search"
                  placeholder="Employee, destination, document, or request ID..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10"
                />
              </div>
            </div>






          </div>
        </CardContent>
      </Card>

      {/* Documents Table */}
      <Card>
        <CardHeader>
          <CardTitle className="text-[#003366] flex items-center gap-2">
            <FileText className="w-5 h-5" />
            International Travel Documents ({filteredDocuments.length})
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Request ID</TableHead>
                  <TableHead>Employee</TableHead>
                  <TableHead>Destination</TableHead>
                  <TableHead>Document</TableHead>
                  <TableHead>Type</TableHead>
                  <TableHead>Upload Date</TableHead>
                  <TableHead>Size</TableHead>
                  <TableHead>Request Status</TableHead>
                  <TableHead className="text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredDocuments.length === 0 ? (
                  <TableRow>
                    <TableCell colSpan={9} className="text-center py-8 text-muted-foreground">
                      No documents found matching your criteria
                    </TableCell>
                  </TableRow>
                ) : (
                  filteredDocuments.map((item) => (
                    <TableRow key={item.id} className="hover:bg-gray-50">
                      <TableCell>
                        <div className="flex items-center gap-2">
                          <Badge variant="outline" className="text-[#003366] border-[#003366]">
                            {item.request.id}
                          </Badge>
                        </div>
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center gap-2">
                          <User className="w-4 h-4 text-muted-foreground" />
                          <span>{item.request.employeeName}</span>
                        </div>
                      </TableCell>
                      <TableCell>{item.request.arrivalCity}</TableCell>
                      <TableCell className="font-medium">{item.name}</TableCell>
                      <TableCell>
                        <Badge 
                          className={item.type === 'passport' ? 'bg-blue-100 text-blue-800 border-blue-200' : 'bg-purple-100 text-purple-800 border-purple-200'}
                        >
                          {item.type === 'passport' ? 'Passport' : 'Visa'}
                        </Badge>
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center gap-2 text-sm text-muted-foreground">
                          <Calendar className="w-3 h-3" />
                          {item.uploadDate}
                        </div>
                      </TableCell>
                      <TableCell className="text-sm text-muted-foreground">{item.size}</TableCell>
                      <TableCell>{getRequestStatusBadge(item.request.status)}</TableCell>
                      <TableCell className="text-right">
                        <div className="flex items-center justify-end gap-2">
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={() => handleDownload(item)}
                            className="border-[#007BFF] text-[#007BFF] hover:bg-blue-50"
                          >
                            <Download className="w-3 h-3 mr-1" />
                            Download
                          </Button>
                        </div>
                      </TableCell>
                    </TableRow>
                  ))
                )}
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>


    </div>
  );
}