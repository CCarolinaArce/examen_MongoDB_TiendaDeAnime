//use anime_store: Aqui Seleccionamos y creamos la base de datos.

//Aqui creamos la colleccion Products...
db.createCollection("prodcuts")

//Aqui insertamos toda la data por medio del comando insertMany()
db.products.insertMany([
    {
      "sku": "A001",
      "name": "Figura Luffy Gear 5",
      "category": "Figuras",
      "price": 135000,
      "stock": 5,
      "anime": "One Piece",
      "rating": 4.9,
      "tags": ["coleccionable", "resina"],
      "provider": { "name": "ToeiExpress", "country": "Japón" }
    },
    {
      "sku": "A002",
      "name": "Camiseta Goku Ultra Instinct",
      "category": "Ropa",
      "price": 38000,
      "stock": 12,
      "anime": "Dragon Ball Super",
      "rating": 4.4,
      "tags": ["algodón", "unisex"],
      "provider": { "name": "OtakuDistribuciones", "country": "Colombia" }
    },
    {
      "sku": "A003",
      "name": "Taza Tanjiro Kamado",
      "category": "Accesorios",
      "price": 22000,
      "stock": 0,
      "anime": "Demon Slayer",
      "rating": 4.2,
      "tags": ["cerámica", "color"],
      "provider": { "name": "AnimeGear", "country": "México" }
    },
    {
      "sku": "A004",
      "name": "Póster Levi Ackerman",
      "category": "Pósters",
      "price": 15000,
      "stock": 8,
      "anime": "Attack on Titan",
      "rating": 4.5,
      "tags": ["vinilo", "A3"],
      "provider": { "name": "AnimePosters", "country": "EEUU" }
    },
    {
      "sku": "A005",
      "name": "Manga Jujutsu Kaisen Vol. 1",
      "category": "Mangas",
      "price": 28000,
      "stock": 4,
      "anime": "Jujutsu Kaisen",
      "rating": 4.7,
      "tags": ["impreso", "español"],
      "provider": { "name": "ShueishaLatino", "country": "Colombia" }
    },
    {
      "sku": "A006",
      "name": "Llaveros My Hero Academia Pack",
      "category": "Accesorios",
      "price": 30000,
      "stock": 6,
      "anime": "My Hero Academia",
      "rating": 4.3,
      "tags": ["metal", "pack"],
      "provider": { "name": "OtakuDistribuciones", "country": "Colombia" }
    },
    {
      "sku": "A007",
      "name": "Figura Gojo Satoru",
      "category": "Figuras",
      "price": 150000,
      "stock": 3,
      "anime": "Jujutsu Kaisen",
      "rating": 4.9,
      "tags": ["edición especial"],
      "provider": { "name": "ToeiExpress", "country": "Japón" }
    },
    {
      "sku": "A008",
      "name": "Camiseta Nezuko Chan",
      "category": "Ropa",
      "price": 36000,
      "stock": 10,
      "anime": "Demon Slayer",
      "rating": 4.6,
      "tags": ["manga", "unisex"],
      "provider": { "name": "OtakuDistribuciones", "country": "Colombia" }
    },
    {
      "sku": "A009",
      "name": "Póster Kakashi Hatake",
      "category": "Pósters",
      "price": 18000,
      "stock": 7,
      "anime": "Naruto",
      "rating": 4.4,
      "tags": ["vinilo", "color"],
      "provider": { "name": "AnimePosters", "country": "EEUU" }
    },
    {
      "sku": "A010",
      "name": "Manga One Piece Vol. 100",
      "category": "Mangas",
      "price": 32000,
      "stock": 5,
      "anime": "One Piece",
      "rating": 4.8,
      "tags": ["colección", "impreso"],
      "provider": { "name": "ShueishaLatino", "country": "Colombia" }
    },
    {
      "sku": "A011",
      "name": "Mousepad Anime Variado",
      "category": "Accesorios",
      "price": 25000,
      "stock": 9,
      "anime": "Varios",
      "rating": 4.1,
      "tags": ["gaming", "antideslizante"],
      "provider": { "name": "OtakuDistribuciones", "country": "Colombia" }
    },
    {
      "sku": "A012",
      "name": "Camiseta Ichigo Kurosaki",
      "category": "Ropa",
      "price": 40000,
      "stock": 5,
      "anime": "Bleach",
      "rating": 4.5,
      "tags": ["algodón", "edición limitada"],
      "provider": { "name": "AnimeRopa", "country": "Colombia" }
    },
    {
      "sku": "A013",
      "name": "Llavero Doraemon",
      "category": "Accesorios",
      "price": 12000,
      "stock": 2,
      "anime": "Doraemon",
      "rating": 4.0,
      "tags": ["plástico", "azul"],
      "provider": { "name": "JapanImports", "country": "Japón" }
    },
    {
      "sku": "A014",
      "name": "Figura Sailor Moon",
      "category": "Figuras",
      "price": 98000,
      "stock": 4,
      "anime": "Sailor Moon",
      "rating": 4.3,
      "tags": ["clásico", "colección"],
      "provider": { "name": "OtakuDistribuciones", "country": "Colombia" }
    },
    {
      "sku": "A015",
      "name": "Manga Death Note Vol. 1",
      "category": "Mangas",
      "price": 27000,
      "stock": 6,
      "anime": "Death Note",
      "rating": 4.9,
      "tags": ["español", "clásico"],
      "provider": { "name": "ShueishaLatino", "country": "Colombia" }
    },
    {
      "sku": "A016",
      "name": "Taza Totoro",
      "category": "Accesorios",
      "price": 25000,
      "stock": 1,
      "anime": "My Neighbor Totoro",
      "rating": 4.7,
      "tags": ["cerámica", "cute"],
      "provider": { "name": "GhibliImports", "country": "Japón" }
    },
    {
      "sku": "A017",
      "name": "Camiseta Tokyo Revengers",
      "category": "Ropa",
      "price": 39000,
      "stock": 8,
      "anime": "Tokyo Revengers",
      "rating": 4.4,
      "tags": ["algodón", "negra"],
      "provider": { "name": "OtakuDistribuciones", "country": "Colombia" }
    },
    {
      "sku": "A018",
      "name": "Manga Chainsaw Man Vol. 1",
      "category": "Mangas",
      "price": 30000,
      "stock": 7,
      "anime": "Chainsaw Man",
      "rating": 4.6,
      "tags": ["sangriento", "nuevo"],
      "provider": { "name": "ShueishaLatino", "country": "Japón" }
    },
    {
      "sku": "A025",
      "name": "Camiseta Pikachu Vintage",
      "category": "Ropa",
      "price": 34000,
      "stock": 3,
      "anime": "Pokémon",
      "rating": 4.2,
      "tags": ["retro", "amarilla"],
      "provider": { "name": "AnimeRopa", "country": "Colombia" }
    },
    {
      "sku": "A034",
      "name": "Figura Mikasa Ackerman",
      "category": "Figuras",
      "price": 112000,
      "stock": 9,
      "anime": "Attack on Titan",
      "rating": 4.7,
      "tags": ["colección", "resina"],
      "provider": { "name": "ToeiExpress", "country": "Japón" }
    },
    {
      "sku": "A043",
      "name": "Póster Akatsuki",
      "category": "Pósters",
      "price": 18000,
      "stock": 0,
      "anime": "Naruto",
      "rating": 4.3,
      "tags": ["negro", "vinilo"],
      "provider": { "name": "AnimePosters", "country": "EEUU" }
    }
  ]
  )

//Aqui insertamos 1 documento individualmente.
db.products.insertOne({
    "sku": "A101",
    "name": "Figura Naruto Uzumaki",
    "category": "Figuras",
    "price": 120000,
    "stock": 10,
    "anime": "Naruto",
    "rating": 4.8,
    "tags": ["coleccionable", "resina", "edición especial"],
    "provider": {
      "name": "OtakuDistribuciones",
      "country": "Japón"
    }
  })
//Agregamos las propiedades 'available' y 'origin:
db.products.updateMany({}, {$set: { "available": true, "origin": "Importado"}})

//Actualizamos el stock del producto A034, de 10 a 15.
db.products.updateOne({ "sku": 'A034'}, {$set: {"stock": 15}})

//Actualizamos el pais del producto A018 a Colombia.
db.products.updateOne({ "sku": 'A018'}, {$set: {"provider.country": "Colombia"}})

//Agregamos dos nuevos tags al producto A012 por medio del comando updateOne utilizando los operadores $push e $each.
db.products.updateOne({"sku": 'A012'}, {$push: {"tags": {$each: ["nuevo", "popular"]}}})

//Aca tambien agregamos los tags descuento y outlet al producto A025 por medio de los operados $push e $each.
db.products.updateOne({"sku": 'A025'}, {$push: {"tags": {$each: ["descuento", "outlet"]}}})

//Cambiamos el precio del producto con nombre "Camiseta Goku Ultra Instinct" para que sea 45000.
db.products.updateOne({"name": 'Camiseta Goku Ultra Instinct'}, {$set: {"price": 45000}})

//Aqui renombramos la propiedad origin a import_type con el operando $rename: 
db.products.updateMany({}, { $rename: {"origin": "import_type"}})
 
//Aca cambiamos la propiedad import_type a National para los productos con proveedor en la cidad de COLOMBIA utilizando el operador $set.
db.products.updateMany({"provider.country": 'Colombia'}, {$set: {"import_type": "National"}})

CONSULTAS

//En esta consulta filtramos el codigo para que nos unicamente muestre los productos con la categoria igual a "Mangas".
db.products.find({"category": "Mangas"})

//Aqui filtramos los productos con precio mayor a 50000 utilizando el operador $gt, de los cuales no existe ninguno con ese precio.
db.products.find({"precio": {$gt: 50000}})

//Aca filtramos y mostramos los productos que no tengan o que no sean igual a la cateroria: "FIGURAS" utilizando el operador $ne
db.products.find({ "category": {$ne: 'Figuras'}})

//En esta consulta mostramos el sku, nombre y tags de todos los productos que contengan 1 rating mayor a 4.5, filtrando solamente 10 productos con calificacion mayor a 4.5 como resultado, y utilizando el operador $gt
db.products.find({ "rating": {$gt: 4.5}}, {"sku": 1, "name": 1, "price": 1, "_id": 0})


//Aca filtramos solamente las propiedades sku, name, y precio de los productos con stock menos a 5, utilizando el operador $lt, y dejando como resultado solo 8 productos filtrados.
db.products.find({"stock": {$lt: 5}}, {"sku": 1, "name": 1, "price": 1, "_id": 0})

//Eliminamos la propiedad 'available' de todos los productos.
db.prodcuts.updateMany({}, {$unset: {"available": ""}})

//En esta consulta eliminamos de la propiedad 'tags' el valor descuento del producto A025 utilizando el operador $unset.
db.products.updateOne({"sku": 'A025'}, {$unset: {"tags": 'Descuento'}})

//Por otro lado, eliminamos los elementos 'nuevo' y 'popular' del producto A012, utilizando los operadores $unset e $each
db.products.updateOne({"sku": 'A012'}, {$unset: {"tags": {$each: ["nuevo", "popular"]}}})

//Aca utilizamos la funcion deleteONe() solo para eliminar el producto A043.
db.products.deleteOne({"sku": 'A043'})

//Por ultimo eliminamos de todos los prodcutos cuyo stock sea igual a 0 utilizando la funcion updateMany().......
db.products.updateMany({}, {"stock": 0})