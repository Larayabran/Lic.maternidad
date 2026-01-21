import React, { useState, useEffect, useCallback } from 'react';
import { 
  ChevronLeft, 
  ChevronRight, 
  Heart, 
  Calendar, 
  CreditCard, 
  Baby, 
  Stethoscope, 
  Briefcase, 
  Info,
  Camera,
  Gift,
  FileText,
  Clock,
  Umbrella
} from 'lucide-react';
import { SlideData } from './types';

// Components
const ProgressBar: React.FC<{ current: number; total: number }> = ({ current, total }) => (
  <div className="fixed top-0 left-0 w-full h-1 bg-gray-100 z-50">
    <div 
      className="h-full bg-teal-500 transition-all duration-500 ease-out"
      style={{ width: `${((current + 1) / total) * 100}%` }}
    />
  </div>
);

const Navigation: React.FC<{ 
  onPrev: () => void; 
  onNext: () => void; 
  isFirst: boolean; 
  isLast: boolean; 
 }> = ({ onPrev, onNext, isFirst, isLast }) => (
  <div className="fixed bottom-8 right-8 flex gap-4 z-40">
    <button
      onClick={onPrev}
      disabled={isFirst}
      className={`p-3 rounded-full border transition-all ${
        isFirst 
          ? 'opacity-30 cursor-not-allowed border-gray-200' 
          : 'bg-white border-gray-200 hover:border-teal-500 text-gray-600 hover:text-teal-600 shadow-sm'
      }`}
    >
      <ChevronLeft size={24} />
    </button>
    <button
      onClick={onNext}
      disabled={isLast}
      className={`p-3 rounded-full transition-all flex items-center gap-2 ${
        isLast 
          ? 'bg-gray-100 text-gray-400 cursor-not-allowed' 
          : 'bg-teal-600 text-white hover:bg-teal-700 shadow-lg'
      }`}
    >
      {isLast ? <Heart size={20} fill="white" /> : <ChevronRight size={24} />}
    </button>
  </div>
);

const App: React.FC = () => {
  const [currentSlide, setCurrentSlide] = useState(0);

  const slides: SlideData[] = [
    {
      id: 'welcome',
      title: '¡Se acerca el nacimiento de tu bebé! Información que tenés que saber',
      subtitle: 'Queremos acompañarte en esta nueva etapa',
      icon: <Heart className="text-pink-500 animate-pulse" size={48} />,
      content: (
        <div className="space-y-8 max-w-3xl">
          <p className="text-xl text-gray-700 leading-relaxed font-light">
            En <strong>fyo</strong> nos pone muy felices que tu familia crezca. Esta guía es para contarte cómo nos vamos a organizar y qué beneficios tenés para disfrutar al máximo este momento con tu bebé.
          </p>
          <div className="bg-teal-50 border-l-4 border-teal-500 p-6 rounded-r-2xl space-y-4 shadow-sm">
            <h4 className="text-xs font-bold text-teal-700 uppercase tracking-widest">Nuestro Objetivo</h4>
            <div className="space-y-2">
              <p className="text-teal-900 font-medium">
                Acompañarte en la conformación de tu grupo familiar primario.
              </p>
              <p className="text-teal-900 font-medium">
                Brindarte la posibilidad de que puedas estar presente los primeros meses junto a tu hijo/a.
              </p>
            </div>
          </div>
        </div>
      )
    },
    {
      id: 'license',
      title: 'Tu Licencia',
      subtitle: '¿Cuándo empezás el descanso?',
      icon: <Calendar className="text-teal-600" size={48} />,
      content: (
        <div className="space-y-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-white p-8 rounded-3xl border border-gray-100 shadow-sm">
              <h3 className="text-sm font-bold uppercase tracking-widest text-teal-600 mb-4">Flexibilidad total</h3>
              <p className="text-gray-700 leading-relaxed mb-4">
                Por ley tenés <strong>90 días</strong>. Podés elegir trabajar <strong>hasta 10 días antes</strong> de la fecha de parto.
              </p>
              <div className="text-xs text-gray-500 italic">
                * Solo necesitamos el certificado médico que confirme la fecha.
              </div>
            </div>
            <div className="bg-white p-8 rounded-3xl border border-gray-100 shadow-sm flex items-center justify-center">
               <div className="text-center">
                  <div className="text-5xl font-black text-gray-900">90</div>
                  <div className="text-sm text-gray-400 font-bold uppercase tracking-widest">Días totales</div>
               </div>
            </div>
          </div>
        </div>
      )
    },
    {
      id: 'payment',
      title: 'Liquidación: ¿Cómo vas a cobrar?',
      subtitle: 'El pago a través de ANSES',
      icon: <CreditCard className="text-blue-600" size={48} />,
      content: (
        <div className="space-y-6">
          <p className="text-gray-700 text-lg leading-relaxed">
            Cuando arranca tu licencia, <strong>nosotros dejamos de abonarte el sueldo</strong> y empezás a cobrar la asignación por maternidad por ANSES.
          </p>
          <div className="grid gap-4">
            <div className="p-5 bg-blue-50 border border-blue-100 rounded-2xl">
              <h4 className="font-bold text-blue-900 text-sm mb-2">A tener en cuenta:</h4>
              <ul className="text-sm text-blue-800 space-y-2">
                <li>• El monto que depositan es <strong>sueldo bruto</strong>.</li>
                <li>• Hacen un <strong>promedio de tus últimas 3 liquidaciones</strong>.</li>
                <li>• La liquidación no será exacta e irán ajustando mes a mes.</li>
              </ul>
            </div>
            <div className="flex gap-4 p-5 bg-orange-50 border border-orange-100 rounded-2xl">
              <Info className="text-orange-500 shrink-0" size={24} />
              <div>
                <p className="text-sm text-orange-900 font-bold">¡Es muy importante!</p>
                <p className="text-sm text-orange-800 leading-relaxed">
                  En cuanto puedas, informanos lo que te van depositando. Así podemos controlarlo y ayudarte a reclamar a tiempo si algo no está correcto.
                </p>
              </div>
            </div>
          </div>
        </div>
      )
    },
    {
      id: 'birth',
      title: '¡Llegó el gran día!',
      subtitle: 'Queremos conocer al nuevo integrante',
      icon: <Baby className="text-pink-500" size={48} />,
      content: (
        <div className="space-y-6">
          <div className="bg-white p-8 rounded-3xl border border-gray-100 shadow-sm text-center space-y-6">
            <p className="text-gray-700 text-lg">Cuando nazca, esperamos ansiosos:</p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="p-4 bg-gray-50 rounded-2xl">
                 <Camera className="mx-auto mb-2 text-teal-500" />
                 <span className="text-sm font-bold text-gray-700 uppercase">Una fotito</span>
              </div>
              <div className="p-4 bg-gray-50 rounded-2xl">
                 <Calendar className="mx-auto mb-2 text-teal-500" />
                 <span className="text-sm font-bold text-gray-700 uppercase">Fecha y peso</span>
              </div>
              <div className="p-4 bg-gray-50 rounded-2xl">
                 <FileText className="mx-auto mb-2 text-teal-500" />
                 <span className="text-sm font-bold text-gray-700 uppercase">Certificado de nacido vivo</span>
              </div>
            </div>
            <p className="text-gray-600 text-sm italic">
              ¡Esto lo vamos a compartir en <strong>Planeta fyo</strong> para que todo el equipo se sume a la alegría! 😊
            </p>
          </div>
        </div>
      )
    },
    {
      id: 'health',
      title: 'Obra Social: El alta del bebé',
      subtitle: 'Tu cobertura con Swiss Medical',
      icon: <Stethoscope className="text-red-500" size={48} />,
      content: (
        <div className="space-y-6">
          <div className="bg-white p-8 rounded-3xl border border-gray-100 shadow-sm space-y-6">
            <div className="flex items-start gap-4">
               <div className="w-10 h-10 rounded-full bg-red-100 text-red-600 flex items-center justify-center shrink-0 font-bold">1</div>
               <div>
                  <h4 className="font-bold text-gray-900">Primer mes</h4>
                  <p className="text-gray-600 text-sm">Tu bebé se atiende directamente con tu credencial de Swiss Medical.</p>
               </div>
            </div>
            <div className="flex items-start gap-4">
               <div className="w-10 h-10 rounded-full bg-red-100 text-red-600 flex items-center justify-center shrink-0 font-bold">2</div>
               <div>
                  <h4 className="font-bold text-gray-900">Una vez cumplido el mes</h4>
                  <p className="text-gray-600 text-sm mb-3">Tenemos que darlo de alta. Para eso necesitamos:</p>
                  <div className="flex gap-4">
                    <span className="px-3 py-1 bg-red-50 text-red-700 text-xs font-bold rounded-full">PARTIDA DE NACIMIENTO</span>
                    <span className="px-3 py-1 bg-red-50 text-red-700 text-xs font-bold rounded-full">CONSTANCIA DE CUIL</span>
                  </div>
               </div>
            </div>
            <p className="text-xs text-gray-400 italic mt-4 border-t pt-4">
              Por favor, hacé este trámite con tiempo para que no quede sin cobertura.
            </p>
          </div>
        </div>
      )
    },
    {
      id: 'gifts',
      title: '¡Tenemos regalos para el bebé!',
      subtitle: 'Queremos celebrar este momento con vos',
      icon: <Gift className="text-purple-500" size={48} />,
      content: (
        <div className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-white p-8 rounded-3xl border border-purple-100 shadow-sm flex flex-col items-center text-center space-y-4">
              <div className="w-16 h-16 bg-purple-50 rounded-full flex items-center justify-center">
                <Stethoscope className="text-purple-500" size={32} />
              </div>
              <h4 className="font-bold text-gray-900">Presente de Swiss Medical</h4>
              <p className="text-sm text-gray-600 leading-relaxed">
                Swiss Medical se pondrá en contacto con vos para coordinar la entrega de un <strong>regalo de bienvenida</strong> para tu bebé.
              </p>
            </div>
            <div className="bg-white p-8 rounded-3xl border border-teal-100 shadow-sm flex flex-col items-center text-center space-y-4">
              <div className="w-16 h-16 bg-teal-50 rounded-full flex items-center justify-center">
                <CreditCard className="text-teal-500" size={32} />
              </div>
              <h4 className="font-bold text-gray-900">Gift Card fyo</h4>
              <p className="text-sm text-gray-600 leading-relaxed">
                ¡Te entregamos una <strong>GIFT CARD</strong> para que elijas lo que más necesites en esta etapa tan especial!
              </p>
            </div>
          </div>
        </div>
      )
    },
    {
      id: 'return',
      title: 'Regreso a la oficina',
      subtitle: 'Beneficios pensados para vos',
      icon: <Briefcase className="text-indigo-600" size={48} />,
      content: (
        <div className="space-y-6">
          <p className="text-gray-700">¡Si bien falta mucho! Te contamos las alternativas que tenés una vez que termine la licencia:</p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="p-6 bg-indigo-50 rounded-2xl flex flex-col justify-between">
              <div>
                <h4 className="font-bold text-indigo-900 mb-2">Pausas por Lactancia</h4>
                <p className="text-xs text-indigo-800 leading-relaxed">
                  Hasta que tu bebé cumpla 1 año, tenés 2 descansos de 30 min por día. Podés unificarlos para entrar 1h más tarde o salir 1h antes.
                </p>
              </div>
            </div>
            <div className="p-6 bg-teal-50 rounded-2xl flex flex-col justify-between border-2 border-teal-200 shadow-md">
              <div>
                <h4 className="font-bold text-teal-900 mb-2 uppercase tracking-tighter">SOFT LANDING</h4>
                <p className="text-xs text-teal-800 leading-relaxed">
                  Hasta que tu bebé cumpla 1 año, podés reducir tu jornada (novación) o usar tus vacaciones pendientes para trabajar menos horas sin tocar tu sueldo. 
                </p>
              </div>
            </div>
            <div className="p-6 bg-orange-50 rounded-2xl flex flex-col justify-between border border-orange-100">
              <div>
                <h4 className="font-bold text-orange-900 mb-2">Excedencia</h4>
                <p className="text-xs text-orange-800 leading-relaxed">
                  Podés optar por extender tu permanencia en el hogar de 3 a 6 meses sin goce de sueldo, manteniendo tu puesto de trabajo.
                </p>
              </div>
            </div>
          </div>
          
          <div className="mt-8 p-4 bg-gray-50 border border-gray-100 rounded-xl flex items-start gap-3">
            <Info className="text-gray-400 shrink-0 mt-0.5" size={20} />
            <p className="text-sm text-gray-600 leading-relaxed">
              Cualquier opción debe ser <strong>coordinada con tu Líder</strong> e <strong>informada a Talentos</strong> para que te indiquen el proceso a seguir según la política de flexibilidad vigente.
            </p>
          </div>
        </div>
      )
    },
    {
      id: 'soft-landing-options',
      title: 'Opciones de Soft Landing',
      subtitle: 'Disponible hasta el año del bebé',
      icon: <Info className="text-teal-600" size={48} />,
      content: (
        <div className="space-y-6">
          <div className="grid md:grid-cols-2 gap-6">
            <div className="bg-white border border-gray-100 rounded-3xl overflow-hidden shadow-sm flex flex-col">
              <div className="p-4 bg-teal-600 text-white flex items-center gap-3">
                <Clock size={20} />
                <h4 className="font-bold text-sm uppercase tracking-wide">Opción A: Novación de Jornada</h4>
              </div>
              <div className="p-4 flex-1">
                <p className="text-xs text-gray-500 mb-4 leading-relaxed italic">
                  Reducción de carga horaria con reducción proporcional del salario bruto.
                </p>
                <table className="w-full text-left text-xs">
                  <thead className="bg-gray-50 text-gray-400">
                    <tr>
                      <th className="p-2 font-medium">Horas</th>
                      <th className="p-2 font-medium text-right">% Sueldo</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y">
                    <tr>
                      <td className="p-2 font-bold text-gray-600 italic">8h + 1h Lact.</td>
                      <td className="p-2 text-right font-bold text-teal-600">100%</td>
                    </tr>
                    <tr>
                      <td className="p-2 text-gray-600">7h + 1h Lact.</td>
                      <td className="p-2 text-right font-bold text-teal-600">89%</td>
                    </tr>
                    <tr>
                      <td className="p-2 text-gray-600">6h + 1h Lact.</td>
                      <td className="p-2 text-right font-bold text-teal-600">78%</td>
                    </tr>
                    <tr>
                      <td className="p-2 text-gray-600">5h + 1h Lact.</td>
                      <td className="p-2 text-right font-bold text-teal-600">67%</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
            <div className="bg-white border border-teal-100 rounded-3xl overflow-hidden shadow-sm flex flex-col">
              <div className="p-4 bg-teal-50 text-teal-700 flex items-center gap-3 border-b border-teal-100">
                <Umbrella size={20} />
                <h4 className="font-bold text-sm uppercase tracking-wide">Opción B: Uso de Vacaciones</h4>
              </div>
              <div className="p-6 flex-1 flex flex-col justify-center space-y-4">
                <div className="text-center">
                  <div className="text-3xl font-black text-teal-600 mb-1">100%</div>
                  <div className="text-xs text-gray-400 font-bold uppercase tracking-widest">Sueldo Bruto</div>
                </div>
                <div className="space-y-3">
                  <p className="text-sm text-gray-700 leading-relaxed text-center font-medium">
                    Trabajás menos horas y mantenés tu sueldo al 100%.
                  </p>
                  <div className="p-4 bg-teal-50 rounded-2xl border border-teal-100">
                    <p className="text-xs text-teal-800 leading-relaxed italic text-center">
                      La diferencia horaria se compensa utilizando tus <strong>días de vacaciones pendientes</strong> de forma estratégica.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <p className="text-[10px] text-gray-400 italic text-center">
            * Ambas opciones incluyen la hora de lactancia y requieren coordinación previa.
          </p>
        </div>
      )
    },
    {
      id: 'thanks',
      title: '', 
      subtitle: '',
      icon: null,
      content: (
        <div className="flex flex-col items-center justify-center h-full text-center space-y-6 animate-in zoom-in duration-700">
          <div className="relative mb-4">
             <div className="absolute -inset-10 bg-pink-50 rounded-full blur-3xl opacity-30" />
             <Heart className="relative text-pink-500 animate-pulse" size={100} strokeWidth={1} fill="rgba(236, 72, 153, 0.1)" />
          </div>
          <div className="space-y-4">
            <h1 className="text-5xl md:text-7xl font-black text-gray-900 tracking-tighter">
              ¡Muchas gracias!
            </h1>
            <p className="text-2xl md:text-4xl text-teal-600 font-light italic">
              Estamos para acompañarte
            </p>
          </div>
        </div>
      )
    }
  ];

  const nextSlide = useCallback(() => {
    if (currentSlide < slides.length - 1) {
      setCurrentSlide(prev => prev + 1);
    }
  }, [currentSlide, slides.length]);

  const prevSlide = useCallback(() => {
    if (currentSlide > 0) {
      setCurrentSlide(prev => prev - 1);
    }
  }, [currentSlide]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight' || e.key === ' ') nextSlide();
      if (e.key === 'ArrowLeft') prevSlide();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [nextSlide, prevSlide]);

  const slide = slides[currentSlide];
  const isLastSlide = currentSlide === slides.length - 1;

  return (
    <div className="min-h-screen bg-[#fafafa] flex items-center justify-center p-4 md:p-8 font-['Inter'] relative overflow-hidden">
      <ProgressBar current={currentSlide} total={slides.length} />
      
      <main className={`w-full max-w-4xl bg-white ${isLastSlide ? 'shadow-none border-none bg-transparent' : 'rounded-[2.5rem] shadow-[0_20px_50px_rgba(0,0,0,0.05)] border border-gray-100'} overflow-hidden min-h-[600px] flex flex-col relative transition-all duration-700 ease-in-out`}>
        {!isLastSlide && slide.title && (
          <div className="p-8 md:p-12 pb-0 flex items-start justify-between">
            <div className="space-y-2">
              <h1 className="text-2xl md:text-3xl lg:text-4xl font-extrabold text-gray-900 tracking-tight leading-tight">
                {slide.title}
              </h1>
              {slide.subtitle && (
                <h2 className="text-sm md:text-base text-teal-600 font-bold uppercase tracking-widest opacity-80">
                  {slide.subtitle}
                </h2>
              )}
            </div>
            <div className="hidden md:block">
              {slide.icon}
            </div>
          </div>
        )}

        <div className={`flex-1 flex flex-col ${isLastSlide ? 'p-0 justify-center' : 'p-8 md:p-12 pt-8'} animate-in fade-in duration-500`}>
          {slide.content}
        </div>

        {!isLastSlide && (
          <div className="px-10 md:px-12 py-8 border-t border-gray-50 flex justify-between items-center text-[10px] text-gray-300 uppercase tracking-widest font-black">
            <div className="flex items-center gap-3">
              <div className="w-6 h-[2px] bg-teal-200" />
              <span>fyo // Talento y Cultura</span>
            </div>
            <span>{currentSlide + 1} / {slides.length}</span>
          </div>
        )}
      </main>

      <Navigation 
        onPrev={prevSlide} 
        onNext={nextSlide} 
        isFirst={currentSlide === 0} 
        isLast={isLastSlide} 
      />

      <div className="fixed top-0 left-0 w-full h-full pointer-events-none -z-10">
        <div className="absolute top-[5%] right-[10%] w-32 h-32 bg-pink-100 rounded-full blur-[80px] opacity-40" />
        <div className="absolute bottom-[10%] left-[5%] w-48 h-48 bg-teal-100 rounded-full blur-[100px] opacity-40" />
      </div>
    </div>
  );
};

export default App;