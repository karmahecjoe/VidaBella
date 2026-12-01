// Textos de la interfaz en inglés y coreano; español en el HTML.
const translations = {
    en: {
        home: 'Home', menu: 'Menu', branches: 'Locations', contact: 'Contact', account: 'My account', book: 'Book a table', heroTag: 'MEXICAN CUISINE · MADE WITH FIRE', heroTitle: 'A taste of <em>the good life.</em>', heroDesc: 'Golden tortillas, bold sauces and moments worth sharing. Mexico in every bite.', seeMenu: 'See menu ↗', heroNote: 'Three cities. One passion.', explore: 'EXPLORE THE FLAVOUR', menuTitle: 'Your craving <em>starts here.</em>', priceBranch: 'Prices in', samplePrices: 'Prices are displayed according to the selected location. Please ask our team about availability.', storyTag: 'OUR ESSENCE', storyTitle: 'Where there is fire, <em>there is life.</em>', storyText: 'BuenaVida celebrates the Mexican table: fragrant spices, the joy of gathering and flavours that bring us back.', findUs: 'Find us ↗', world: 'AROUND THE WORLD', branchTitle: 'Three destinations. <em>One flavour.</em>', yourTable: 'YOUR TABLE IS WAITING', bookTitle: 'Make room for <em>good things.</em>', bookDesc: 'Choose your location, date and time. The flavours of Mexico await.', reservation: 'RESERVATION', reserveHint: 'Reservation request · subject to availability.', branch: 'Location', date: 'Date', time: 'Time', guests: 'Guests', meal: 'Meal', lunch: 'Lunch', dinner: 'Dinner', allergies: 'Allergies or restrictions (optional)', request: 'Request reservation →', contactTitle: 'Let’s talk.', contactDesc: 'Have questions about your visit? Choose a location to see contact information.', faq: 'Frequently asked questions', q1: 'How can I book?', a1: 'Create an account and choose a location, date, time and number of guests.', q2: 'Can I edit or cancel a reservation?', a2: 'Yes. Manage your requests in My account.', q3: 'Which currencies are displayed?', a3: 'Dollars, euros or won, depending on the chosen location.', demo: 'Academic prototype', backTop: 'Back to top ↑'
    },
    ko: {
        home: '홈', menu: '메뉴', branches: '지점', contact: '문의', account: '내 계정', book: '테이블 예약', heroTag: '불로 완성한 멕시코 요리', heroTitle: '좋은 삶의 <em>맛.</em>', heroDesc: '노릇한 토르티야, 풍미 가득한 소스와 함께하는 순간. 한입마다 멕시코의 맛.', seeMenu: '메뉴 보기 ↗', heroNote: '세 도시, 하나의 열정.', explore: '맛의 탐험', menuTitle: '맛있는 순간이 <em>여기서 시작됩니다.</em>', priceBranch: '가격 표시 지점', samplePrices: '선택한 지점에 따라 가격이 표시됩니다. 메뉴 이용 가능 여부는 직원에게 문의하세요.', storyTag: '우리의 본질', storyTitle: '불이 있는 곳에 <em>삶이 있습니다.</em>', storyText: '향신료의 향기와 함께하는 기쁨, 다시 찾게 되는 멕시코의 맛.', findUs: '지점 찾기 ↗', world: '세계 속으로', branchTitle: '세 곳, <em>하나의 맛.</em>', yourTable: '테이블이 기다립니다', bookTitle: '좋은 순간을 <em>예약하세요.</em>', bookDesc: '지점, 날짜, 시간을 선택하세요.', reservation: '예약', reserveHint: '예약 요청 · 이용 가능 여부에 따라 확정됩니다.', branch: '지점', date: '날짜', time: '시간', guests: '인원', meal: '식사', lunch: '점심', dinner: '저녁', allergies: '알레르기 또는 제한 사항 (선택)', request: '예약 요청 →', contactTitle: '문의하세요.', contactDesc: '방문 관련 문의는 지점을 선택하세요.', faq: '자주 묻는 질문', q1: '예약은 어떻게 하나요?', a1: '계정을 만들고 지점, 날짜, 시간, 인원을 선택하세요.', q2: '예약 변경 또는 취소가 가능한가요?', a2: '내 계정에서 요청을 관리할 수 있습니다.', q3: '어떤 통화로 가격이 표시되나요?', a3: '선택한 지점에 따라 달러, 유로 또는 원으로 표시됩니다.', demo: '학술 프로토타입', backTop: '맨 위로 ↑'
    }
};
Object.assign(translations.en, {
    feature1: 'Mexican flavour', feature1b: 'Tradition in every bite', feature2: 'Made with fire', feature2b: 'The character of our kitchen', feature3: 'Three destinations', feature3b: 'Panama · Madrid · Seoul'
});
Object.assign(translations.ko, {
    feature1: '멕시코의 맛', feature1b: '한입에 담긴 전통', feature2: '불로 완성한 요리', feature2b: '우리 요리의 개성', feature3: '세 곳의 지점', feature3b: '파나마 · 마드리드 · 서울'
});
const slides = [
    {
        tag: ['COCINA MEXICANA · HECHA CON FUEGO', 'MEXICAN CUISINE · MADE WITH FIRE', '불로 완성한 멕시코 요리'], title: ['El sabor de <em>la buena vida.</em>', 'A taste of <em>the good life.</em>', '좋은 삶의 <em>맛.</em>'], desc: ['Tortillas doradas, salsas con carácter y momentos que merecen compartirse. México en cada bocado.', 'Golden tortillas, bold sauces and moments worth sharing. Mexico in every bite.', '노릇한 토르티야와 풍미 가득한 소스. 한입마다 멕시코의 맛.'], caption: ['EL FUEGO DE MÉXICO', 'THE FIRE OF MEXICO', '멕시코의 불']
    },
    {
        tag: ['DEL COMAL A TU MESA', 'FROM THE GRILL TO YOUR TABLE', '그릴에서 식탁으로'], title: ['Que empiece <em>el antojo.</em>', 'Let the <em>craving begin.</em>', '맛있는 <em>순간.</em>'], desc: ['Explora nuestros tacos, burritos y quesadillas. Escoge tu sucursal y descubre el menú en su moneda local.', 'Explore tacos, burritos and quesadillas. Choose a location to see its local prices.', '타코, 부리토와 케사디야를 만나보세요. 지점별 가격을 확인하세요.'], caption: ['SABOR SIN FRONTERAS', 'FLAVOUR WITHOUT BORDERS', '국경 없는 맛']
    },
    {
        tag: ['TRES DESTINOS · UNA MISMA MESA', 'THREE DESTINATIONS · ONE TABLE', '세 곳의 지점 · 하나의 식탁'], title: ['La mesa <em>te espera.</em>', 'Your table <em>awaits.</em>', '당신의 식탁이 <em>기다립니다.</em>'], desc: ['Panamá, Madrid o Seúl. Elige dónde vivir tu próximo momento BuenaVida y solicita una reservación.', 'Panama, Madrid or Seoul. Choose your next BuenaVida moment and request a reservation.', '파나마, 마드리드 또는 서울. 지점을 선택하고 예약하세요.'], caption: ['MOMENTOS PARA COMPARTIR', 'MOMENTS TO SHARE', '함께하는 순간']
    }
];
