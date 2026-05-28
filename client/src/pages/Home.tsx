import { useLocation } from 'wouter';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { ChevronRight, FileText, Users, BookOpen, CheckCircle2 } from 'lucide-react';

export default function Home() {
  const [, setLocation] = useLocation();

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-slate-50">
      {/* Header */}
      <header className="border-b border-slate-200 bg-white/80 backdrop-blur-sm sticky top-0 z-40">
        <div className="container mx-auto px-4 py-6 max-w-6xl">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 bg-gradient-to-br from-blue-600 to-blue-700 rounded-lg flex items-center justify-center text-white font-bold text-lg shadow-lg">
                M
              </div>
              <div>
                <h1 className="text-2xl font-bold text-slate-900">MediCiti College of Nursing</h1>
                <p className="text-sm text-slate-500">Admission Portal</p>
              </div>
            </div>
            <Button
              onClick={() => setLocation('/form')}
              className="gap-2 bg-blue-600 hover:bg-blue-700 shadow-lg"
            >
              Start Admission Form
              <ChevronRight className="w-4 h-4" />
            </Button>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="container mx-auto px-4 py-16 max-w-6xl">
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mb-4">
            Welcome to Your Nursing Admission Journey
          </h2>
          <p className="text-lg text-slate-600 max-w-2xl mx-auto">
            Complete your admission form efficiently with our modern, user-friendly portal. 
            All your information is securely stored and processed.
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          <Card className="border-slate-200 hover:shadow-lg transition-shadow">
            <CardHeader>
              <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center mb-3">
                <FileText className="w-6 h-6 text-blue-600" />
              </div>
              <CardTitle className="text-lg">Easy Form</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-slate-600">
                Intuitive step-by-step form with clear sections for all required information.
              </p>
            </CardContent>
          </Card>

          <Card className="border-slate-200 hover:shadow-lg transition-shadow">
            <CardHeader>
              <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center mb-3">
                <Users className="w-6 h-6 text-green-600" />
              </div>
              <CardTitle className="text-lg">Family Details</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-slate-600">
                Comprehensive sections for family information and socio-economic background.
              </p>
            </CardContent>
          </Card>

          <Card className="border-slate-200 hover:shadow-lg transition-shadow">
            <CardHeader>
              <div className="w-10 h-10 bg-purple-100 rounded-lg flex items-center justify-center mb-3">
                <BookOpen className="w-6 h-6 text-purple-600" />
              </div>
              <CardTitle className="text-lg">Academic Records</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-slate-600">
                Track your academic performance across all four years of B.Sc Nursing.
              </p>
            </CardContent>
          </Card>

          <Card className="border-slate-200 hover:shadow-lg transition-shadow">
            <CardHeader>
              <div className="w-10 h-10 bg-amber-100 rounded-lg flex items-center justify-center mb-3">
                <CheckCircle2 className="w-6 h-6 text-amber-600" />
              </div>
              <CardTitle className="text-lg">Secure & Verified</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-slate-600">
                Your data is encrypted and stored securely for admission processing.
              </p>
            </CardContent>
          </Card>
        </div>

        {/* CTA Section */}
        <div className="bg-gradient-to-r from-blue-600 to-blue-700 rounded-xl p-8 md:p-12 text-center text-white shadow-xl">
          <h3 className="text-3xl font-bold mb-4">Ready to Apply?</h3>
          <p className="text-blue-100 mb-8 max-w-2xl mx-auto">
            Begin your admission process now. The form takes approximately 15-20 minutes to complete.
          </p>
          <Button
            onClick={() => setLocation('/form')}
            size="lg"
            className="bg-white text-blue-600 hover:bg-blue-50 font-semibold"
          >
            Start Your Admission Form
            <ChevronRight className="w-5 h-5 ml-2" />
          </Button>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-slate-200 bg-slate-50 mt-16">
        <div className="container mx-auto px-4 py-8 max-w-6xl text-center text-slate-600 text-sm">
          <p>&copy; 2026 MediCiti College of Nursing. All rights reserved.</p>
          <p className="mt-2">For assistance, contact: admissions@mediciti.edu | +91-XXXX-XXXX-XX</p>
        </div>
      </footer>
    </div>
  );
}
