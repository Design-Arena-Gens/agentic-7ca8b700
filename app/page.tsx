'use client';

import { useState } from 'react';
import Image from 'next/image';

interface Product {
  id: string;
  name: string;
  category: string;
  description: string;
  image: string;
  featured?: boolean;
}

const products: Product[] = [
  {
    id: '1',
    name: 'Cánula de Guedel',
    category: 'Suministros de Traqueostomía',
    description: 'Cánula orofaríngea de diferentes tamaños y colores para manejo de vía aérea.',
    image: 'https://images.unsplash.com/photo-1584515933487-779824d29309?w=800&q=80',
    featured: true
  },
  {
    id: '2',
    name: 'Estetoscopio Riester',
    category: 'Equipos de Diagnóstico',
    description: 'Estetoscopio de alta precisión para auscultación cardíaca y pulmonar.',
    image: 'https://images.unsplash.com/photo-1584036561566-baf8f5f1b144?w=800&q=80',
    featured: true
  },
  {
    id: '3',
    name: 'Monitor de Presión Arterial OMRON',
    category: 'Equipos de Diagnóstico',
    description: 'Monitor digital automático de presión arterial con precisión clínica.',
    image: 'https://images.unsplash.com/photo-1615485290382-441e4d049cb5?w=800&q=80',
    featured: true
  },
  {
    id: '4',
    name: 'Bisturí Quirúrgico',
    category: 'Instrumentos Quirúrgicos',
    description: 'Bisturí desechable estéril con hoja de acero inoxidable.',
    image: 'https://images.unsplash.com/photo-1631549916768-4119b2e5f926?w=800&q=80'
  },
  {
    id: '5',
    name: 'Mesa de Exploración',
    category: 'Mobiliario Médico',
    description: 'Mesa de exploración clínica ajustable con tapicería antimicrobiana.',
    image: 'https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?w=800&q=80',
    featured: true
  },
  {
    id: '6',
    name: 'Otoscopio Diagnóstico',
    category: 'Equipos de Diagnóstico',
    description: 'Otoscopio con iluminación LED para examen del canal auditivo.',
    image: 'https://images.unsplash.com/photo-1581594549595-35f6edc7b762?w=800&q=80'
  },
  {
    id: '7',
    name: 'Pinzas Quirúrgicas',
    category: 'Instrumentos Quirúrgicos',
    description: 'Pinzas de acero inoxidable para procedimientos quirúrgicos de precisión.',
    image: 'https://images.unsplash.com/photo-1579154341394-0cfc89100e3b?w=800&q=80'
  },
  {
    id: '8',
    name: 'Equipo Electrocirugía SURTRON',
    category: 'Electromedicina',
    description: 'Unidad de electrocirugía monopolar y bipolar de alta frecuencia.',
    image: 'https://images.unsplash.com/photo-1581594693702-fbdc51b2763b?w=800&q=80',
    featured: true
  },
  {
    id: '9',
    name: 'Negatoscopio LED',
    category: 'Equipos de Diagnóstico',
    description: 'Visualizador de radiografías con iluminación LED uniforme.',
    image: 'https://images.unsplash.com/photo-1516549655169-df83a0774514?w=800&q=80'
  },
  {
    id: '10',
    name: 'Lámpara de Examen',
    category: 'Mobiliario Médico',
    description: 'Lámpara móvil con brazo articulado para procedimientos médicos.',
    image: 'https://images.unsplash.com/photo-1516549655169-df83a0774514?w=800&q=80'
  },
  {
    id: '11',
    name: 'Aspirador Médico',
    category: 'Equipos de Aspiración',
    description: 'Sistema de aspiración portátil para uso clínico y quirúrgico.',
    image: 'https://images.unsplash.com/photo-1583947581924-860bda6a26df?w=800&q=80'
  },
  {
    id: '12',
    name: 'Camilla de Exploración',
    category: 'Mobiliario Médico',
    description: 'Camilla ajustable con respaldo reclinable y reposapiés.',
    image: 'https://images.unsplash.com/photo-1519494140681-8f174e42d48a?w=800&q=80',
    featured: true
  },
  {
    id: '13',
    name: 'Oftalmoscopio',
    category: 'Equipos de Diagnóstico',
    description: 'Oftalmoscopio directo para examen del fondo de ojo.',
    image: 'https://images.unsplash.com/photo-1579684385127-1ef15d508118?w=800&q=80'
  },
  {
    id: '14',
    name: 'Biombo Hospitalario',
    category: 'Mobiliario Médico',
    description: 'Biombo plegable de 3 cuerpos para privacidad del paciente.',
    image: 'https://images.unsplash.com/photo-1530026405186-ed1f139313f8?w=800&q=80'
  },
  {
    id: '15',
    name: 'Kit de Instrumental Quirúrgico',
    category: 'Instrumentos Quirúrgicos',
    description: 'Set completo de instrumental básico para cirugía menor.',
    image: 'https://images.unsplash.com/photo-1582560475093-ba66accbc424?w=800&q=80',
    featured: true
  },
  {
    id: '16',
    name: 'Termómetro Digital',
    category: 'Equipos de Diagnóstico',
    description: 'Termómetro digital de lectura rápida con punta flexible.',
    image: 'https://images.unsplash.com/photo-1584515933487-779824d29309?w=800&q=80'
  },
  {
    id: '17',
    name: 'Taburete Médico Giratorio',
    category: 'Mobiliario Médico',
    description: 'Taburete ajustable en altura con ruedas y respaldo.',
    image: 'https://images.unsplash.com/photo-1598300056393-4aac492f4344?w=800&q=80'
  },
  {
    id: '18',
    name: 'Martillo de Reflejos',
    category: 'Equipos de Diagnóstico',
    description: 'Martillo neurológico para evaluación de reflejos tendinosos.',
    image: 'https://images.unsplash.com/photo-1579684453423-f84349ef60b0?w=800&q=80'
  }
];

const categories = [
  'Todos los Productos',
  'Equipos de Diagnóstico',
  'Instrumentos Quirúrgicos',
  'Mobiliario Médico',
  'Electromedicina',
  'Suministros de Traqueostomía',
  'Equipos de Aspiración'
];

export default function Home() {
  const [selectedCategory, setSelectedCategory] = useState('Todos los Productos');
  const [searchTerm, setSearchTerm] = useState('');

  const filteredProducts = products.filter(product => {
    const matchesCategory = selectedCategory === 'Todos los Productos' || product.category === selectedCategory;
    const matchesSearch = product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         product.description.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const featuredProducts = products.filter(p => p.featured);

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-slate-100">
      {/* Header */}
      <header className="bg-white border-b border-slate-200 sticky top-0 z-50 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-20">
            <div className="flex items-center space-x-3">
              <div className="w-12 h-12 bg-gradient-to-br from-blue-600 to-blue-800 rounded-xl flex items-center justify-center shadow-lg">
                <svg className="w-7 h-7 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                </svg>
              </div>
              <div>
                <h1 className="text-2xl font-bold text-slate-900 tracking-tight">ProMechi</h1>
                <p className="text-xs text-slate-500 font-medium">Equipamiento Médico Profesional</p>
              </div>
            </div>
            <nav className="hidden md:flex items-center space-x-8">
              <a href="#catalog" className="text-sm font-medium text-slate-700 hover:text-blue-600 transition-colors">Catálogo</a>
              <a href="#featured" className="text-sm font-medium text-slate-700 hover:text-blue-600 transition-colors">Destacados</a>
              <a href="#contact" className="text-sm font-medium text-slate-700 hover:text-blue-600 transition-colors">Contacto</a>
            </nav>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-blue-900 via-blue-800 to-slate-900 text-white overflow-hidden">
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxwYXRoIGQ9Ik0zNiAxOGMtMy4zMTQgMC02IDIuNjg2LTYgNnMyLjY4NiA2IDYgNiA2LTIuNjg2IDYtNi0yLjY4Ni02LTYtNk0yNCAzNmMtMy4zMTQgMC02IDIuNjg2LTYgNnMyLjY4NiA2IDYgNiA2LTIuNjg2IDYtNi0yLjY4Ni02LTYtNiIgc3Ryb2tlPSIjZmZmIiBzdHJva2Utd2lkdGg9IjAuNSIgb3BhY2l0eT0iMC4xIi8+PC9nPjwvc3ZnPg==')] opacity-10"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 relative">
          <div className="max-w-3xl">
            <h2 className="text-5xl md:text-6xl font-bold mb-6 leading-tight">
              Catálogo de Equipamiento<br />
              <span className="text-blue-300">Médico Profesional</span>
            </h2>
            <p className="text-xl text-blue-100 mb-8 leading-relaxed">
              Descubra nuestra amplia gama de equipos médicos de alta calidad para profesionales de la salud y centros médicos.
            </p>
            <div className="flex flex-wrap gap-4">
              <a href="#catalog" className="inline-flex items-center px-8 py-4 bg-white text-blue-900 rounded-xl font-semibold hover:bg-blue-50 transition-all transform hover:scale-105 shadow-xl">
                Ver Catálogo
                <svg className="ml-2 w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                </svg>
              </a>
              <a href="#contact" className="inline-flex items-center px-8 py-4 bg-blue-800 text-white rounded-xl font-semibold hover:bg-blue-700 transition-all border-2 border-blue-600">
                Contactar
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section id="featured" className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-slate-900 mb-4">Productos Destacados</h2>
            <div className="w-24 h-1 bg-gradient-to-r from-blue-600 to-blue-400 mx-auto rounded-full"></div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {featuredProducts.map((product) => (
              <div key={product.id} className="group bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 border border-slate-100">
                <div className="relative h-64 bg-gradient-to-br from-slate-100 to-slate-200 overflow-hidden">
                  <div className="absolute top-4 right-4 z-10">
                    <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold bg-yellow-400 text-yellow-900 shadow-lg">
                      <svg className="w-3 h-3 mr-1" fill="currentColor" viewBox="0 0 20 20">
                        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                      </svg>
                      Destacado
                    </span>
                  </div>
                  <Image
                    src={product.image}
                    alt={product.name}
                    fill
                    className="object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                </div>
                <div className="p-6">
                  <div className="text-xs font-semibold text-blue-600 mb-2 uppercase tracking-wide">{product.category}</div>
                  <h3 className="text-xl font-bold text-slate-900 mb-2 group-hover:text-blue-600 transition-colors">{product.name}</h3>
                  <p className="text-slate-600 text-sm leading-relaxed">{product.description}</p>
                  <button className="mt-4 w-full bg-gradient-to-r from-blue-600 to-blue-700 text-white py-3 rounded-xl font-semibold hover:from-blue-700 hover:to-blue-800 transition-all shadow-md hover:shadow-lg">
                    Solicitar Información
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Main Catalog */}
      <section id="catalog" className="py-16 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-slate-900 mb-4">Catálogo Completo</h2>
            <div className="w-24 h-1 bg-gradient-to-r from-blue-600 to-blue-400 mx-auto rounded-full mb-6"></div>
            <p className="text-lg text-slate-600 max-w-2xl mx-auto">
              Explore nuestra completa selección de equipos médicos organizados por categoría
            </p>
          </div>

          {/* Search and Filters */}
          <div className="mb-10 bg-white rounded-2xl shadow-lg p-8 border border-slate-200">
            <div className="mb-6">
              <div className="relative">
                <input
                  type="text"
                  placeholder="Buscar productos..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full px-6 py-4 pl-14 border-2 border-slate-200 rounded-xl focus:outline-none focus:border-blue-500 text-lg transition-colors"
                />
                <svg className="absolute left-5 top-1/2 transform -translate-y-1/2 w-6 h-6 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
              </div>
            </div>
            <div className="flex flex-wrap gap-3">
              {categories.map((category) => (
                <button
                  key={category}
                  onClick={() => setSelectedCategory(category)}
                  className={`px-6 py-3 rounded-xl font-semibold transition-all ${
                    selectedCategory === category
                      ? 'bg-gradient-to-r from-blue-600 to-blue-700 text-white shadow-lg scale-105'
                      : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                  }`}
                >
                  {category}
                </button>
              ))}
            </div>
          </div>

          {/* Products Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filteredProducts.map((product) => (
              <div key={product.id} className="group bg-white rounded-xl overflow-hidden shadow-md hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1 border border-slate-100">
                <div className="relative h-48 bg-gradient-to-br from-slate-100 to-slate-200 overflow-hidden">
                  <Image
                    src={product.image}
                    alt={product.name}
                    fill
                    className="object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                </div>
                <div className="p-5">
                  <div className="text-xs font-semibold text-blue-600 mb-1 uppercase tracking-wide">{product.category}</div>
                  <h3 className="text-lg font-bold text-slate-900 mb-2 group-hover:text-blue-600 transition-colors line-clamp-2">{product.name}</h3>
                  <p className="text-slate-600 text-sm leading-relaxed line-clamp-2 mb-4">{product.description}</p>
                  <button className="w-full bg-slate-900 text-white py-2.5 rounded-lg font-semibold hover:bg-blue-600 transition-all text-sm">
                    Ver Detalles
                  </button>
                </div>
              </div>
            ))}
          </div>

          {filteredProducts.length === 0 && (
            <div className="text-center py-16">
              <svg className="w-24 h-24 text-slate-300 mx-auto mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              <p className="text-xl text-slate-500 font-medium">No se encontraron productos</p>
              <p className="text-slate-400 mt-2">Intenta con otros términos de búsqueda o categoría</p>
            </div>
          )}
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-16 bg-gradient-to-br from-slate-900 via-blue-900 to-slate-900 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-4xl font-bold mb-6">¿Necesita más información?</h2>
            <p className="text-xl text-blue-100 mb-8 leading-relaxed">
              Nuestro equipo de especialistas está listo para ayudarle a encontrar el equipamiento médico perfecto para sus necesidades.
            </p>
            <div className="grid md:grid-cols-3 gap-6 mb-10">
              <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6 border border-white/20">
                <svg className="w-10 h-10 text-blue-300 mx-auto mb-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
                <h3 className="font-semibold mb-2">Email</h3>
                <p className="text-blue-200 text-sm">info@promechi.com</p>
              </div>
              <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6 border border-white/20">
                <svg className="w-10 h-10 text-blue-300 mx-auto mb-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                </svg>
                <h3 className="font-semibold mb-2">Teléfono</h3>
                <p className="text-blue-200 text-sm">+56 2 XXXX XXXX</p>
              </div>
              <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6 border border-white/20">
                <svg className="w-10 h-10 text-blue-300 mx-auto mb-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
                <h3 className="font-semibold mb-2">Ubicación</h3>
                <p className="text-blue-200 text-sm">Chile</p>
              </div>
            </div>
            <a href="https://www.promechi.com/tienda" target="_blank" rel="noopener noreferrer" className="inline-flex items-center px-8 py-4 bg-white text-blue-900 rounded-xl font-semibold hover:bg-blue-50 transition-all transform hover:scale-105 shadow-xl">
              Visitar Tienda Online
              <svg className="ml-2 w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
              </svg>
            </a>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-slate-900 text-slate-400 py-12 border-t border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-4 gap-8 mb-8">
            <div>
              <h3 className="text-white font-bold text-lg mb-4">ProMechi</h3>
              <p className="text-sm leading-relaxed">Equipamiento médico profesional de alta calidad para el sector salud.</p>
            </div>
            <div>
              <h4 className="text-white font-semibold mb-4">Productos</h4>
              <ul className="space-y-2 text-sm">
                <li><a href="#" className="hover:text-blue-400 transition-colors">Diagnóstico</a></li>
                <li><a href="#" className="hover:text-blue-400 transition-colors">Quirúrgico</a></li>
                <li><a href="#" className="hover:text-blue-400 transition-colors">Mobiliario</a></li>
                <li><a href="#" className="hover:text-blue-400 transition-colors">Electromedicina</a></li>
              </ul>
            </div>
            <div>
              <h4 className="text-white font-semibold mb-4">Empresa</h4>
              <ul className="space-y-2 text-sm">
                <li><a href="#" className="hover:text-blue-400 transition-colors">Nosotros</a></li>
                <li><a href="#" className="hover:text-blue-400 transition-colors">Servicios</a></li>
                <li><a href="#" className="hover:text-blue-400 transition-colors">Garantías</a></li>
                <li><a href="#" className="hover:text-blue-400 transition-colors">Soporte</a></li>
              </ul>
            </div>
            <div>
              <h4 className="text-white font-semibold mb-4">Legal</h4>
              <ul className="space-y-2 text-sm">
                <li><a href="#" className="hover:text-blue-400 transition-colors">Términos</a></li>
                <li><a href="#" className="hover:text-blue-400 transition-colors">Privacidad</a></li>
                <li><a href="#" className="hover:text-blue-400 transition-colors">Cookies</a></li>
                <li><a href="#" className="hover:text-blue-400 transition-colors">Contacto</a></li>
              </ul>
            </div>
          </div>
          <div className="border-t border-slate-800 pt-8 text-center text-sm">
            <p>&copy; 2025 ProMechi. Todos los derechos reservados.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
