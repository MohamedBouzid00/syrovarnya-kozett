export interface GearItem {
  id: string;
  categoria: 'syrodelie' | 'hleb' | 'deserty' | 'myaso' | 'kozy';
  titulo: string;
  descripcion: string;
  tienda: string;
  url: string;
}

export const AFFILIATE_GEAR: GearItem[] = [
  {
    id: 'flora-danica',
    categoria: 'syrodelie',
    titulo: 'Закваска Chr. Hansen Flora Danica (LD-тип)',
    descripcion: 'Базовая мезофильная культура для лактиков, Хаварти, Кесо Пасьего и Курта.',
    tienda: 'Проверено на сыроварне',
    url: 'https://yandex.ru',
  },
  {
    id: 'vita-termo',
    categoria: 'syrodelie',
    titulo: 'Термофильная закваска VITA и сычужный фермент',
    descripcion: 'Для вытяжных сыров Pasta Filata, Скваккероне и твёрдых сыров со вторым нагревом.',
    tienda: 'Проверено на сыроварне',
    url: 'https://yandex.ru',
  },
  {
    id: 'formy-kovriki',
    categoria: 'syrodelie',
    titulo: 'Перфорированные формы, дренажные коврики и термометр',
    descripcion: 'Набор для самопрессования, стуфатуры и точного контроля точки флокуляции.',
    tienda: 'Инвентарь сыродела',
    url: 'https://yandex.ru',
  },
  {
    id: 'chugun-dutch-oven',
    categoria: 'hleb',
    titulo: 'Чугунная кастрюля с крышкой (Dutch Oven) 4–5 л',
    descripcion: 'Идеальный купол и мощный пар для Тартина, хлеба без замеса и ржаных караваев.',
    tienda: 'Инвентарь пекаря',
    url: 'https://yandex.ru',
  },
  {
    id: 'baneton-skrebok',
    categoria: 'hleb',
    titulo: 'Расстоечная корзина (банетон), скребок и лезвие для надрезов',
    descripcion: 'Для формовки «в струну», ночной холодной расстойки и раскрытия гребешка.',
    tienda: 'Инвентарь пекаря',
    url: 'https://yandex.ru',
  },
  {
    id: 'silikon-kanele',
    categoria: 'deserty',
    titulo: 'Силиконовые формы для мини-канеле (Ø 3,5–4 см) и форма L7',
    descripcion: 'Термостойкие формы для карамельной корочки канеле, бриоши Нантской и панеттоне.',
    tienda: 'Кондитерский инвентарь',
    url: 'https://yandex.ru',
  },
  {
    id: 'nitritnaya-sol',
    categoria: 'myaso',
    titulo: 'Нитритная соль (0,5–0,6% нитрита натрия) и коллагеновая плёнка',
    descripcion: 'Обязательный стандарт безопасности для домашнего сыровяления брезаолы и колбас.',
    tienda: 'Мясная мастерская',
    url: 'https://yandex.ru',
  },
];
