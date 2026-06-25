1. Como primer paso ingresamos a la base de datos y luego a la  coleccion que hemos creado.
![alt text](<Screenshot from 2026-06-25 09-07-28.png>)

2. Seleccionamos el archivo que queremos importar.
![alt text](image.png)

3. Por ultimo seleccionamos la opcion importar.
![alt text](image-1.png)


2. Agregar el siguiente producto:


{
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
}
![alt text](image-14.png)

3. Agregar a todos los productos las siguientes propiedades:

    available: true
    origin: "Importado"
    ![alt text](image-15.png)


4. Realizar las siguientes actualizaciones:


    Producto con sku: A034, actualizar stock a 15.
    ![alt text](image-13.png)

    Producto con sku: A018, cambiar el country del provider a "Colombia".
    ![alt text](image-12.png)

    Producto con sku: A059, agregar un nuevo tag: "oferta".


    Producto con sku: A012, agregar dos nuevos tags: "nuevo", "popular".
    ![alt text](image-11.png)

    Producto con sku: A025, agregar los tags "descuento", "outlet".
    ![alt text](image-10.png)

    Producto llamado "Camiseta Goku Ultra Instinct", cambiar el price a 45000.
    ![alt text](image-9.png)



5. Renombrar la propiedad origin a import_type.
![alt text](image-8.png)

6. Cambiar el import_type a "Nacional" para los productos cuyo proveedor esté en Colombia
![alt text](image-7.png)


7. Crear las siguientes consultas:


    Mostrar los productos de la categoría "Mangas"
    ![alt text](image-6.png)

    Mostrar los productos que tienen un precio mayor a 50000
    //****NO EXISTE NINGUNO MAYOR A 50K****//

    Mostrar los productos que no son de la categoría "Figuras"
    ![alt text](image-5.png)

    Mostrar el sku, name y tags de los productos que tienen calificación mayor a 4.5.
    ![alt text](image-4.png)

    Mostrar sku, name, y price de los productos con stock menor a 5.
    ![alt text](image-2.png)


8. Eliminar la propiedad available de todos los documentos.
    ![alt text](image-16.png)


    


