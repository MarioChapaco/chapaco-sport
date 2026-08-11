# Chapaco Sport — Catálogo de Prendas

Proyecto web con **React + Firebase**.

Equipo:
- **Adrian Burgos** → Módulo Admin, Autenticación y Base de Datos (Firebase)
- **Rocio Cruz** → Módulo Cliente, Interfaces y Estado del Carrito
---
## 1. Requisitos previos
Antes de tocar código, instalar:
1. **Node.js** (versión 18 o superior).
   Verificar con:
   node -v
   npm -v
2. **Git**. Verificar con:
   git -v
   Al instalar Git en Windows, se instala también **Git Bash**, una terminal que entiende comandos tipo Linux (`mkdir -p`, `rm -rf`, etc). **Usar siempre Git Bash** para los comandos de este proyecto.
3. Una cuenta de **GitHub** y acceso al repositorio (invitación como colaborador).
4. Una cuenta de **Google** con acceso al proyecto de **Firebase**.
---

## 2. Clonar el proyecto (PRIMERA VEZ)
git clone https://github.com/USUARIO/chapaco-sport.git
cd chapaco-sport
npm install

`npm install` descarga todas las dependencias (React, Firebase, etc.) que están listadas en `package.json`. Esto hay que correrlo cada vez que el `package.json` cambie (por ejemplo, si el otro instaló una librería nueva).

## 3. Variables de entorno (Firebase)
El archivo `.env` con las credenciales de Firebase **no se sube a GitHub** (por seguridad, está en `.gitignore`). Van a compartirse ese archivo por WhatsApp/Drive una sola vez, y cada uno lo pega en la raíz del proyecto:

VITE_FIREBASE_API_KEY=...
VITE_FIREBASE_AUTH_DOMAIN=...
VITE_FIREBASE_PROJECT_ID=...
VITE_FIREBASE_STORAGE_BUCKET=...
VITE_FIREBASE_MESSAGING_SENDER_ID=...
VITE_FIREBASE_APP_ID=...

Sin este archivo, el proyecto corre pero no puede conectarse a Firebase (van a ver errores de conexión en la consola del navegador).

---

## 4. Correr el proyecto en local
npm run dev
Esto levanta un servidor local (normalmente en `http://localhost:5173`). Se queda corriendo en la terminal — para pararlo, `Ctrl + C`.
Cada vez que guardan un archivo, el navegador se actualiza solo (hot reload). No hace falta reiniciar el comando.

## 5. Estructura de carpetas — qué va en cada lugar
src/
├── componentes/
│   ├── comun/       → Piezas reutilizables por ambos: Botón, Modal, Loader, Input
│   ├── cliente/     → Componentes SOLO de la tienda pública (trabaja Chio)
│   └── admin/       → Componentes SOLO del panel administrativo (trabaja Adriancho)
│
├── paginas/
│   ├── cliente/     → Pantallas completas de la tienda (Inicio, Catálogo, Detalle, Carrito)
│   └── admin/       → Pantallas completas del admin (Login, Gestión de productos, etc.)
│
├── contextos/       → Estado global compartido entre componentes (carrito, sesión de usuario)
├── hooks/           → Lógica reutilizable (ej: usarCarrito, usarProductos)
├── servicios/       → Todo lo que habla con Firebase (leer/escribir datos, subir imágenes)
├── rutas/           → Configuración de qué URL muestra qué página
├── utilidades/       → Funciones sueltas de apoyo (formatear precio, armar mensaje de WhatsApp)
├── estilos/         → CSS global y variables de diseño (colores, fuentes de Figma)
└── activos/         → Imágenes, íconos, logo

**Regla simple para no pisarse el trabajo:**
- Si estás tocando algo dentro de `.../cliente/` o `.../admin/`, es zona "de cada uno".
- Si estás tocando `comun/`, `contextos/`, `App.jsx`, `firebaseConfig.js` — avisar al otro antes, porque es zona compartida y ahí es más fácil generar conflictos.

### ¿Por qué las carpetas separan "componentes" de "páginas"?

- **Componente** = una pieza chica y reutilizable (ej: `TarjetaProducto.jsx` se usa muchas veces dentro del catálogo).
- **Página** = una pantalla completa que arma varios componentes juntos (ej: `Catalogo.jsx` usa `FiltrosCatalogo.jsx` + varias `TarjetaProducto.jsx`).
---

## 6. Convención de nombres

| Tipo de archivo                                    | Formato                                       | Ejemplo                                                 |
|----------------------------------------------------|-----------------------------------------------|---------------------------------------------------------|
| Componentes y Páginas (`.jsx`)                     | PascalCase                                    | `TarjetaProducto.jsx`, `GestionProductos.jsx`           |
| Carpetas                                           | camelCase (minúscula al inicio)               | `componentes/`, `activos/imagenes/`                     |
| Servicios, hooks, utilidades (`.js`)               | camelCase                                     | `productosServicio.js`, `usarCarrito.js`                |
| Variables y funciones dentro del código            | camelCase                                     | `const precioFinal = ...`, `function calcularSubtotal()`|
| Constantes fijas (que nunca cambian)               | MAYUSCULAS_CON_GUION_BAJO                     | `const IVA_PORCENTAJE = 0.13`                           |
| Componentes de React (nombre de función)           | PascalCase, igual que el archivo              | `function TarjetaProducto() { ... }`                    |

**Todo el código (nombres de variables, funciones, comentarios) en español**. Ejemplo:
// Bien
const [productos, establecerProductos] = useState([]);
function calcularSubtotal(items) { ... }

// Evitar
const [products, setProducts] = useState([]);
function calculateSubtotal(items) { ... }

---

## 7. Git y GitHub 
### 7.1 ¿Qué es una rama (branch)?
Una rama es una "copia paralela" del código donde podés trabajar sin afectar la versión principal. Cuando terminás y estás seguro de que funciona, "juntás" (merge) tu rama con la principal.
Usamos 3 tipos de rama:
- `main`: Versión **estable**, la que se muestra al cliente / se despliega en vivo. Nadie escribe directo acá, solo llegan cambios ya probados desde `develop`
- `develop`: Versión de **trabajo en conjunto**, donde se juntan las funcionalidades de ambos antes de pasar a `main`. Nadie escribe directo tampoco — llegan cambios desde ramas `feature/`
- `feature/nombre-de-la-tarea`: Rama **individual** para una tarea puntual (ej: hacer el login). La persona que está haciendo esa tarea es quien lo toca directamente.

**Analogía simple:** `main` es el borrador final que se entrega. `develop` es el borrador en construcción compartido. `feature/...` es tu hoja borrador personal para una tarea, que después pegás en el borrador compartido.
### 7.2 Flujo de trabajo día a día
Cada vez que empiezan una tarea nueva:

# 1. Asegurarse de estar parado en develop y traer lo último
git checkout develop
git pull origin develop
# 2. Crear una rama nueva para la tarea (nombre corto y descriptivo)
git checkout -b feature/login-admin
Mientras trabajan, van guardando avances (commits) las veces que quieran:

git add .
git commit -m "feat: formulario de login con validacion de campos"

Cuando terminan la tarea (o el día) y quieren subir su avance:

git push -u origin feature/login-admin

La primera vez hay que usar `-u origin nombre-rama` (esto "conecta" tu rama local con GitHub). Las siguientes veces alcanza con `git push`.

### 7.3 Juntar el trabajo (Pull Request)
No se hace `merge` directo por consola para evitar errores. Se hace desde GitHub:
1. Entrar al repositorio en GitHub.
2. Va a aparecer un aviso: *"feature/login-admin tuvo cambios recientes"* → click en **Compare & pull request**.
3. Verificar que diga: base `develop` ← compare `feature/login-admin`.
4. Escribir un título corto, click en **Create pull request**.
5. El otro compañero revisa los cambios (aunque sea rápido) y aprieta **Merge**.
6. Borrar la rama `feature/...` una vez mergeada (GitHub lo ofrece con un botón).
Cuando `develop` esté probado y estable (antes de cada reunión con el cliente), se repite el mismo proceso pero de `develop` hacia `main`.
### 7.4 Comandos que van a usar todo el tiempo
git status              # Ver qué archivos cambiaron
git pull origin develop # Traer los cambios que subió el otro
git add .                # Marcar todos los cambios para guardar
git commit -m "mensaje"  # Guardar un "punto de avance" con descripción
git push                 # Subir tus commits a GitHub
git checkout develop     # Cambiar a la rama develop
git checkout -b nombre   # Crear y cambiar a una rama nueva
git log --oneline        # Ver el historial de commits
### 7.5 ¿Qué hacer si hay un conflicto?
Un conflicto pasa cuando los dos tocaron **las mismas líneas** de un mismo archivo. Git no sabe cuál versión dejar y lo marca así en el archivo:

<<<<<<< HEAD
código de tu rama
=======
código de la otra rama
>>>>>>> feature/otra-rama

Hay que abrir el archivo, decidir manualmente qué queda (o una mezcla de ambos), borrar esas líneas de `<<<<<<<`, `=======`, `>>>>>>>`, guardar, y:

git add .
git commit -m "fix: resolver conflicto en X archivo"

**Cómo evitarlos casi siempre:** avisarse por chat qué archivo va a tocar cada uno antes de empezar, sobre todo en zonas compartidas (`App.jsx`, `contextos/`, `firebaseConfig.js`), y hacer `git pull origin develop` seguido para no acumular diferencias grandes.

### 7.6 Convención de mensajes de commit

Prefijo según el tipo de cambio, para que el historial se entienda de un vistazo:

| Prefijo     | Cuándo usarlo                                          | Ejemplo                                               |
|-------------|--------------------------------------------------------|-------------------------------------------------------|
| `feat:`     | Funcionalidad nueva                                    | `feat: CRUD de marcas en panel admin`                 |
| `fix:`      | Corregir un error                                      | `fix: el carrito no actualizaba el subtotal`          |
| `style:`    | Cambios visuales/CSS, sin lógica nueva                 | `style: aplicar colores de Figma al header`           |
| `refactor:` | Reordenar/limpiar código sin cambiar el comportamiento | `refactor: separar lógica del carrito en hook aparte` |
| `chore:`    | Configuración, dependencias, tareas de mantenimiento   | `chore: instalar react-router-dom`                    |
