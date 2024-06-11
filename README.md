# AMIMIR_backend
backend

### Entidades
```
#Usuarios:
yarn sequelize-cli model:generate --name Usuario --attributes username:string,email:string,contraseña:string,fotoPerfil:string,descripcion:text,seguidos:integer,seguidores:integer,verificacion:boolean,esAdmin:boolean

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
```
Para correr todas las migraciones se utiliza el siguiente comando:
```
yarn sequelize-cli db:migrate
```
### Seeds
Para generar las seeds use los  comandos:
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
