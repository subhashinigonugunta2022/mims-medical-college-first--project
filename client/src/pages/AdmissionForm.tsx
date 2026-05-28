import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Textarea } from '@/components/ui/textarea';
import { Checkbox } from '@/components/ui/checkbox';
import { toast } from 'sonner';
import { ChevronDown, Save, Printer, AlertCircle } from 'lucide-react';

interface FormData {
  // Personal Information
  studentName: string;
  dateOfAdmission: string;
  dateOfBirth: string;
  sex: string;
  admissionNo: string;
  bloodGroup: string;
  universityRegNo: string;
  
  // Birth Marks
  birthMark1: string;
  birthMark2: string;
  
  // Family Details
  fatherName: string;
  fatherOccupation: string;
  fatherIncome: string;
  motherName: string;
  motherOccupation: string;
  motherIncome: string;
  guardianName: string;
  guardianOccupation: string;
  guardianRelationship: string;
  
  // Social Status
  socialStatus: string;
  admissionCategory: string;
  scholarshipCategory: string;
  
  // Address
  permanentAddress: string;
  presentAddress: string;
  
  // Contact Information
  fatherMobile: string;
  fatherEmail: string;
  motherMobile: string;
  motherEmail: string;
  studentMobile: string;
  studentEmail: string;
  residencePhone: string;
  office1Phone: string;
  office2Phone: string;
  
  // Academic Records (Year 1)
  year1Attempts: Array<{
    htNo: string;
    examDate: string;
    anatomy: string;
    nutrition: string;
    nursing: string;
    microbiology: string;
    psychology: string;
    english: string;
    computers: string;
  }>;
  
  // Course Completion
  courseCompletedOn: string;
  dateOfLeaving: string;
  transferCertificateNo: string;
  remarks: string;
  contactAddress: string;
}

const initialFormData: FormData = {
  studentName: '',
  dateOfAdmission: '',
  dateOfBirth: '',
  sex: '',
  admissionNo: '',
  bloodGroup: '',
  universityRegNo: '',
  birthMark1: '',
  birthMark2: '',
  fatherName: '',
  fatherOccupation: '',
  fatherIncome: '',
  motherName: '',
  motherOccupation: '',
  motherIncome: '',
  guardianName: '',
  guardianOccupation: '',
  guardianRelationship: '',
  socialStatus: '',
  admissionCategory: '',
  scholarshipCategory: '',
  permanentAddress: '',
  presentAddress: '',
  fatherMobile: '',
  fatherEmail: '',
  motherMobile: '',
  motherEmail: '',
  studentMobile: '',
  studentEmail: '',
  residencePhone: '',
  office1Phone: '',
  office2Phone: '',
  year1Attempts: Array(3).fill({
    htNo: '',
    examDate: '',
    anatomy: '',
    nutrition: '',
    nursing: '',
    microbiology: '',
    psychology: '',
    english: '',
    computers: '',
  }),
  courseCompletedOn: '',
  dateOfLeaving: '',
  transferCertificateNo: '',
  remarks: '',
  contactAddress: '',
};

export default function AdmissionForm() {
  const [formData, setFormData] = useState<FormData>(initialFormData);
  const [activeTab, setActiveTab] = useState('personal');
  const [isSaving, setIsSaving] = useState(false);

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const handleSaveForm = async () => {
    setIsSaving(true);
    try {
      // Simulate saving (in real app, would send to backend)
      await new Promise(resolve => setTimeout(resolve, 1000));
      toast.success('Form saved successfully!');
    } catch (error) {
      toast.error('Failed to save form');
    } finally {
      setIsSaving(false);
    }
  };

  const handlePrintForm = () => {
    window.print();
  };

  const handleSubmitForm = () => {
    if (!formData.studentName || !formData.admissionNo) {
      toast.error('Please fill in required fields');
      return;
    }
    toast.success('Form submitted successfully!');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100">
      {/* Header */}
      <div className="sticky top-0 z-40 bg-white border-b border-slate-200 shadow-sm">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-blue-600 rounded-lg flex items-center justify-center text-white font-bold">
              M
            </div>
            <div>
              <h1 className="text-xl font-bold text-slate-900">MediCiti College of Nursing</h1>
              <p className="text-xs text-slate-500">Admission Form Portal</p>
            </div>
          </div>
          <div className="flex gap-2">
            <Button
              variant="outline"
              size="sm"
              onClick={handlePrintForm}
              className="gap-2"
            >
              <Printer className="w-4 h-4" />
              Print
            </Button>
            <Button
              size="sm"
              onClick={handleSaveForm}
              disabled={isSaving}
              className="gap-2 bg-blue-600 hover:bg-blue-700"
            >
              <Save className="w-4 h-4" />
              {isSaving ? 'Saving...' : 'Save'}
            </Button>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="container mx-auto px-4 py-8 max-w-6xl">
        {/* Info Alert */}
        <Card className="mb-6 border-blue-200 bg-blue-50">
          <CardContent className="pt-6 flex gap-3">
            <AlertCircle className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
            <div>
              <p className="text-sm font-medium text-blue-900">
                Please fill in all required fields marked with <span className="text-red-600">*</span>
              </p>
              <p className="text-xs text-blue-700 mt-1">
                Your information will be securely stored and used for admission processing only.
              </p>
            </div>
          </CardContent>
        </Card>

        {/* Form Tabs */}
        <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
          <TabsList className="grid w-full grid-cols-6 mb-6">
            <TabsTrigger value="personal" className="text-xs sm:text-sm">Personal</TabsTrigger>
            <TabsTrigger value="family" className="text-xs sm:text-sm">Family</TabsTrigger>
            <TabsTrigger value="contact" className="text-xs sm:text-sm">Contact</TabsTrigger>
            <TabsTrigger value="academic" className="text-xs sm:text-sm">Academic</TabsTrigger>
            <TabsTrigger value="address" className="text-xs sm:text-sm">Address</TabsTrigger>
            <TabsTrigger value="completion" className="text-xs sm:text-sm">Completion</TabsTrigger>
          </TabsList>

          {/* Personal Information Tab */}
          <TabsContent value="personal" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <span className="text-2xl">👤</span>
                  Personal Information
                </CardTitle>
                <CardDescription>
                  Enter your basic personal details
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <Label htmlFor="studentName">
                      Student Name <span className="text-red-600">*</span>
                    </Label>
                    <Input
                      id="studentName"
                      placeholder="Full name"
                      value={formData.studentName}
                      onChange={(e) => handleInputChange('studentName', e.target.value)}
                      className="border-slate-300"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="admissionNo">
                      Admission No <span className="text-red-600">*</span>
                    </Label>
                    <Input
                      id="admissionNo"
                      placeholder="e.g., ADM-2024-001"
                      value={formData.admissionNo}
                      onChange={(e) => handleInputChange('admissionNo', e.target.value)}
                      className="border-slate-300"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="dateOfBirth">Date of Birth</Label>
                    <Input
                      id="dateOfBirth"
                      type="date"
                      value={formData.dateOfBirth}
                      onChange={(e) => handleInputChange('dateOfBirth', e.target.value)}
                      className="border-slate-300"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="dateOfAdmission">Date of Admission</Label>
                    <Input
                      id="dateOfAdmission"
                      type="date"
                      value={formData.dateOfAdmission}
                      onChange={(e) => handleInputChange('dateOfAdmission', e.target.value)}
                      className="border-slate-300"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label>Sex</Label>
                    <RadioGroup value={formData.sex} onValueChange={(value) => handleInputChange('sex', value)}>
                      <div className="flex items-center space-x-2">
                        <RadioGroupItem value="male" id="male" />
                        <Label htmlFor="male" className="font-normal cursor-pointer">Male</Label>
                      </div>
                      <div className="flex items-center space-x-2">
                        <RadioGroupItem value="female" id="female" />
                        <Label htmlFor="female" className="font-normal cursor-pointer">Female</Label>
                      </div>
                      <div className="flex items-center space-x-2">
                        <RadioGroupItem value="other" id="other" />
                        <Label htmlFor="other" className="font-normal cursor-pointer">Other</Label>
                      </div>
                    </RadioGroup>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="bloodGroup">Blood Group</Label>
                    <Select value={formData.bloodGroup} onValueChange={(value) => handleInputChange('bloodGroup', value)}>
                      <SelectTrigger id="bloodGroup" className="border-slate-300">
                        <SelectValue placeholder="Select blood group" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="O+">O+</SelectItem>
                        <SelectItem value="O-">O-</SelectItem>
                        <SelectItem value="A+">A+</SelectItem>
                        <SelectItem value="A-">A-</SelectItem>
                        <SelectItem value="B+">B+</SelectItem>
                        <SelectItem value="B-">B-</SelectItem>
                        <SelectItem value="AB+">AB+</SelectItem>
                        <SelectItem value="AB-">AB-</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="universityRegNo">University Reg. No</Label>
                    <Input
                      id="universityRegNo"
                      placeholder="University registration number"
                      value={formData.universityRegNo}
                      onChange={(e) => handleInputChange('universityRegNo', e.target.value)}
                      className="border-slate-300"
                    />
                  </div>
                </div>

                {/* Birth Marks */}
                <div className="border-t pt-6">
                  <h3 className="font-semibold text-slate-900 mb-4">Birth Marks (Identification)</h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="birthMark1">Birth Mark 1</Label>
                      <Input
                        id="birthMark1"
                        placeholder="Describe location and characteristics"
                        value={formData.birthMark1}
                        onChange={(e) => handleInputChange('birthMark1', e.target.value)}
                        className="border-slate-300"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="birthMark2">Birth Mark 2</Label>
                      <Input
                        id="birthMark2"
                        placeholder="Describe location and characteristics"
                        value={formData.birthMark2}
                        onChange={(e) => handleInputChange('birthMark2', e.target.value)}
                        className="border-slate-300"
                      />
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Family Information Tab */}
          <TabsContent value="family" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <span className="text-2xl">👨‍👩‍👧</span>
                  Family Details
                </CardTitle>
                <CardDescription>
                  Provide information about your family members
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                {/* Father's Details */}
                <div className="border-b pb-6">
                  <h3 className="font-semibold text-slate-900 mb-4">Father's Details</h3>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="fatherName">Father's Name</Label>
                      <Input
                        id="fatherName"
                        placeholder="Full name"
                        value={formData.fatherName}
                        onChange={(e) => handleInputChange('fatherName', e.target.value)}
                        className="border-slate-300"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="fatherOccupation">Occupation</Label>
                      <Input
                        id="fatherOccupation"
                        placeholder="Job title"
                        value={formData.fatherOccupation}
                        onChange={(e) => handleInputChange('fatherOccupation', e.target.value)}
                        className="border-slate-300"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="fatherIncome">Monthly Income (PM)</Label>
                      <Input
                        id="fatherIncome"
                        placeholder="Amount in INR"
                        value={formData.fatherIncome}
                        onChange={(e) => handleInputChange('fatherIncome', e.target.value)}
                        className="border-slate-300"
                      />
                    </div>
                  </div>
                </div>

                {/* Mother's Details */}
                <div className="border-b pb-6">
                  <h3 className="font-semibold text-slate-900 mb-4">Mother's Details</h3>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="motherName">Mother's Name</Label>
                      <Input
                        id="motherName"
                        placeholder="Full name"
                        value={formData.motherName}
                        onChange={(e) => handleInputChange('motherName', e.target.value)}
                        className="border-slate-300"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="motherOccupation">Occupation</Label>
                      <Input
                        id="motherOccupation"
                        placeholder="Job title"
                        value={formData.motherOccupation}
                        onChange={(e) => handleInputChange('motherOccupation', e.target.value)}
                        className="border-slate-300"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="motherIncome">Monthly Income (PM)</Label>
                      <Input
                        id="motherIncome"
                        placeholder="Amount in INR"
                        value={formData.motherIncome}
                        onChange={(e) => handleInputChange('motherIncome', e.target.value)}
                        className="border-slate-300"
                      />
                    </div>
                  </div>
                </div>

                {/* Guardian's Details */}
                <div>
                  <h3 className="font-semibold text-slate-900 mb-4">Guardian's Details</h3>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="guardianName">Guardian's Name</Label>
                      <Input
                        id="guardianName"
                        placeholder="Full name"
                        value={formData.guardianName}
                        onChange={(e) => handleInputChange('guardianName', e.target.value)}
                        className="border-slate-300"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="guardianOccupation">Occupation</Label>
                      <Input
                        id="guardianOccupation"
                        placeholder="Job title"
                        value={formData.guardianOccupation}
                        onChange={(e) => handleInputChange('guardianOccupation', e.target.value)}
                        className="border-slate-300"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="guardianRelationship">Relationship</Label>
                      <Input
                        id="guardianRelationship"
                        placeholder="e.g., Uncle, Aunt"
                        value={formData.guardianRelationship}
                        onChange={(e) => handleInputChange('guardianRelationship', e.target.value)}
                        className="border-slate-300"
                      />
                    </div>
                  </div>
                </div>

                {/* Social Status */}
                <div className="border-t pt-6">
                  <h3 className="font-semibold text-slate-900 mb-4">Social Status & Categories</h3>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="socialStatus">Social Status</Label>
                      <Select value={formData.socialStatus} onValueChange={(value) => handleInputChange('socialStatus', value)}>
                        <SelectTrigger id="socialStatus" className="border-slate-300">
                          <SelectValue placeholder="Select status" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="general">General</SelectItem>
                          <SelectItem value="sc">SC</SelectItem>
                          <SelectItem value="st">ST</SelectItem>
                          <SelectItem value="bc">BC</SelectItem>
                          <SelectItem value="obc">OBC</SelectItem>
                          <SelectItem value="minority">Minority</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="admissionCategory">Admission Category</Label>
                      <Input
                        id="admissionCategory"
                        placeholder="e.g., Merit, Sports"
                        value={formData.admissionCategory}
                        onChange={(e) => handleInputChange('admissionCategory', e.target.value)}
                        className="border-slate-300"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="scholarshipCategory">Scholarship Category</Label>
                      <Input
                        id="scholarshipCategory"
                        placeholder="If applicable"
                        value={formData.scholarshipCategory}
                        onChange={(e) => handleInputChange('scholarshipCategory', e.target.value)}
                        className="border-slate-300"
                      />
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Contact Information Tab */}
          <TabsContent value="contact" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <span className="text-2xl">📞</span>
                  Contact Information
                </CardTitle>
                <CardDescription>
                  Provide contact details for you and your family
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                {/* Mobile & Email Table */}
                <div className="overflow-x-auto">
                  <table className="w-full text-sm">
                    <thead>
                      <tr className="border-b border-slate-200 bg-slate-50">
                        <th className="text-left py-3 px-4 font-semibold">Contact Type</th>
                        <th className="text-left py-3 px-4 font-semibold">Father</th>
                        <th className="text-left py-3 px-4 font-semibold">Mother</th>
                        <th className="text-left py-3 px-4 font-semibold">Student</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr className="border-b border-slate-200">
                        <td className="py-3 px-4 font-medium">Mobile No.</td>
                        <td className="py-3 px-4">
                          <Input
                            placeholder="10-digit number"
                            value={formData.fatherMobile}
                            onChange={(e) => handleInputChange('fatherMobile', e.target.value)}
                            className="border-slate-300"
                          />
                        </td>
                        <td className="py-3 px-4">
                          <Input
                            placeholder="10-digit number"
                            value={formData.motherMobile}
                            onChange={(e) => handleInputChange('motherMobile', e.target.value)}
                            className="border-slate-300"
                          />
                        </td>
                        <td className="py-3 px-4">
                          <Input
                            placeholder="10-digit number"
                            value={formData.studentMobile}
                            onChange={(e) => handleInputChange('studentMobile', e.target.value)}
                            className="border-slate-300"
                          />
                        </td>
                      </tr>
                      <tr>
                        <td className="py-3 px-4 font-medium">Email ID</td>
                        <td className="py-3 px-4">
                          <Input
                            type="email"
                            placeholder="email@example.com"
                            value={formData.fatherEmail}
                            onChange={(e) => handleInputChange('fatherEmail', e.target.value)}
                            className="border-slate-300"
                          />
                        </td>
                        <td className="py-3 px-4">
                          <Input
                            type="email"
                            placeholder="email@example.com"
                            value={formData.motherEmail}
                            onChange={(e) => handleInputChange('motherEmail', e.target.value)}
                            className="border-slate-300"
                          />
                        </td>
                        <td className="py-3 px-4">
                          <Input
                            type="email"
                            placeholder="email@example.com"
                            value={formData.studentEmail}
                            onChange={(e) => handleInputChange('studentEmail', e.target.value)}
                            className="border-slate-300"
                          />
                        </td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                {/* Phone Numbers */}
                <div className="border-t pt-6">
                  <h3 className="font-semibold text-slate-900 mb-4">Phone Numbers</h3>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="residencePhone">Residence Phone</Label>
                      <Input
                        id="residencePhone"
                        placeholder="Landline number"
                        value={formData.residencePhone}
                        onChange={(e) => handleInputChange('residencePhone', e.target.value)}
                        className="border-slate-300"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="office1Phone">Office 1</Label>
                      <Input
                        id="office1Phone"
                        placeholder="Office number"
                        value={formData.office1Phone}
                        onChange={(e) => handleInputChange('office1Phone', e.target.value)}
                        className="border-slate-300"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="office2Phone">Office 2</Label>
                      <Input
                        id="office2Phone"
                        placeholder="Office number"
                        value={formData.office2Phone}
                        onChange={(e) => handleInputChange('office2Phone', e.target.value)}
                        className="border-slate-300"
                      />
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Academic Records Tab */}
          <TabsContent value="academic" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <span className="text-2xl">📚</span>
                  Academic Records - Year 1
                </CardTitle>
                <CardDescription>
                  First B.Sc Nursing examination results
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="text-sm text-slate-600 mb-4">
                  <p>Enter marks obtained for each subject (Max Marks: 100)</p>
                </div>
                <div className="overflow-x-auto">
                  <table className="w-full text-xs border border-slate-200">
                    <thead>
                      <tr className="bg-slate-100 border-b border-slate-200">
                        <th className="p-2 text-left font-semibold">Attempt</th>
                        <th className="p-2 text-left font-semibold">HT No</th>
                        <th className="p-2 text-left font-semibold">Exam Date</th>
                        <th className="p-2 text-left font-semibold">Anatomy</th>
                        <th className="p-2 text-left font-semibold">Nutrition</th>
                        <th className="p-2 text-left font-semibold">Nursing</th>
                        <th className="p-2 text-left font-semibold">Micro</th>
                        <th className="p-2 text-left font-semibold">Psych</th>
                        <th className="p-2 text-left font-semibold">English</th>
                        <th className="p-2 text-left font-semibold">Comp</th>
                      </tr>
                    </thead>
                    <tbody>
                      {[1, 2, 3].map((attempt) => (
                        <tr key={attempt} className="border-b border-slate-200">
                          <td className="p-2 font-medium">{attempt}</td>
                          <td className="p-2"><Input type="text" className="h-8 text-xs" placeholder="HT No" /></td>
                          <td className="p-2"><Input type="date" className="h-8 text-xs" /></td>
                          <td className="p-2"><Input type="number" min="0" max="100" className="h-8 text-xs" placeholder="0-100" /></td>
                          <td className="p-2"><Input type="number" min="0" max="100" className="h-8 text-xs" placeholder="0-100" /></td>
                          <td className="p-2"><Input type="number" min="0" max="100" className="h-8 text-xs" placeholder="0-100" /></td>
                          <td className="p-2"><Input type="number" min="0" max="100" className="h-8 text-xs" placeholder="0-100" /></td>
                          <td className="p-2"><Input type="number" min="0" max="100" className="h-8 text-xs" placeholder="0-100" /></td>
                          <td className="p-2"><Input type="number" min="0" max="100" className="h-8 text-xs" placeholder="0-100" /></td>
                          <td className="p-2"><Input type="number" min="0" max="100" className="h-8 text-xs" placeholder="0-100" /></td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Address Tab */}
          <TabsContent value="address" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <span className="text-2xl">🏠</span>
                  Address Details
                </CardTitle>
                <CardDescription>
                  Provide your residential addresses
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <Label htmlFor="permanentAddress">Permanent Address</Label>
                    <Textarea
                      id="permanentAddress"
                      placeholder="Street address, City, State, PIN Code"
                      rows={4}
                      value={formData.permanentAddress}
                      onChange={(e) => handleInputChange('permanentAddress', e.target.value)}
                      className="border-slate-300"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="presentAddress">Present Address</Label>
                    <Textarea
                      id="presentAddress"
                      placeholder="Street address, City, State, PIN Code"
                      rows={4}
                      value={formData.presentAddress}
                      onChange={(e) => handleInputChange('presentAddress', e.target.value)}
                      className="border-slate-300"
                    />
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Course Completion Tab */}
          <TabsContent value="completion" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <span className="text-2xl">✅</span>
                  Course Completion Details
                </CardTitle>
                <CardDescription>
                  Final course and certification information
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="courseCompletedOn">Course Completed On</Label>
                    <Input
                      id="courseCompletedOn"
                      type="date"
                      value={formData.courseCompletedOn}
                      onChange={(e) => handleInputChange('courseCompletedOn', e.target.value)}
                      className="border-slate-300"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="dateOfLeaving">Date of Leaving Institution</Label>
                    <Input
                      id="dateOfLeaving"
                      type="date"
                      value={formData.dateOfLeaving}
                      onChange={(e) => handleInputChange('dateOfLeaving', e.target.value)}
                      className="border-slate-300"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="transferCertificateNo">Transfer Certificate No.</Label>
                    <Input
                      id="transferCertificateNo"
                      placeholder="TC number"
                      value={formData.transferCertificateNo}
                      onChange={(e) => handleInputChange('transferCertificateNo', e.target.value)}
                      className="border-slate-300"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="remarks">Remarks (if any)</Label>
                    <Input
                      id="remarks"
                      placeholder="Additional remarks"
                      value={formData.remarks}
                      onChange={(e) => handleInputChange('remarks', e.target.value)}
                      className="border-slate-300"
                    />
                  </div>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="contactAddress">Contact Address</Label>
                  <Textarea
                    id="contactAddress"
                    placeholder="Full contact address"
                    rows={3}
                    value={formData.contactAddress}
                    onChange={(e) => handleInputChange('contactAddress', e.target.value)}
                    className="border-slate-300"
                  />
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>

        {/* Form Actions */}
        <div className="flex gap-3 mt-8 justify-end">
          <Button
            variant="outline"
            onClick={() => setFormData(initialFormData)}
            className="border-slate-300"
          >
            Reset Form
          </Button>
          <Button
            onClick={handleSubmitForm}
            className="bg-green-600 hover:bg-green-700"
          >
            Submit Admission
          </Button>
        </div>
      </div>
    </div>
  );
}
