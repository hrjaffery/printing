import Link from 'next/link'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Custom Packaging Products & Solutions | Medical, Food, Industrial Boxes',
  description: 'Custom printed boxes for medical gloves, pizza boxes, food packaging, industrial products, and corrugated boxes. Full-color printing, custom sizes, and finishing options.',
}

export default function Products() {
  return (
    <>
      {/* Hero */}
      <section className="bg-gradient-to-br from-primary-50 to-white section-padding">
        <div className="container-custom">
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-6">
              Packaging Solutions
            </h1>
            <p className="text-xl text-gray-700">
              Custom printed boxes for every industry. Quality materials, professional printing, reliable delivery.
            </p>
          </div>
        </div>
      </section>

      {/* Medical & Glove Boxes */}
      <section id="medical" className="section-padding bg-white">
        <div className="container-custom">
          <div className="max-w-6xl mx-auto">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-16">
              <div>
                <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-6">
                  Medical & Glove Boxes
                </h2>
                <p className="text-lg text-gray-700 mb-6">
                  Custom printed boxes designed for medical gloves, PPE, and healthcare products. We understand the requirements for medical packaging and can provide FDA-compliant materials when needed.
                </p>
                
                <div className="mb-6">
                  <h3 className="text-xl font-semibold text-gray-900 mb-3">Use Cases</h3>
                  <ul className="space-y-2 text-gray-700">
                    <li className="flex items-start">
                      <svg className="w-5 h-5 text-primary-700 mt-1 mr-3 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                      </svg>
                      Medical gloves (nitrile, latex, vinyl)
                    </li>
                    <li className="flex items-start">
                      <svg className="w-5 h-5 text-primary-700 mt-1 mr-3 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                      </svg>
                      Personal protective equipment (PPE)
                    </li>
                    <li className="flex items-start">
                      <svg className="w-5 h-5 text-primary-700 mt-1 mr-3 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                      </svg>
                      Healthcare product packaging
                    </li>
                    <li className="flex items-start">
                      <svg className="w-5 h-5 text-primary-700 mt-1 mr-3 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                      </svg>
                      Medical device packaging
                    </li>
                  </ul>
                </div>

                <div className="mb-6">
                  <h3 className="text-xl font-semibold text-gray-900 mb-3">Printing Options</h3>
                  <p className="text-gray-700 mb-3">
                    Full-color offset printing, custom branding, barcode printing, and variable data printing available.
                  </p>
                </div>

                <div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-3">Finishes</h3>
                  <div className="flex flex-wrap gap-2">
                    <span className="px-3 py-1 bg-gray-100 text-gray-700 rounded-full text-sm">UV Coating</span>
                    <span className="px-3 py-1 bg-gray-100 text-gray-700 rounded-full text-sm">Matte Finish</span>
                    <span className="px-3 py-1 bg-gray-100 text-gray-700 rounded-full text-sm">Gloss Finish</span>
                    <span className="px-3 py-1 bg-gray-100 text-gray-700 rounded-full text-sm">Lamination</span>
                  </div>
                </div>
              </div>
              <div className="bg-gray-100 rounded-lg h-96 flex items-center justify-center">
                <span className="text-gray-400">Product Image Placeholder</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Pizza & Food Boxes */}
      <section id="food" className="section-padding bg-gray-50">
        <div className="container-custom">
          <div className="max-w-6xl mx-auto">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-16">
              <div className="order-2 lg:order-1 bg-gray-100 rounded-lg h-96 flex items-center justify-center">
                <span className="text-gray-400">Product Image Placeholder</span>
              </div>
              <div className="order-1 lg:order-2">
                <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-6">
                  Pizza & Food Boxes
                </h2>
                <p className="text-lg text-gray-700 mb-6">
                  Custom printed pizza boxes and food packaging that protect your product while showcasing your brand. Grease-resistant options available for food service applications.
                </p>
                
                <div className="mb-6">
                  <h3 className="text-xl font-semibold text-gray-900 mb-3">Use Cases</h3>
                  <ul className="space-y-2 text-gray-700">
                    <li className="flex items-start">
                      <svg className="w-5 h-5 text-primary-700 mt-1 mr-3 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                      </svg>
                      Pizza boxes (various sizes)
                    </li>
                    <li className="flex items-start">
                      <svg className="w-5 h-5 text-primary-700 mt-1 mr-3 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                      </svg>
                      Takeout containers
                    </li>
                    <li className="flex items-start">
                      <svg className="w-5 h-5 text-primary-700 mt-1 mr-3 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                      </svg>
                      Bakery boxes
                    </li>
                    <li className="flex items-start">
                      <svg className="w-5 h-5 text-primary-700 mt-1 mr-3 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                      </svg>
                      Food service packaging
                    </li>
                  </ul>
                </div>

                <div className="mb-6">
                  <h3 className="text-xl font-semibold text-gray-900 mb-3">Printing Options</h3>
                  <p className="text-gray-700 mb-3">
                    Full-color printing, custom logos, promotional messaging, and QR codes for digital menus or loyalty programs.
                  </p>
                </div>

                <div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-3">Finishes</h3>
                  <div className="flex flex-wrap gap-2">
                    <span className="px-3 py-1 bg-gray-100 text-gray-700 rounded-full text-sm">Grease-Resistant</span>
                    <span className="px-3 py-1 bg-gray-100 text-gray-700 rounded-full text-sm">Food-Safe Inks</span>
                    <span className="px-3 py-1 bg-gray-100 text-gray-700 rounded-full text-sm">Custom Ventilation</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Industrial Packaging */}
      <section id="industrial" className="section-padding bg-white">
        <div className="container-custom">
          <div className="max-w-6xl mx-auto">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-16">
              <div>
                <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-6">
                  Industrial Packaging
                </h2>
                <p className="text-lg text-gray-700 mb-6">
                  Heavy-duty boxes designed for industrial products, machinery parts, and B2B shipments. Built to protect your products during transit and storage.
                </p>
                
                <div className="mb-6">
                  <h3 className="text-xl font-semibold text-gray-900 mb-3">Use Cases</h3>
                  <ul className="space-y-2 text-gray-700">
                    <li className="flex items-start">
                      <svg className="w-5 h-5 text-primary-700 mt-1 mr-3 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                      </svg>
                      Machinery parts packaging
                    </li>
                    <li className="flex items-start">
                      <svg className="w-5 h-5 text-primary-700 mt-1 mr-3 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                      </svg>
                      B2B product shipments
                    </li>
                    <li className="flex items-start">
                      <svg className="w-5 h-5 text-primary-700 mt-1 mr-3 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                      </svg>
                      Wholesale packaging
                    </li>
                    <li className="flex items-start">
                      <svg className="w-5 h-5 text-primary-700 mt-1 mr-3 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                      </svg>
                      Custom shipping boxes
                    </li>
                  </ul>
                </div>

                <div className="mb-6">
                  <h3 className="text-xl font-semibold text-gray-900 mb-3">Printing Options</h3>
                  <p className="text-gray-700 mb-3">
                    Branded packaging with company logos, product information, handling instructions, and barcodes.
                  </p>
                </div>

                <div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-3">Finishes</h3>
                  <div className="flex flex-wrap gap-2">
                    <span className="px-3 py-1 bg-gray-100 text-gray-700 rounded-full text-sm">Heavy-Duty Construction</span>
                    <span className="px-3 py-1 bg-gray-100 text-gray-700 rounded-full text-sm">Custom Reinforcements</span>
                    <span className="px-3 py-1 bg-gray-100 text-gray-700 rounded-full text-sm">Weather-Resistant</span>
                  </div>
                </div>
              </div>
              <div className="bg-gray-100 rounded-lg h-96 flex items-center justify-center">
                <span className="text-gray-400">Product Image Placeholder</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Corrugated Boxes */}
      <section id="corrugated" className="section-padding bg-gray-50">
        <div className="container-custom">
          <div className="max-w-6xl mx-auto">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <div className="order-2 lg:order-1 bg-gray-100 rounded-lg h-96 flex items-center justify-center">
                <span className="text-gray-400">Product Image Placeholder</span>
              </div>
              <div className="order-1 lg:order-2">
                <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-6">
                  Custom Corrugated Boxes
                </h2>
                <p className="text-lg text-gray-700 mb-6">
                  Rigid and corrugated boxes in any size. Full-color printing, custom die-cutting, and a wide range of finishing options. Perfect for retail, e-commerce, and B2B applications.
                </p>
                
                <div className="mb-6">
                  <h3 className="text-xl font-semibold text-gray-900 mb-3">Use Cases</h3>
                  <ul className="space-y-2 text-gray-700">
                    <li className="flex items-start">
                      <svg className="w-5 h-5 text-primary-700 mt-1 mr-3 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                      </svg>
                      E-commerce shipping boxes
                    </li>
                    <li className="flex items-start">
                      <svg className="w-5 h-5 text-primary-700 mt-1 mr-3 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                      </svg>
                      Retail product boxes
                    </li>
                    <li className="flex items-start">
                      <svg className="w-5 h-5 text-primary-700 mt-1 mr-3 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                      </svg>
                      Gift boxes
                    </li>
                    <li className="flex items-start">
                      <svg className="w-5 h-5 text-primary-700 mt-1 mr-3 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                      </svg>
                      Subscription box packaging
                    </li>
                  </ul>
                </div>

                <div className="mb-6">
                  <h3 className="text-xl font-semibold text-gray-900 mb-3">Printing Options</h3>
                  <p className="text-gray-700 mb-3">
                    Full-color offset printing, spot colors, custom graphics, and variable printing for personalization.
                  </p>
                </div>

                <div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-3">Finishes</h3>
                  <div className="flex flex-wrap gap-2">
                    <span className="px-3 py-1 bg-gray-100 text-gray-700 rounded-full text-sm">UV Coating</span>
                    <span className="px-3 py-1 bg-gray-100 text-gray-700 rounded-full text-sm">Matte/Gloss</span>
                    <span className="px-3 py-1 bg-gray-100 text-gray-700 rounded-full text-sm">Custom Die-Cut</span>
                    <span className="px-3 py-1 bg-gray-100 text-gray-700 rounded-full text-sm">Window Cutouts</span>
                    <span className="px-3 py-1 bg-gray-100 text-gray-700 rounded-full text-sm">Embossing</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section-padding bg-primary-700 text-white">
        <div className="container-custom">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-3xl sm:text-4xl font-bold mb-4">
              Ready to Get Started?
            </h2>
            <p className="text-xl mb-8 text-primary-100">
              Get a custom quote for your packaging needs. We respond within 24 hours.
            </p>
            <Link href="/quote" className="bg-white text-primary-700 px-8 py-4 rounded-lg font-semibold text-lg hover:bg-gray-100 transition-colors duration-200 inline-block shadow-lg">
              Request a Quote
            </Link>
          </div>
        </div>
      </section>
    </>
  )
}

