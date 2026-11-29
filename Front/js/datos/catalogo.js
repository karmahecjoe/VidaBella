// Metadatos exclusivamente visuales para conservar las fotografías y traducciones
// del diseño original. Los platos, precios, descripciones en español y disponibilidad
// se obtienen desde GET /api/Platos.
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

const catalogoPresentacion = {
    1: { nameEs: 'Tacos al pastor', cat: 'tacos', asset: 'platillos/tacos-al-pastor', nameEn: 'Al pastor tacos', nameKo: '알 파스토르 타코', descEn: 'Marinated meat, pineapple, cilantro and onion.', descKo: '양념 고기, 파인애플, 고수, 양파.' },
    2: { nameEs: 'Burrito clásico', cat: 'burritos', asset: 'platillos/burrito-clasico', nameEn: 'Classic burrito', nameKo: '클래식 부리토', descEn: 'Tortilla, beans and rice.', descKo: '토르티야, 콩, 쌀.' },
    3: { nameEs: 'Quesadilla', cat: 'quesadillas', asset: 'platillos/quesadilla', nameEn: 'Quesadilla', nameKo: '케사디야', descEn: 'Golden tortilla and melted cheese.', descKo: '노릇한 토르티야와 녹인 치즈.' },
    4: { nameEs: 'Tacos de birria', cat: 'tacos', asset: 'platillos/tacos-de-birria', nameEn: 'Birria tacos', nameKo: '비리아 타코', descEn: 'Slow-cooked beef, cheese and consommé.', descKo: '푹 익힌 소고기, 치즈, 콘소메.' },
    5: { nameEs: 'Tacos de carnitas', cat: 'tacos', asset: 'platillos/tacos-de-carnitas', nameEn: 'Carnitas tacos', nameKo: '카르니타스 타코', descEn: 'Golden pork, onion and cilantro.', descKo: '노릇한 돼지고기, 양파와 고수.' },
    6: { nameEs: 'Tacos de hongos', cat: 'tacos', asset: 'platillos/tacos-de-hongos', nameEn: 'Mushroom tacos', nameKo: '버섯 타코', descEn: 'Sautéed mushrooms, avocado and green salsa.', descKo: '볶은 버섯, 아보카도, 그린 살사.' },
    7: { nameEs: 'Burrito de carne asada', cat: 'burritos', asset: 'platillos/burrito-de-carne-asada', nameEn: 'Grilled beef burrito', nameKo: '소고기 부리토', descEn: 'Grilled beef, rice, beans and pico de gallo.', descKo: '구운 소고기, 쌀, 콩, 피코 데 가요.' },
    8: { nameEs: 'Enchiladas verdes', cat: 'principales', asset: 'platillos/enchiladas-verdes', nameEn: 'Green enchiladas', nameKo: '그린 엔칠라다', descEn: 'Chicken-filled tortillas, green salsa and crema.', descKo: '닭고기 토르티야, 그린 살사와 크림.' },
    9: { nameEs: 'Guacamole con totopos', cat: 'entradas', asset: 'platillos/guacamole-con-totopos', nameEn: 'Guacamole and tortilla chips', nameKo: '과카몰리와 토르티야 칩', descEn: 'Avocado, lime, tomato and crunchy chips.', descKo: '아보카도, 라임, 토마토와 바삭한 칩.' },
    10: { nameEs: 'Nachos de la casa', cat: 'entradas', asset: 'platillos/nachos-de-la-casa', nameEn: 'House nachos', nameKo: '하우스 나초', descEn: 'Chips, cheese, beans, jalapeños and pico de gallo.', descKo: '칩, 치즈, 콩, 할라피뇨, 피코 데 가요.' },
    11: { nameEs: 'Churros con chocolate', cat: 'postres', asset: 'platillos/churros-con-chocolate', nameEn: 'Churros with chocolate', nameKo: '초콜릿 추로스', descEn: 'Cinnamon churros with chocolate sauce.', descKo: '시나몬 추로스와 초콜릿 소스.' },
    12: { nameEs: 'Agua de jamaica', cat: 'bebidas', asset: 'bebidas/agua-de-jamaica', nameEn: 'Hibiscus agua fresca', nameKo: '히비스커스 음료', descEn: 'Chilled hibiscus infusion with lime.', descKo: '차가운 히비스커스와 라임 음료.' },
    13: { nameEs: 'Tacos de ropa vieja', cat: 'tacos', asset: 'platillos/tacos-de-ropa-vieja', branch: 0, nameEn: 'Panamanian-style shredded beef tacos', nameKo: '파나마식 소고기 타코', descEn: 'Panamanian-style shredded beef, crispy plantain and Creole salsa.', descKo: '파나마식 찢은 소고기, 바삭한 플랜틴과 크리올 살사.' },
    14: { nameEs: 'Patacones con guacamole', cat: 'entradas', asset: 'platillos/patacones-con-guacamole', branch: 0, nameEn: 'Plantain bites with guacamole', nameKo: '플랜틴과 과카몰리', descEn: 'Fried green plantain, guacamole and pico de gallo.', descKo: '튀긴 그린 플랜틴, 과카몰리와 피코 데 가요.' },
    15: { nameEs: 'Burrito de pollo guisado', cat: 'principales', asset: 'platillos/burrito-de-pollo-guisado', branch: 0, nameEn: 'Panamanian chicken burrito', nameKo: '파나마식 치킨 부리토', descEn: 'Panamanian-style stewed chicken, rice and sweet pepper.', descKo: '파나마식 닭고기 스튜, 쌀과 달콤한 고추.' },
    16: { nameEs: 'Tacos de jamón serrano', cat: 'tacos', asset: 'platillos/tacos-de-jamon-serrano', branch: 1, nameEn: 'Serrano ham tacos', nameKo: '세라노 햄 타코', descEn: 'Serrano ham, grated tomato and olive oil.', descKo: '세라노 햄, 간 토마토와 올리브유.' },
    17: { nameEs: 'Patatas bravas al chipotle', cat: 'entradas', asset: 'platillos/patatas-bravas-al-chipotle', branch: 1, nameEn: 'Chipotle patatas bravas', nameKo: '치폴레 감자 브라바스', descEn: 'Golden potatoes with chipotle brava sauce.', descKo: '노릇한 감자와 치폴레 브라바 소스.' },
    18: { nameEs: 'Quesadilla de manchego', cat: 'quesadillas', asset: 'platillos/quesadilla-de-manchego', branch: 1, nameEn: 'Manchego quesadilla', nameKo: '만체고 케사디야', descEn: 'Manchego cheese, roasted peppers and wheat tortilla.', descKo: '만체고 치즈, 구운 고추와 밀 토르티야.' },
    19: { nameEs: 'Tacos de bulgogi y kimchi', cat: 'tacos', asset: 'platillos/tacos-de-bulgogi-y-kimchi', branch: 2, nameEn: 'Bulgogi and kimchi tacos', nameKo: '불고기 김치 타코', descEn: 'Korean-style marinated beef, kimchi, sesame and scallions.', descKo: '한국식 양념 소고기, 김치, 참깨, 쪽파.' },
    20: { nameEs: 'Quesadilla de kimchi', cat: 'quesadillas', asset: 'platillos/quesadilla-de-kimchi', branch: 2, nameEn: 'Kimchi quesadilla', nameKo: '김치 케사디야', descEn: 'Melted cheese, sautéed kimchi and scallions.', descKo: '녹인 치즈, 볶은 김치와 쪽파.' },
    21: { nameEs: 'Burrito de pollo gochujang', cat: 'principales', asset: 'platillos/burrito-de-pollo-gochujang', branch: 2, nameEn: 'Gochujang chicken burrito', nameKo: '고추장 치킨 부리토', descEn: 'Gochujang chicken, rice, vegetables and sesame.', descKo: '고추장 닭고기, 쌀, 채소와 참깨.' },
    22: { nameEs: 'Horchata mexicana', cat: 'bebidas', asset: 'bebidas/horchata-mexicana', nameEn: 'Mexican horchata', nameKo: '멕시코 오르차타', descEn: 'Chilled rice, milk and cinnamon drink.', descKo: '쌀, 우유, 계피로 만든 차가운 음료.' },
    23: { nameEs: 'Agua de tamarindo', cat: 'bebidas', asset: 'bebidas/agua-de-tamarindo', nameEn: 'Tamarind agua fresca', nameKo: '타마린드 음료', descEn: 'Natural tamarind, water and a touch of sugar.', descKo: '타마린드, 물과 약간의 설탕.' },
    24: { nameEs: 'Limonada de la casa', cat: 'bebidas', asset: 'bebidas/limonada-de-la-casa', nameEn: 'House limeade', nameKo: '하우스 라임에이드', descEn: 'Fresh lime, ice and mint.', descKo: '신선한 라임, 얼음과 민트.' },
    25: { nameEs: 'Limonada con raspadura', cat: 'bebidas', asset: 'bebidas/limonada-con-raspadura', branch: 0, nameEn: 'Panamanian cane sugar limeade', nameKo: '파나마 사탕수수 라임에이드', descEn: 'Lime and unrefined cane sugar, Panamanian style.', descKo: '라임과 비정제 사탕수수당으로 만든 파나마식 음료.' },
    26: { nameEs: 'Tinto de verano sin alcohol', cat: 'bebidas', asset: 'bebidas/tinto-de-verano-sin-alcohol', branch: 1, nameEn: 'Alcohol-free tinto de verano', nameKo: '무알코올 틴토 데 베라노', descEn: 'Red grape, lemon soda and citrus.', descKo: '적포도, 레몬 탄산수와 감귤류.' },
    27: { nameEs: 'Té frío de yuja', cat: 'bebidas', asset: 'bebidas/te-frio-de-yuja', branch: 2, nameEn: 'Iced yuja tea', nameKo: '아이스 유자차', descEn: 'Korean yuja infusion with ice and citrus.', descKo: '유자와 얼음을 넣은 한국식 차.' }
};

const NormalizarNombrePlato = valor => String(valor || '')
    .normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLocaleLowerCase().trim();

let dishes = [];

async function CargarCatalogo() {
    const respuesta = await apiCliente.Obtener('/api/Platos');
    if (!Array.isArray(respuesta))
        throw new Error('La API de platos no devolvió una lista válida.');

    dishes = respuesta
        .filter(plato => (plato.disponible ?? plato.Disponible) !== false)
        .map(plato => {
            const id = Number(plato.id ?? plato.Id);
            const nombre = String(plato.nombre ?? plato.Nombre ?? '').trim();
            const descripcion = String(plato.descripcion ?? plato.Descripcion ?? '').trim();
            const precio = Number(plato.precioBaseUsd ?? plato.PrecioBaseUsd);
            const meta = catalogoPresentacion[id] || Object.values(catalogoPresentacion)
                .find(item => NormalizarNombrePlato(item.nameEs) === NormalizarNombrePlato(nombre)) || {};

            if (!Number.isInteger(id) || !nombre || !Number.isFinite(precio))
                return null;

            const datos = {
                id,
                cat: meta.cat || 'principales',
                asset: meta.asset || 'portada/tacos',
                ext: 'jpg',
                usd: precio,
                name: [nombre, meta.nameEn || nombre, meta.nameKo || nombre],
                desc: [descripcion, meta.descEn || descripcion, meta.descKo || descripcion]
            };

            if (Number.isInteger(meta.branch))
                return new ProductoRegional({ ...datos, branch: meta.branch });
            return new ProductoMenu(datos);
        })
        .filter(Boolean);

    return dishes;
}

const REFERENCE_PHOTO_IDS = new Set([14, 15, 17, 18, 20, 21, 24, 25, 26, 27]);
