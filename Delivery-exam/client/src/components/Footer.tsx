export default function Footer() {
  return (
    <footer className="bg-gray-800 text-white py-10 mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <div className="flex items-center gap-2 mb-3">
              <span className="text-2xl">🍱</span>
              <span className="text-lg font-bold">OfficeLunch</span>
            </div>
            <p className="text-gray-400 text-sm">
              Доставка готовых комплексных обедов в офисы. Работаем с понедельника по пятницу.
            </p>
          </div>
          <div>
            <h4 className="font-semibold mb-3">Контакты</h4>
            <p className="text-gray-400 text-sm">📞 +7 (495) 123-45-67</p>
            <p className="text-gray-400 text-sm">✉️ info@officelunch.ru</p>
            <p className="text-gray-400 text-sm">🕐 Пн–Пт: 9:00–18:00</p>
          </div>
          <div>
            <h4 className="font-semibold mb-3">Для компаний</h4>
            <p className="text-gray-400 text-sm">
              Организуем регулярную доставку обедов для сотрудников вашего офиса. Индивидуальные условия для корпоративных клиентов.
            </p>
          </div>
        </div>
        <div className="border-t border-gray-700 mt-8 pt-6 text-center text-gray-500 text-sm">
          © 2025 OfficeLunch. Все права защищены.
        </div>
      </div>
    </footer>
  )
}
