// Datos de muestra. Sustituir por el catálogo que entregue la API.
const branches = [
    {
        name: 'Panamá', city: 'Ciudad de Panamá, Panamá', currency: 'USD', rate: 1, asset: 'panama', email: 'panama@restaurante.com', phone: '+507 6000-0000', max: 4
    },
    {
        name: 'Madrid', city: 'Madrid, España', currency: 'EUR', rate: .92, asset: 'madrid', email: 'madrid@restaurante.com', phone: '+34 600 000 000', max: 6
    },
    {
        name: 'Seúl', city: 'Seúl, Corea del Sur', currency: 'KRW', rate: 1340.5, asset: 'seul', email: 'seul@restaurante.com', phone: '+82 10-0000-0000', max: 8
    }
].map(data => new Sucursal(data));
const dishes = [
    {
        id: 1, cat: 'tacos', asset: 'platillos/tacos-al-pastor', usd: 12, name: ['Tacos al pastor', 'Al pastor tacos', '알 파스토르 타코'], desc: ['Carne marinada, piña, cilantro y cebolla.', 'Marinated meat, pineapple, cilantro and onion.', '양념 고기, 파인애플, 고수, 양파.']
    },
    {
        id: 2, cat: 'burritos', asset: 'platillos/burrito-clasico', usd: 14, name: ['Burrito clásico', 'Classic burrito', '클래식 부리토'], desc: ['Tortilla, frijoles y arroz.', 'Tortilla, beans and rice.', '토르티야, 콩, 쌀.']
    },
    {
        id: 3, cat: 'quesadillas', asset: 'platillos/quesadilla', usd: 12.5, name: ['Quesadilla', 'Quesadilla', '케사디야'], desc: ['Tortilla dorada y queso fundido.', 'Golden tortilla and melted cheese.', '노릇한 토르티야와 녹인 치즈.']
    },
    {
        "id": 4, "cat": "tacos", "asset": "platillos/tacos-de-birria", "ext": "jpg", "usd": 13, "name": ["Tacos de birria", "Birria tacos", "비리아 타코"], "desc": ["Res cocida lentamente, queso y consomé.", "Slow-cooked beef, cheese and consommé.", "푹 익힌 소고기, 치즈, 콘소메."]
    },
    {
        "id": 5, "cat": "tacos", "asset": "platillos/tacos-de-carnitas", "ext": "jpg", "usd": 11.5, "name": ["Tacos de carnitas", "Carnitas tacos", "카르니타스 타코"], "desc": ["Cerdo dorado, cebolla y cilantro.", "Golden pork, onion and cilantro.", "노릇한 돼지고기, 양파와 고수."]
    },
    {
        "id": 6, "cat": "tacos", "asset": "platillos/tacos-de-hongos", "ext": "jpg", "usd": 10.5, "name": ["Tacos de hongos", "Mushroom tacos", "버섯 타코"], "desc": ["Hongos salteados, aguacate y salsa verde.", "Sautéed mushrooms, avocado and green salsa.", "볶은 버섯, 아보카도, 그린 살사."]
    },
    {
        "id": 7, "cat": "burritos", "asset": "platillos/burrito-de-carne-asada", "ext": "jpg", "usd": 15, "name": ["Burrito de carne asada", "Grilled beef burrito", "소고기 부리토"], "desc": ["Carne a la parrilla, arroz, frijoles y pico de gallo.", "Grilled beef, rice, beans and pico de gallo.", "구운 소고기, 쌀, 콩, 피코 데 가요."]
    },
    {
        "id": 8, "cat": "principales", "asset": "platillos/enchiladas-verdes", "ext": "jpg", "usd": 14, "name": ["Enchiladas verdes", "Green enchiladas", "그린 엔칠라다"], "desc": ["Tortillas rellenas de pollo, salsa verde y crema.", "Chicken-filled tortillas, green salsa and crema.", "닭고기 토르티야, 그린 살사와 크림."]
    },
    {
        "id": 9, "cat": "entradas", "asset": "platillos/guacamole-con-totopos", "ext": "jpg", "usd": 8, "name": ["Guacamole con totopos", "Guacamole and tortilla chips", "과카몰리와 토르티야 칩"], "desc": ["Aguacate, limón, tomate y totopos crujientes.", "Avocado, lime, tomato and crunchy chips.", "아보카도, 라임, 토마토와 바삭한 칩."]
    },
    {
        "id": 10, "cat": "entradas", "asset": "platillos/nachos-de-la-casa", "ext": "jpg", "usd": 10, "name": ["Nachos de la casa", "House nachos", "하우스 나초"], "desc": ["Totopos, queso, frijoles, jalapeños y pico de gallo.", "Chips, cheese, beans, jalapeños and pico de gallo.", "칩, 치즈, 콩, 할라피뇨, 피코 데 가요."]
    },
    {
        "id": 11, "cat": "postres", "asset": "platillos/churros-con-chocolate", "ext": "jpg", "usd": 7, "name": ["Churros con chocolate", "Churros with chocolate", "초콜릿 추로스"], "desc": ["Churros de canela con salsa de chocolate.", "Cinnamon churros with chocolate sauce.", "시나몬 추로스와 초콜릿 소스."]
    },
    {
        "id": 12, "cat": "bebidas", "asset": "bebidas/agua-de-jamaica", "ext": "jpg", "usd": 4.5, "name": ["Agua de jamaica", "Hibiscus agua fresca", "히비스커스 음료"], "desc": ["Infusión fría de flor de jamaica y limón.", "Chilled hibiscus infusion with lime.", "차가운 히비스커스와 라임 음료."]
    },
    {
        "id": 13, "cat": "tacos", "asset": "platillos/tacos-de-ropa-vieja", "ext": "jpg", "usd": 13.5, "name": ["Tacos de ropa vieja", "Panamanian-style shredded beef tacos", "파나마식 소고기 타코"], "desc": ["Carne mechada al estilo panameño, patacón crujiente y salsa criolla.", "Panamanian-style shredded beef, crispy plantain and Creole salsa.", "파나마식 찢은 소고기, 바삭한 플랜틴과 크리올 살사."], "branch": 0
    },
    {
        "id": 14, "cat": "entradas", "asset": "platillos/patacones-con-guacamole", "ext": "jpg", "usd": 9, "name": ["Patacones con guacamole", "Plantain bites with guacamole", "플랜틴과 과카몰리"], "desc": ["Plátano verde frito, guacamole y pico de gallo.", "Fried green plantain, guacamole and pico de gallo.", "튀긴 그린 플랜틴, 과카몰리와 피코 데 가요."], "branch": 0
    },
    {
        "id": 15, "cat": "principales", "asset": "platillos/burrito-de-pollo-guisado", "ext": "jpg", "usd": 14.5, "name": ["Burrito de pollo guisado", "Panamanian chicken burrito", "파나마식 치킨 부리토"], "desc": ["Pollo guisado estilo panameño, arroz y ají dulce en tortilla.", "Panamanian-style stewed chicken, rice and sweet pepper.", "파나마식 닭고기 스튜, 쌀과 달콤한 고추."], "branch": 0
    },
    {
        "id": 16, "cat": "tacos", "asset": "platillos/tacos-de-jamon-serrano", "ext": "jpg", "usd": 14, "name": ["Tacos de jamón serrano", "Serrano ham tacos", "세라노 햄 타코"], "desc": ["Jamón serrano, tomate rallado y aceite de oliva.", "Serrano ham, grated tomato and olive oil.", "세라노 햄, 간 토마토와 올리브유."], "branch": 1
    },
    {
        "id": 17, "cat": "entradas", "asset": "platillos/patatas-bravas-al-chipotle", "ext": "jpg", "usd": 9.5, "name": ["Patatas bravas al chipotle", "Chipotle patatas bravas", "치폴레 감자 브라바스"], "desc": ["Patatas doradas con salsa brava de chipotle.", "Golden potatoes with chipotle brava sauce.", "노릇한 감자와 치폴레 브라바 소스."], "branch": 1
    },
    {
        "id": 18, "cat": "quesadillas", "asset": "platillos/quesadilla-de-manchego", "ext": "jpg", "usd": 13.5, "name": ["Quesadilla de manchego", "Manchego quesadilla", "만체고 케사디야"], "desc": ["Queso manchego, pimientos asados y tortilla de trigo.", "Manchego cheese, roasted peppers and wheat tortilla.", "만체고 치즈, 구운 고추와 밀 토르티야."], "branch": 1
    },
    {
        "id": 19, "cat": "tacos", "asset": "platillos/tacos-de-bulgogi-y-kimchi", "ext": "jpg", "usd": 14, "name": ["Tacos de bulgogi y kimchi", "Bulgogi and kimchi tacos", "불고기 김치 타코"], "desc": ["Res marinada al estilo coreano, kimchi, sésamo y cebollín.", "Korean-style marinated beef, kimchi, sesame and scallions.", "한국식 양념 소고기, 김치, 참깨, 쪽파."], "branch": 2
    },
    {
        "id": 20, "cat": "quesadillas", "asset": "platillos/quesadilla-de-kimchi", "ext": "jpg", "usd": 13, "name": ["Quesadilla de kimchi", "Kimchi quesadilla", "김치 케사디야"], "desc": ["Queso fundido, kimchi salteado y cebollín.", "Melted cheese, sautéed kimchi and scallions.", "녹인 치즈, 볶은 김치와 쪽파."], "branch": 2
    },
    {
        "id": 21, "cat": "principales", "asset": "platillos/burrito-de-pollo-gochujang", "ext": "jpg", "usd": 15.5, "name": ["Burrito de pollo gochujang", "Gochujang chicken burrito", "고추장 치킨 부리토"], "desc": ["Pollo con salsa gochujang, arroz, verduras y sésamo.", "Gochujang chicken, rice, vegetables and sesame.", "고추장 닭고기, 쌀, 채소와 참깨."], "branch": 2
    },
    {
        "id": 22, "cat": "bebidas", "asset": "bebidas/horchata-mexicana", "ext": "jpg", "usd": 4.5, "name": ["Horchata mexicana", "Mexican horchata", "멕시코 오르차타"], "desc": ["Bebida fría de arroz, leche y canela.", "Chilled rice, milk and cinnamon drink.", "쌀, 우유, 계피로 만든 차가운 음료."]
    },
    {
        "id": 23, "cat": "bebidas", "asset": "bebidas/agua-de-tamarindo", "ext": "jpg", "usd": 4.5, "name": ["Agua de tamarindo", "Tamarind agua fresca", "타마린드 음료"], "desc": ["Tamarindo natural, agua y un toque de azúcar.", "Natural tamarind, water and a touch of sugar.", "타마린드, 물과 약간의 설탕."]
    },
    {
        "id": 24, "cat": "bebidas", "asset": "bebidas/limonada-de-la-casa", "ext": "jpg", "usd": 4, "name": ["Limonada de la casa", "House limeade", "하우스 라임에이드"], "desc": ["Limón fresco, hielo y menta.", "Fresh lime, ice and mint.", "신선한 라임, 얼음과 민트."]
    },
    {
        "id": 25, "cat": "bebidas", "asset": "bebidas/limonada-con-raspadura", "ext": "jpg", "usd": 5, "name": ["Limonada con raspadura", "Panamanian cane sugar limeade", "파나마 사탕수수 라임에이드"], "desc": ["Limón y raspadura de caña al estilo panameño.", "Lime and unrefined cane sugar, Panamanian style.", "라임과 비정제 사탕수수당으로 만든 파나마식 음료."], "branch": 0
    },
    {
        "id": 26, "cat": "bebidas", "asset": "bebidas/tinto-de-verano-sin-alcohol", "ext": "jpg", "usd": 6, "name": ["Tinto de verano sin alcohol", "Alcohol-free tinto de verano", "무알코올 틴토 데 베라노"], "desc": ["Uva tinta, soda de limón y fruta cítrica.", "Red grape, lemon soda and citrus.", "적포도, 레몬 탄산수와 감귤류."], "branch": 1
    },
    {
        "id": 27, "cat": "bebidas", "asset": "bebidas/te-frio-de-yuja", "ext": "jpg", "usd": 5.5, "name": ["Té frío de yuja", "Iced yuja tea", "아이스 유자차"], "desc": ["Infusión coreana de yuja con hielo y cítricos.", "Korean yuja infusion with ice and citrus.", "유자와 얼음을 넣은 한국식 차."], "branch": 2
    }
 // La misma colección contiene productos generales y especialidades.
].map(data => data.branch === undefined
    ? new ProductoMenu(data)
    : new ProductoRegional(data));
const REFERENCE_PHOTO_IDS = new Set([
    14, 15, 17, 18, 20, 21, 24, 25, 26, 27
]);
