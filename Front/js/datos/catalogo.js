// Metadatos visuales del menú. Los nombres en español, descripciones, precios y
// disponibilidad se obtienen desde GET /api/Platos; aquí se relacionan con las
// fotografías y con las traducciones de presentación.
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

// Los IDs corresponden al orden del script SQL compartido por el equipo.
// Las especialidades regionales se muestran únicamente en su sucursal.
const catalogoPresentacion = {
    1: {
        nameEs: 'Tacos al Pastor', cat: 'tacos', asset: 'platillos/tacos-al-pastor',
        nameEn: 'Al Pastor Tacos', nameKo: '알 파스토르 타코',
        descEn: 'Adobo-marinated pork, grilled pineapple, cilantro, onion and green salsa.',
        descKo: '아도보 양념 돼지고기, 구운 파인애플, 고수, 양파와 그린 살사.'
    },
    2: {
        nameEs: 'Tacos de Birria', cat: 'tacos', asset: 'platillos/tacos-de-birria',
        nameEn: 'Birria Tacos', nameKo: '비리아 타코',
        descEn: 'Marinated beef with hot consommé, onion and cilantro.',
        descKo: '양념한 소고기와 따뜻한 콘소메, 양파와 고수.'
    },
    3: {
        nameEs: 'Tacos de Carnitas', cat: 'tacos', asset: 'platillos/tacos-carnitas',
        nameEn: 'Carnitas Tacos', nameKo: '카르니타스 타코',
        descEn: 'Slow-cooked pork, onion, cilantro and pickled chiles.',
        descKo: '천천히 익힌 돼지고기, 양파, 고수와 절인 고추.'
    },
    4: {
        nameEs: 'Tacos de Hongos', cat: 'tacos', asset: 'platillos/tacos-de-hongos',
        nameEn: 'Mushroom Tacos', nameKo: '버섯 타코',
        descEn: 'Sautéed mushrooms, avocado and green salsa.',
        descKo: '볶은 버섯, 아보카도와 그린 살사.'
    },
    5: {
        nameEs: 'Enchiladas Verdes', cat: 'principales', asset: 'platillos/enchiladas-verdes',
        nameEn: 'Green Enchiladas', nameKo: '그린 엔칠라다',
        descEn: 'Chicken-filled tortillas with green salsa and crema.',
        descKo: '닭고기를 채운 토르티야와 그린 살사, 크레마.'
    },
    6: {
        nameEs: 'Burrito de Carne Asada', cat: 'principales', asset: 'platillos/burritos-de-carne-asada',
        nameEn: 'Grilled Steak Burrito', nameKo: '카르네 아사다 부리토',
        descEn: 'Grilled beef, rice, beans and pico de gallo.',
        descKo: '구운 소고기, 밥, 콩과 피코 데 가요.'
    },
    7: {
        nameEs: 'Chilaquiles de la Casa', cat: 'principales', asset: 'platillos/chilaquiles-de-la-casa',
        nameEn: 'House Chilaquiles', nameKo: '하우스 치라킬레스',
        descEn: 'Tortilla chips in green or red salsa with chicken, crema and cheese.',
        descKo: '그린 또는 레드 살사에 버무린 토르티야 칩, 닭고기, 크레마와 치즈.'
    },
    8: {
        nameEs: 'Mole Tradicional', cat: 'principales', asset: 'platillos/mole-tradicional',
        nameEn: 'Traditional Mole', nameKo: '전통 몰레',
        descEn: 'Chicken covered in poblano mole, served with red rice.',
        descKo: '포블라노 몰레를 얹은 닭고기와 멕시칸 레드 라이스.'
    },
    9: {
        nameEs: 'Horchata Mexicana', cat: 'bebidas', asset: 'bebidas/Horchata',
        nameEn: 'Mexican Horchata', nameKo: '멕시코 오르차타',
        descEn: 'A chilled rice, milk and cinnamon drink.',
        descKo: '쌀, 우유와 계피로 만든 시원한 음료.'
    },
    10: {
        nameEs: 'Limonada con Raspadura', cat: 'bebidas', asset: 'bebidas/limonada-de-raspadura',
        nameEn: 'Limeade with Panela', nameKo: '라스파두라 라임에이드',
        descEn: 'Fresh lime and unrefined cane sugar, Panamanian style.',
        descKo: '파나마식 신선한 라임과 비정제 사탕수수 설탕.'
    },
    11: {
        nameEs: 'Tacos de Ropa Vieja al Chipotle', cat: 'tacos', asset: 'platillos/tacos-de-ropa-vieja-al-chipotle', branch: 0,
        nameEn: 'Chipotle Ropa Vieja Tacos', nameKo: '치폴레 로파 비에하 타코',
        descEn: 'Shredded beef, sweet plantain, cilantro and crema.',
        descKo: '잘게 찢은 소고기, 플랜테인, 고수와 크레마.'
    },
    12: {
        nameEs: 'Tostadas de Ceviche Istmeño', cat: 'principales', asset: 'platillos/tostadas-de-ceviche-istmeno', branch: 0,
        nameEn: 'Isthmian Ceviche Tostadas', nameKo: '이스미안 세비체 토스타다',
        descEn: 'Corvina, ají chombo, avocado and crispy tostadas.',
        descKo: '코르비나 생선, 아히 촘보 고추, 아보카도와 바삭한 토스타다.'
    },
    13: {
        nameEs: 'Gringa de Tasajo Ahumado', cat: 'tacos', asset: 'platillos/gringa-de-tasajo-ahumado', branch: 0,
        nameEn: 'Smoked Tasajo Gringa', nameKo: '훈제 타사호 그링가',
        descEn: 'Smoked tasajo, Oaxaca cheese and Panamanian white cheese.',
        descKo: '훈제 타사호, 오악사카 치즈와 파나마식 화이트 치즈.'
    },
    14: {
        nameEs: 'Tacos de Rabo de Toro en Mole Negro', cat: 'tacos', asset: 'platillos/tacos-de-rabo-de-toro-en-mole-negro', branch: 1,
        nameEn: 'Oxtail Tacos with Black Mole', nameKo: '블랙 몰레 소꼬리 타코',
        descEn: 'Braised oxtail, black mole and sesame seeds.',
        descKo: '푹 끓인 소꼬리, 블랙 몰레와 참깨.'
    },
    15: {
        nameEs: 'Quesadilla de Chistorra Navarra', cat: 'principales', asset: 'platillos/quesadilla-de-chistorra-navarra', branch: 1,
        nameEn: 'Navarra Chistorra Quesadilla', nameKo: '나바라 치스토라 케사디야',
        descEn: 'Navarra chistorra sausage, Oaxaca cheese and roasted peppers.',
        descKo: '나바라 치스토라 소시지, 오악사카 치즈와 구운 피망.'
    },
    16: {
        nameEs: 'Tacos Gobernador de Gambas al Ajillo', cat: 'tacos', asset: 'platillos/tacos-gobernador-de-gambas-al-ajillo', branch: 1,
        nameEn: 'Garlic Shrimp Gobernador Tacos', nameKo: '감바스 알 아히요 고베르나도르 타코',
        descEn: 'Shrimp, garlic, guindilla chile and Manchego cheese.',
        descKo: '새우, 마늘, 긴디야 고추와 만체고 치즈.'
    },
    17: {
        nameEs: 'Tacos de Bulgogi al Pastor', cat: 'tacos', asset: 'platillos/tacos-de-bulgogi-al-pastor', branch: 2,
        nameEn: 'Bulgogi Al Pastor Tacos', nameKo: '불고기 알 파스토르 타코',
        descEn: 'Bulgogi-marinated beef, pineapple, kimchi and sesame.',
        descKo: '불고기 양념 소고기, 파인애플, 김치와 참깨.'
    },
    18: {
        nameEs: 'Quesadilla de Kimchi', cat: 'principales', asset: 'platillos/quesadilla-de-kimchi', branch: 2,
        nameEn: 'Kimchi Quesadilla', nameKo: '김치 케사디야',
        descEn: 'Oaxaca cheese, kimchi and salsa macha.',
        descKo: '오악사카 치즈, 김치와 살사 마차.'
    },
    19: {
        nameEs: 'Burrito de Pollo Gochujang', cat: 'principales', asset: 'platillos/burrito-de-pollo-gochujang', branch: 2,
        nameEn: 'Gochujang Chicken Burrito', nameKo: '고추장 치킨 부리토',
        descEn: 'Gochujang-glazed chicken, beans, rice and avocado.',
        descKo: '고추장 소스를 입힌 닭고기, 콩, 밥과 아보카도.'
    }
};

const NormalizarNombrePlato = valor => String(valor || '')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLocaleLowerCase()
    .replace(/[^a-z0-9]+/g, ' ')
    .trim();

const catalogoPresentacionPorNombre = new Map(
    Object.values(catalogoPresentacion).map(item => [NormalizarNombrePlato(item.nameEs), item])
);

let dishes = [];

async function CargarCatalogo() {
    const respuesta = await apiCliente.Obtener('/api/Platos');
    if (!Array.isArray(respuesta))
        throw new Error('La API de platos no devolvió una lista válida.');

    const categoriaPorId = { 1: 'tacos', 2: 'principales', 3: 'bebidas' };

    dishes = respuesta
        .filter(plato => (plato.disponible ?? plato.Disponible) !== false)
        .map(plato => {
            const id = Number(plato.id ?? plato.Id);
            const nombre = String(plato.nombre ?? plato.Nombre ?? '').trim();
            const descripcion = String(plato.descripcion ?? plato.Descripcion ?? '').trim();
            const precio = Number(plato.precioBaseUsd ?? plato.PrecioBaseUsd);
            const categoriaId = Number(plato.categoriaId ?? plato.CategoriaId);

            // Primero se busca por nombre para soportar IDs distintos si SQL Server
            // no reinició el contador IDENTITY después de limpiar las tablas.
            const meta = catalogoPresentacionPorNombre.get(NormalizarNombrePlato(nombre))
                || catalogoPresentacion[id]
                || {};

            if (!Number.isInteger(id) || !nombre || !Number.isFinite(precio))
                return null;

            const esVegetariano = (plato.esVegetariano ?? plato.EsVegetariano) === true
                || (plato.esVegetariano ?? plato.EsVegetariano) === 1;
            const descEs = esVegetariano ? `${descripcion} (vegetariano)` : descripcion;
            const descEn = meta.descEn || descripcion;
            const descKo = meta.descKo || descripcion;

            const datos = {
                id,
                cat: meta.cat || categoriaPorId[categoriaId] || 'principales',
                asset: meta.asset || 'portada/tacos',
                ext: 'jpg',
                usd: precio,
                name: [nombre, meta.nameEn || nombre, meta.nameKo || nombre],
                desc: [
                    descEs,
                    esVegetariano ? `${descEn} (vegetarian)` : descEn,
                    esVegetariano ? `${descKo} (채식 메뉴)` : descKo
                ]
            };

            const producto = Number.isInteger(meta.branch)
                ? new ProductoRegional({ ...datos, branch: meta.branch })
                : new ProductoMenu(datos);
            producto.esVegetariano = esVegetariano;
            return producto;
        })
        .filter(Boolean);

    return dishes;
}
