import Link from 'next/link'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'About Our Factory | Manufacturing Capacity & Quality Control',
  description: 'Modern packaging manufacturing facility in Pakistan. High-capacity press, rigorous quality control, export experience serving international brands. Not a broker—we are the factory.',
}

export default function About() {
  return (
    <>
      {/* Hero */}
      <section className="bg-gradient-to-br from-primary-50 to-white section-padding">
        <div className="container-custom">
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-6">
              About Our Factory
            </h1>
            <p className="text-xl text-gray-700">
              Modern manufacturing. Proven reliability. Factory-direct service for US brands.
            </p>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          <div className="max-w-4xl mx-auto">
            <div className="prose prose-lg max-w-none mb-12">
              <h2 className="text-3xl font-bold text-gray-900 mb-6">
                We Are the Factory, Not a Broker
              </h2>
              <p className="text-lg text-gray-700 mb-6">
                YAM Packaging operates a modern, high-capacity manufacturing facility in Pakistan. We're not a freelancer, not a broker, and not a small shop. We're a full-scale factory with the capacity and experience to serve international brands.
              </p>
              <p className="text-lg text-gray-700 mb-6">
                Our facility is equipped with state-of-the-art printing presses capable of handling large-volume orders while maintaining consistent quality. We've built our reputation on reliability, quality control, and transparent communication with US-based clients.
              </p>
            </div>

            {/* Manufacturing Capacity */}
            <section id="factory" className="mb-16">
              <h2 className="text-3xl font-bold text-gray-900 mb-8">Manufacturing Capacity</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
                <div className="bg-gray-50 p-6 rounded-lg">
                  <h3 className="text-xl font-semibold text-gray-900 mb-3">High-Capacity Press</h3>
                  <p className="text-gray-700">
                    Our modern printing press handles large-volume orders efficiently. We're not limited by small-batch constraints—we can scale to meet your production needs.
                  </p>
                </div>
                <div className="bg-gray-50 p-6 rounded-lg">
                  <h3 className="text-xl font-semibold text-gray-900 mb-3">Scalable Production</h3>
                  <p className="text-gray-700">
                    From 1,000-unit orders to 100,000+ unit runs, we have the capacity to handle your requirements. Our production lines are optimized for efficiency and quality.
                  </p>
                </div>
                <div className="bg-gray-50 p-6 rounded-lg">
                  <h3 className="text-xl font-semibold text-gray-900 mb-3">Full In-House Capabilities</h3>
                  <p className="text-gray-700">
                    Design, printing, die-cutting, finishing—all done in-house. This gives us better control over quality and timelines, and eliminates the delays that come with outsourcing.
                  </p>
                </div>
                <div className="bg-gray-50 p-6 rounded-lg">
                  <h3 className="text-xl font-semibold text-gray-900 mb-3">Modern Equipment</h3>
                  <p className="text-gray-700">
                    We invest in modern machinery and technology to ensure consistent quality and efficient production. Our equipment is regularly maintained and updated.
                  </p>
                </div>
              </div>
            </section>

            {/* Quality Control */}
            <section className="mb-16">
              <h2 className="text-3xl font-bold text-gray-900 mb-8">Quality Control</h2>
              <div className="bg-primary-50 p-8 rounded-lg mb-8">
                <p className="text-lg text-gray-700 mb-6">
                  Quality isn't optional—it's built into every step of our process. We understand that US brands have high standards, and we meet them consistently.
                </p>
                <ul className="space-y-4 text-gray-700">
                  <li className="flex items-start">
                    <svg className="w-6 h-6 text-primary-700 mt-1 mr-4 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                    </svg>
                    <div>
                      <strong className="text-gray-900">Pre-Production Inspection:</strong> Materials and specifications are verified before production begins.
                    </div>
                  </li>
                  <li className="flex items-start">
                    <svg className="w-6 h-6 text-primary-700 mt-1 mr-4 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                    </svg>
                    <div>
                      <strong className="text-gray-900">In-Process Quality Checks:</strong> Our team monitors production at every stage to catch issues early.
                    </div>
                  </li>
                  <li className="flex items-start">
                    <svg className="w-6 h-6 text-primary-700 mt-1 mr-4 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                    </svg>
                    <div>
                      <strong className="text-gray-900">Final Inspection:</strong> Every order undergoes a final quality check before packaging and shipping.
                    </div>
                  </li>
                  <li className="flex items-start">
                    <svg className="w-6 h-6 text-primary-700 mt-1 mr-4 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                    </svg>
                    <div>
                      <strong className="text-gray-900">Sample Approval Process:</strong> We provide samples for your approval before full production, ensuring you're satisfied with quality and specifications.
                    </div>
                  </li>
                </ul>
              </div>
            </section>

            {/* Export Experience */}
            <section className="mb-16">
              <h2 className="text-3xl font-bold text-gray-900 mb-8">Export Experience</h2>
              <div className="space-y-6 text-lg text-gray-700">
                <p>
                  We've been exporting to international markets, including the United States, for years. This experience means we understand:
                </p>
                <ul className="space-y-3 ml-6">
                  <li className="flex items-start">
                    <span className="text-primary-700 mr-3">•</span>
                    <span>International shipping requirements and documentation</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-primary-700 mr-3">•</span>
                    <span>US packaging regulations and compliance standards</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-primary-700 mr-3">•</span>
                    <span>Timeline expectations and communication preferences of US businesses</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-primary-700 mr-3">•</span>
                    <span>Quality standards expected by international brands</span>
                  </li>
                </ul>
                <p>
                  We've worked with brands similar to Adidas-level packaging requirements. We know what it takes to meet the standards of established international companies.
                </p>
              </div>
            </section>

            {/* Reliability & Scale */}
            <section className="mb-16 bg-gray-50 p-8 rounded-lg">
              <h2 className="text-3xl font-bold text-gray-900 mb-6">Reliability & Scale</h2>
              <div className="space-y-4 text-lg text-gray-700">
                <p>
                  When you work with YAM Packaging, you're working directly with the factory. This means:
                </p>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-6">
                  <div>
                    <h3 className="font-semibold text-gray-900 mb-2">No Middlemen</h3>
                    <p className="text-gray-700">Direct communication, faster decisions, better pricing.</p>
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900 mb-2">Consistent Quality</h3>
                    <p className="text-gray-700">Same factory, same standards, every order.</p>
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900 mb-2">Scalable Operations</h3>
                    <p className="text-gray-700">We can grow with your business needs.</p>
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900 mb-2">Dedicated Support</h3>
                    <p className="text-gray-700">Your account manager knows your project inside and out.</p>
                  </div>
                </div>
              </div>
            </section>

            {/* CTA */}
            <div className="text-center bg-primary-700 text-white p-8 rounded-lg">
              <h2 className="text-2xl font-bold mb-4">Ready to Work With a Reliable Factory?</h2>
              <p className="text-lg mb-6 text-primary-100">
                Get a quote and see why US brands choose us for their packaging needs.
              </p>
              <Link href="/quote" className="bg-white text-primary-700 px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors duration-200 inline-block">
                Request a Quote
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}

