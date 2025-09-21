import React, { useState, useEffect } from 'react';
import { useAuth } from '../../contexts/AuthContext';
import { FileText, Calendar, ExternalLink, User } from 'lucide-react';

interface Form {
  _id: string;
  title: string;
  description: string;
  link: string;
  eventDate: string;
  createdBy: {
    name: string;
  };
  createdAt: string;
}

const Forms: React.FC = () => {
  const [forms, setForms] = useState<Form[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState('');

  const { token } = useAuth();
  const API_BASE_URL = 'http://localhost:5000/api';

  useEffect(() => {
    fetchForms();
  }, []);

  const fetchForms = async () => {
    try {
      setIsLoading(true);
      const response = await fetch(`${API_BASE_URL}/forms`, {
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json',
        },
      });

      const data = await response.json();
      if (response.ok && data.success) {
        setForms(data.forms);
      } else {
        setError(data.message || 'Failed to fetch forms');
      }
    } catch (err) {
      console.error('Fetch forms error:', err);
      setError('Failed to load forms');
    } finally {
      setIsLoading(false);
    }
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-IN', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  const isEventUpcoming = (eventDate: string) => {
    return new Date(eventDate) > new Date();
  };

  const isEventToday = (eventDate: string) => {
    const today = new Date();
    const event = new Date(eventDate);
    return today.toDateString() === event.toDateString();
  };

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-green-600"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center space-x-3 mb-4">
            <FileText className="h-8 w-8 text-green-600" />
            <h1 className="text-3xl font-bold text-gray-900">Event Forms</h1>
          </div>
          <p className="text-gray-600">
            Register for upcoming blood donation events and camps
          </p>
        </div>

        {error && (
          <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-md">
            <p className="text-red-700">{error}</p>
          </div>
        )}

        {/* Forms Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {forms.map((form) => (
            <div key={form._id} className="bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow">
              <div className="p-6">
                {/* Header */}
                <div className="flex items-start justify-between mb-4">
                  <div className="flex-1">
                    <h2 className="text-xl font-semibold text-gray-900 mb-2">{form.title}</h2>
                    {form.description && (
                      <p className="text-gray-600 mb-3">{form.description}</p>
                    )}
                  </div>
                  {isEventToday(form.eventDate) && (
                    <span className="inline-flex items-center px-2 py-1 text-xs font-medium rounded-full bg-red-100 text-red-800">
                      Today
                    </span>
                  )}
                  {!isEventToday(form.eventDate) && isEventUpcoming(form.eventDate) && (
                    <span className="inline-flex items-center px-2 py-1 text-xs font-medium rounded-full bg-green-100 text-green-800">
                      Upcoming
                    </span>
                  )}
                  {!isEventUpcoming(form.eventDate) && !isEventToday(form.eventDate) && (
                    <span className="inline-flex items-center px-2 py-1 text-xs font-medium rounded-full bg-gray-100 text-gray-800">
                      Past Event
                    </span>
                  )}
                </div>

                {/* Event Date */}
                <div className="flex items-center space-x-2 mb-4">
                  <Calendar className="h-4 w-4 text-gray-400" />
                  <span className="text-sm text-gray-600">
                    Event Date: <span className="font-medium">{formatDate(form.eventDate)}</span>
                  </span>
                </div>

                {/* Action Button */}
                <div className="mb-4">
                  <a
                    href={form.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`inline-flex items-center space-x-2 px-4 py-2 rounded-md text-sm font-medium transition-colors ${
                      isEventUpcoming(form.eventDate) || isEventToday(form.eventDate)
                        ? 'bg-green-600 hover:bg-green-700 text-white'
                        : 'bg-gray-300 text-gray-500 cursor-not-allowed'
                    }`}
                    onClick={(e) => {
                      if (!isEventUpcoming(form.eventDate) && !isEventToday(form.eventDate)) {
                        e.preventDefault();
                      }
                    }}
                  >
                    <ExternalLink className="h-4 w-4" />
                    <span>
                      {isEventUpcoming(form.eventDate) || isEventToday(form.eventDate)
                        ? 'Register Now'
                        : 'Registration Closed'
                      }
                    </span>
                  </a>
                </div>

                {/* Footer */}
                <div className="flex items-center justify-between text-sm text-gray-500 border-t pt-4">
                  <div className="flex items-center space-x-1">
                    <User className="h-4 w-4" />
                    <span>Created by {form.createdBy.name}</span>
                  </div>
                  <div className="text-xs text-gray-400">
                    {formatDate(form.createdAt)}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Empty State */}
        {forms.length === 0 && !isLoading && (
          <div className="text-center py-12">
            <FileText className="mx-auto h-12 w-12 text-gray-400" />
            <h3 className="mt-2 text-sm font-medium text-gray-900">No forms available</h3>
            <p className="mt-1 text-sm text-gray-500">
              Check back later for upcoming event registration forms.
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Forms;