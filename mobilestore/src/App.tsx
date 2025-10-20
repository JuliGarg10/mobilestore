import { Smartphone, ShoppingCart, Star, Zap, Shield, Truck } from 'lucide-react';
import { useState } from 'react';

interface Phone {
  id: number;
  name: string;
  brand: string;
  price: number;
  image: string;
  rating: number;
  specs: string[];
}

function App() {
  const [cart, setCart] = useState<number[]>([]);

  const phones: Phone[] = [
    {
      id: 1,
      name: "Galaxy S24 Ultra",
      brand: "Samsung",
      price: 1199,
      image: "https://images.pexels.com/photos/788946/pexels-photo-788946.jpeg?auto=compress&cs=tinysrgb&w=600",
      rating: 4.8,
      specs: ["200MP Camera", "5000mAh Battery", "S Pen Included"]
    },
    {
      id: 2,
      name: "iPhone 15 Pro Max",
      brand: "Apple",
      price: 1299,
      image: "https://images.pexels.com/photos/1092644/pexels-photo-1092644.jpeg?auto=compress&cs=tinysrgb&w=600",
      rating: 4.9,
      specs: ["A17 Pro Chip", "Titanium Design", "48MP Camera"]
    },
    {
      id: 3,
      name: "Pixel 8 Pro",
      brand: "Google",
      price: 999,
      image: "https://images.pexels.com/photos/699122/pexels-photo-699122.jpeg?auto=compress&cs=tinysrgb&w=600",
      rating: 4.7,
      specs: ["AI Photography", "Tensor G3", "7 Years Updates"]
    },
    {
      id: 4,
      name: "OnePlus 12",
      brand: "OnePlus",
      price: 799,
      image: "https://images.pexels.com/photos/3999787/pexels-photo-3999787.jpeg?auto=compress&cs=tinysrgb&w=600",
      rating: 4.6,
      specs: ["100W Fast Charge", "Hasselblad Camera", "120Hz Display"]
    },
    {
      id: 5,
      name: "Xiaomi 14 Pro",
      brand: "Xiaomi",
      price: 899,
      image: "https://images.pexels.com/photos/1092671/pexels-photo-1092671.jpeg?auto=compress&cs=tinysrgb&w=600",
      rating: 4.5,
      specs: ["Leica Optics", "120W HyperCharge", "Snapdragon 8 Gen 3"]
    },
    {
      id: 6,
      name: "Nothing Phone 2",
      brand: "Nothing",
      price: 699,
      image: "https://images.pexels.com/photos/1294515/pexels-photo-1294515.jpeg?auto=compress&cs=tinysrgb&w=600",
      rating: 4.4,
      specs: ["Glyph Interface", "Transparent Design", "50MP Dual Camera"]
    }
  ];

  const addToCart = (phoneId: number) => {
    setCart([...cart, phoneId]);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100">
      {/* Header */}
      <header className="bg-white shadow-sm sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Smartphone className="w-8 h-8 text-blue-600" />
              <h1 className="text-2xl font-bold text-slate-900">MobileStore</h1>
            </div>
            <button className="relative p-2 hover:bg-slate-100 rounded-full transition-colors">
              <ShoppingCart className="w-6 h-6 text-slate-700" />
              {cart.length > 0 && (
                <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs w-5 h-5 rounded-full flex items-center justify-center font-semibold">
                  {cart.length}
                </span>
              )}
            </button>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="bg-gradient-to-r from-blue-600 to-blue-800 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Los Mejores Smartphones al Mejor Precio
          </h2>
          <p className="text-xl text-blue-100 mb-8">
            Encuentra el teléfono perfecto para ti con las últimas tecnologías
          </p>
          <button className="bg-white text-blue-600 px-8 py-3 rounded-full font-semibold hover:bg-blue-50 transition-colors shadow-lg">
            Ver Ofertas
          </button>
        </div>
      </section>

      {/* Features */}
      <section className="py-12 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="flex flex-col items-center text-center">
              <Truck className="w-12 h-12 text-blue-600 mb-3" />
              <h3 className="font-semibold text-lg mb-2">Envío Gratis</h3>
              <p className="text-slate-600">En pedidos superiores a $500</p>
            </div>
            <div className="flex flex-col items-center text-center">
              <Shield className="w-12 h-12 text-blue-600 mb-3" />
              <h3 className="font-semibold text-lg mb-2">Garantía Oficial</h3>
              <p className="text-slate-600">Todos nuestros productos incluyen garantía</p>
            </div>
            <div className="flex flex-col items-center text-center">
              <Zap className="w-12 h-12 text-blue-600 mb-3" />
              <h3 className="font-semibold text-lg mb-2">Entrega Rápida</h3>
              <p className="text-slate-600">Recibe tu pedido en 24-48 horas</p>
            </div>
          </div>
        </div>
      </section>

      {/* Products Grid */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-slate-900 mb-8 text-center">
            Nuestros Productos Destacados
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {phones.map((phone) => (
              <div
                key={phone.id}
                className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-xl transition-all duration-300 hover:-translate-y-1"
              >
                <div className="relative h-64 overflow-hidden bg-slate-100">
                  <img
                    src={phone.image}
                    alt={phone.name}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute top-4 right-4 bg-blue-600 text-white px-3 py-1 rounded-full text-sm font-semibold">
                    {phone.brand}
                  </div>
                </div>

                <div className="p-6">
                  <h3 className="text-xl font-bold text-slate-900 mb-2">
                    {phone.name}
                  </h3>

                  <div className="flex items-center gap-1 mb-4">
                    {[...Array(5)].map((_, i) => (
                      <Star
                        key={i}
                        className={`w-4 h-4 ${
                          i < Math.floor(phone.rating)
                            ? 'fill-yellow-400 text-yellow-400'
                            : 'text-slate-300'
                        }`}
                      />
                    ))}
                    <span className="text-sm text-slate-600 ml-2">
                      ({phone.rating})
                    </span>
                  </div>

                  <ul className="space-y-2 mb-4">
                    {phone.specs.map((spec, index) => (
                      <li key={index} className="text-sm text-slate-600 flex items-center gap-2">
                        <div className="w-1.5 h-1.5 bg-blue-600 rounded-full"></div>
                        {spec}
                      </li>
                    ))}
                  </ul>

                  <div className="flex items-center justify-between mt-6 pt-6 border-t border-slate-200">
                    <div>
                      <p className="text-2xl font-bold text-slate-900">
                        ${phone.price}
                      </p>
                    </div>
                    <button
                      onClick={() => addToCart(phone.id)}
                      className="bg-blue-600 text-white px-6 py-2 rounded-full font-semibold hover:bg-blue-700 transition-colors shadow-md hover:shadow-lg"
                    >
                      Añadir
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-slate-900 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="flex items-center justify-center gap-2 mb-4">
            <Smartphone className="w-6 h-6" />
            <span className="text-xl font-bold">MobileStore</span>
          </div>
          <p className="text-slate-400">
            Tu tienda de confianza para smartphones de última generación
          </p>
          <p className="text-slate-500 text-sm mt-4">
            © 2025 MobileStore. Todos los derechos reservados.
          </p>
        </div>
      </footer>
    </div>
  );
}

export default App;
