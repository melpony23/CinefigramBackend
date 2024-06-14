# AMIMIR_backend
Aca se encuentra la documentación para la instalación de la BDD y la API.

## Documentacion API
La documentacion de la API se encuentra en el siguiente link:
https://documenter.getpostman.com/view/29194706/2sA3XQghFe#6854c209-06bd-4e69-91a2-33604823e65f

## Postgres
Comandos necesarios para inicializar la base de datos con postgres.
```
1. Inicializar psql: sudo -u postgres psql (En terminal)
2. Crear el usuario de postgres: sudo -u postgres createuser --superuser amimir (terminal)
3. Crear la base de datos: sudo -u postgres createdb amimir_db (En terminal)
4. Crear la clave del usuario:  ALTER USER amimir WITH PASSWORD '12345678'; (En postgres)
5. Conectarse a la base de datos: psql -U amimir -d amimir_db -h 127.0.0.1 (En terminal)
```
## Entorno
Una vez creada la base de datos e inicializado psql, se debe crear un archivo `.env`

```
1. El usuario es 'amimir'
2. La contraseña es '12345678'
3. El nombre de la base de datos 'amimir_db'
4. El host es 127.0.0.1
5. El puerto es 3000
```
El archivo `.env` esta en el siguiente formato:
```
DB_USERNAME= amimir
DB_PASSWORD= 12345678
DB_NAME= amimir_db
DB_HOST= 127.0.0.1
PORT= 3000
JWT_SECRET = secreto_jwt_amimir_seguro
```
## Sequelize

Comandos de terminal necesarios para generar los modelos y las migraciones de la base de datos.

### Crear Modelos y Relaciones

Para crear los modelos se usa el siguiente comando de sequelize
```
yarn sequelize-cli model:generate --name [nombre] --attributes [atributos] 
```
Este comando crea automaticamente las migraciones para cada modelo. Para agregar dependencias, asociaciones u  otros factores, se trabajo en los archivos correspondientes directamente.
### Entidades
```
#Usuarios: (los atributos de seguidor y seguidores se obtienen mediante un metodo, asi que no van en la base de datos. El metodo consulta la relacion usuario-seguidor.)
yarn sequelize-cli model:generate --name Usuario --attributes username:string,email:string,contraseña:string,fotoPerfil:string,descripcion:text,verificacion:boolean,esAdmin:boolean

#Peliculas
yarn sequelize-cli model:generate --name Pelicula --attributes titulo:string,imagen:string,sinopsis:text,fechaEstreno:date,ranking:float,genero:string,director:string,cast:string,clasificacion:string

#Reviews (Las foraign keys se agregan manualmente (usuario.id y pelicula.id))
yarn sequelize-cli model:generate --name Review --attributes titulo:string,texto:text,likes:integer,estado:string,fecha:date,dislikes:integer

#Comentarios (Las foraign keys se agregan manualmente (usuario.id y review.id))
yarn sequelize-cli model:generate --name Comentario --attributes texto:text,likes:integer,dislikes:integer,estado:string

#Playlist(La foraign key a usuario se agrega  manualmente, el atributo de cantPeliculas es un metodo, asi que no va en la base de datos y se agrega manualmente)
yarn sequelize-cli model:generate --name Playlist --attributes titulo:string,likes:integer,descripcion:text,dislikes:integer,esPublica:boolean

#Logros (Falta el atributo de "rareza, pero como este sera un metodo para calcular cuantos usuarios lo tienen, no se almacena en la base de datos")
yarn sequelize-cli model:generate --name Logro --attributes titulo:string,descripcion:text,logo:string

```
### Relaciones (migraciones)

Ademas de los modelos de las entidades, se deben crear tablas para las relaciones que existen entre estos. Como no se necesita crear un modelo para la relacion, estas se crean mediante migraciones para agregar las tablas correspondientes a la base de datos. Para hacer una migracion se utiliza el siguiente comando:
```
 yarn sequelize-cli migration:generate --name [nombre]
```
Las dependencias, asociaciones y configuracion extra de la migracion se agrega manualmente.

### Migraciones
```
# Tabla para relacionar que peliculas tiene una playlist
yarn sequelize-cli migration:generate --name create-playlist-pelicula

# Tabla para relacionar que playlists le gustan a un usuario
yarn sequelize-cli migration:generate --name create-playlist-usuario

# Tabla para relacionar que logro tiene un usuario
yarn sequelize-cli migration:generate --name create-logro-usuario

# Tabla para relacionar que un usuario tiene un seguidor
yarn sequelize-cli migration:generate --name create-usuario-seguidor
```
Para correr todas las migraciones se utiliza el siguiente comando:
```
yarn sequelize-cli db:migrate
```
### Seeds
Para generar las seeds se usa el comando:
```
yarn sequelize-cli seed:generate --name [nombre]
#ejemplo:
yarn sequelize-cli seed:generate --name [create-pelicula-seed]
```

Por si las seed quedaron ejecutadas, primero se deshacen con el siguiente comando:
```
yarn sequelize-cli db:seed:undo:all
```
Para correr las seeds:
```
yarn sequelize-cli db:seed:all
```
