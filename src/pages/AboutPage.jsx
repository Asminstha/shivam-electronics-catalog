import { Helmet } from 'react-helmet-async';
import { Award, Users, Truck, Shield } from 'lucide-react';

export default function AboutPage() {
  const features = [
    {
      icon: Award,
      title: 'Quality Products',
      description: 'We source only the best products for our customers',
    },
    {
      icon: Users,
      title: 'Customer Support',
      description: '24/7 customer support via WhatsApp and phone',
    },
    {
      icon: Truck,
      title: 'Fast Delivery',
      description: 'Quick and reliable delivery across Nepal',
    },
    {
      icon: Shield,
      title: 'Secure Shopping',
      description: 'Your transactions and data are always protected',
    },
  ];

  return (
    <>
      <Helmet>
        <title>About Us - Shivam Electronics</title>
        <meta name="description" content="Learn about Shivam Electronics and our mission to provide quality products." />
      </Helmet>

      <main className="min-h-screen bg-white dark:bg-gray-950">
        {/* Hero Section */}
        <div className="bg-gradient-to-br from-blue-50 to-cyan-50 dark:from-gray-900 dark:to-gray-950 py-20">
          <div className="container-custom text-center">
            <h1 className="text-5xl font-bold text-gray-900 dark:text-white mb-6">
              About <span className="gradient-text">Shivam Electronics</span>
            </h1>
            <p className="text-xl text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
              Your trusted partner for quality electronics and home products since 2020
            </p>
          </div>
        </div>

        {/* Story Section */}
        <div className="section">
          <div className="container-custom">
            <div className="grid md:grid-cols-2 gap-12 items-center">
              <div>
                <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-6">
                  Our Story
                </h2>
                <p className="text-gray-600 dark:text-gray-300 mb-4 leading-relaxed">
                  Shivam Electronics was founded with a simple mission: to provide quality electronics and home products 
                  at affordable prices to families across Nepal.
                </p>
                <p className="text-gray-600 dark:text-gray-300 mb-4 leading-relaxed">
                  What started as a small local shop has grown into a trusted online platform serving thousands of 
                  happy customers. We believe in transparency, quality, and excellent customer service.
                </p>
                <p className="text-gray-600 dark:text-gray-300 leading-relaxed">
                  Today, we continue to expand our product range and improve our services to meet the needs of our 
                  growing customer base.
                </p>
              </div>
              <div className="bg-gradient-to-br from-blue-400 to-cyan-400 rounded-2xl h-96 shadow-2xl"></div>
            </div>
          </div>
        </div>

        {/* Features Section */}
        <div className="section bg-gray-50 dark:bg-gray-900">
          <div className="container-custom">
            <h2 className="text-3xl font-bold text-center text-gray-900 dark:text-white mb-12">
              Why Choose Us
            </h2>
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
              {features.map((feature, index) => {
                const Icon = feature.icon;
                return (
                  <div key={index} className="card text-center">
                    <div className="w-16 h-16 bg-blue-100 dark:bg-blue-900/30 rounded-full flex items-center justify-center mx-auto mb-4">
                      <Icon size={32} className="text-blue-600 dark:text-blue-400" />
                    </div>
                    <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">
                      {feature.title}
                    </h3>
                    <p className="text-gray-600 dark:text-gray-400">
                      {feature.description}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Stats Section */}
        <div className="section">
          <div className="container-custom">
            <div className="grid md:grid-cols-3 gap-8">
              <div className="text-center">
                <div className="text-5xl font-bold text-blue-600 dark:text-blue-400 mb-2">
                  500+
                </div>
                <p className="text-xl text-gray-600 dark:text-gray-300">Products Available</p>
              </div>
              <div className="text-center">
                <div className="text-5xl font-bold text-green-600 dark:text-green-400 mb-2">
                  10K+
                </div>
                <p className="text-xl text-gray-600 dark:text-gray-300">Happy Customers</p>
              </div>
              <div className="text-center">
                <div className="text-5xl font-bold text-purple-600 dark:text-purple-400 mb-2">
                  4.8★
                </div>
                <p className="text-xl text-gray-600 dark:text-gray-300">Average Rating</p>
              </div>
            </div>
          </div>
        </div>
      </main>
    </>
  );
}