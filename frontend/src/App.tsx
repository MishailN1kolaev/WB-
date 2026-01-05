import { useState } from 'react';
import { Sparkles, Copy, LayoutGrid, FileText } from 'lucide-react';

function App() {
  const [activeTab, setActiveTab] = useState<'text' | 'infographics'>('text');

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col font-sans">
      <header className="bg-white border-b border-gray-200 px-6 py-4 flex items-center">
        <div className="text-xl font-bold text-gray-900 flex items-center gap-2">
          <div className="w-8 h-8 bg-wb-purple rounded-lg flex items-center justify-center text-white">
            K
          </div>
          Карточник
        </div>
      </header>

      <main className="flex-1 flex overflow-hidden">
        {/* Left Column: Input */}
        <div className="w-[35%] bg-white border-r border-gray-200 p-6 overflow-y-auto">
          <h2 className="text-xl font-semibold mb-6">Генератор карточки</h2>

          <div className="space-y-5">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Название товара
              </label>
              <input
                type="text"
                placeholder="Например: Худи оверсайз черное"
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-wb-purple focus:border-transparent outline-none transition-all"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Ссылка на конкурента WB
              </label>
              <input
                type="text"
                placeholder="https://www.wildberries.ru/catalog/..."
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-wb-purple focus:border-transparent outline-none transition-all"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Ключевые характеристики
              </label>
              <textarea
                rows={4}
                placeholder="Хлопок 100%, с начесом, унисекс..."
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-wb-purple focus:border-transparent outline-none transition-all resize-none"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Стиль инфографики
              </label>
              <div className="relative">
                <select className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-wb-purple focus:border-transparent outline-none transition-all appearance-none bg-white">
                  <option value="minimalism">Минимализм</option>
                  <option value="bright">Яркий</option>
                  <option value="premium">Премиум</option>
                  <option value="eco">Эко</option>
                </select>
                <div className="absolute inset-y-0 right-0 flex items-center px-2 pointer-events-none">
                  <svg className="w-4 h-4 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"></path>
                  </svg>
                </div>
              </div>
            </div>

            <button className="w-full bg-wb-purple hover:bg-[#a60e8c] text-white font-medium py-3 px-4 rounded-xl flex items-center justify-center gap-2 transition-colors shadow-lg shadow-wb-purple/20 mt-4">
              <Sparkles className="w-5 h-5" />
              Сгенерировать карточку
            </button>
          </div>
        </div>

        {/* Right Column: Result */}
        <div className="flex-1 bg-gray-50 flex flex-col overflow-hidden">
          <div className="bg-white border-b border-gray-200 px-6">
            <div className="flex space-x-8">
              <button
                onClick={() => setActiveTab('text')}
                className={`py-4 px-2 border-b-2 font-medium text-sm flex items-center gap-2 transition-colors ${
                  activeTab === 'text'
                    ? 'border-wb-purple text-wb-purple'
                    : 'border-transparent text-gray-500 hover:text-gray-700'
                }`}
              >
                <FileText className="w-4 h-4" />
                Текст / SEO
              </button>
              <button
                onClick={() => setActiveTab('infographics')}
                className={`py-4 px-2 border-b-2 font-medium text-sm flex items-center gap-2 transition-colors ${
                  activeTab === 'infographics'
                    ? 'border-wb-purple text-wb-purple'
                    : 'border-transparent text-gray-500 hover:text-gray-700'
                }`}
              >
                <LayoutGrid className="w-4 h-4" />
                Инфографика
              </button>
            </div>
          </div>

          <div className="flex-1 p-8 overflow-y-auto">
            {activeTab === 'text' ? (
              <div className="max-w-3xl mx-auto space-y-6">
                <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm">
                  <div className="flex justify-between items-start mb-2">
                    <h3 className="text-sm font-medium text-gray-500 uppercase tracking-wider">Заголовок товара</h3>
                    <button className="text-gray-400 hover:text-wb-purple transition-colors p-1 rounded hover:bg-purple-50">
                      <Copy className="w-4 h-4" />
                    </button>
                  </div>
                  <div className="p-3 bg-gray-50 rounded-lg text-gray-900 border border-gray-100">
                    Худи оверсайз теплое с начесом унисекс
                  </div>
                </div>

                <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm">
                  <div className="flex justify-between items-start mb-2">
                    <h3 className="text-sm font-medium text-gray-500 uppercase tracking-wider">Описание</h3>
                    <button className="text-gray-400 hover:text-wb-purple transition-colors p-1 rounded hover:bg-purple-50">
                      <Copy className="w-4 h-4" />
                    </button>
                  </div>
                  <div className="p-4 bg-gray-50 rounded-lg text-gray-900 border border-gray-100 min-h-[200px] whitespace-pre-line leading-relaxed">
                    Представляем вашему вниманию идеальное худи оверсайз для прохладной погоды.

                    Преимущества:
                    • Натуральный хлопок высокого качества
                    • Мягкий начес внутри сохраняет тепло
                    • Универсальный крой подходит для мужчин и женщин
                    • Глубокий капюшон и удобный карман-кенгуру

                    Это базовая вещь в гардеробе, которая отлично сочетается с джинсами, джоггерами или легинсами. Выбирайте комфорт и стиль каждый день!
                  </div>
                </div>
              </div>
            ) : (
              <div className="max-w-5xl mx-auto">
                <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                  {[1, 2, 3, 4, 5].map((i) => (
                    <div key={i} className="aspect-[3/4] bg-white rounded-xl border border-gray-200 shadow-sm flex items-center justify-center relative group overflow-hidden">
                      <div className="text-gray-300 flex flex-col items-center">
                        <LayoutGrid className="w-12 h-12 mb-2 opacity-50" />
                        <span className="text-sm font-medium">Слайд {i}</span>
                      </div>
                      <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-2">
                         <button className="bg-white text-gray-900 px-3 py-1.5 rounded-lg text-sm font-medium hover:bg-gray-100 transition-colors">
                           Скачать
                         </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </main>
    </div>
  );
}

export default App;
