import Link from 'next/link'

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300">
      <div className="container-custom section-padding">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div>
            <h3 className="text-white text-xl font-bold mb-4">YAM Packaging</h3>
            <p className="text-sm">
              Factory-direct custom printed packaging for US brands. Quality, reliability, better margins.
            </p>
          </div>
          
          <div>
            <h4 className="text-white font-semibold mb-4">Products</h4>
            <ul className="space-y-2 text-sm">
              <li><Link href="/products#medical" className="hover:text-white transition-colors">Medical & Glove Boxes</Link></li>
              <li><Link href="/products#food" className="hover:text-white transition-colors">Pizza & Food Boxes</Link></li>
              <li><Link href="/products#industrial" className="hover:text-white transition-colors">Industrial Packaging</Link></li>
              <li><Link href="/products#corrugated" className="hover:text-white transition-colors">Corrugated Boxes</Link></li>
            </ul>
          </div>
          
          <div>
            <h4 className="text-white font-semibold mb-4">Company</h4>
            <ul className="space-y-2 text-sm">
              <li><Link href="/about" className="hover:text-white transition-colors">About Us</Link></li>
              <li><Link href="/about#factory" className="hover:text-white transition-colors">Our Factory</Link></li>
              <li><Link href="/quote" className="hover:text-white transition-colors">Get a Quote</Link></li>
            </ul>
          </div>
          
          <div>
            <h4 className="text-white font-semibold mb-4">Contact</h4>
            <ul className="space-y-2 text-sm">
              <li>Email: info@yampackaging.com</li>
              <li>WhatsApp: +92 XXX XXXXXXX</li>
              <li>Response time: 24 hours</li>
            </ul>
          </div>
        </div>
        
        <div className="border-t border-gray-800 mt-8 pt-8 text-center text-sm">
          <p>&copy; {new Date().getFullYear()} YAM Packaging. All rights reserved.</p>
        </div>
      </div>
    </footer>
  )
}

