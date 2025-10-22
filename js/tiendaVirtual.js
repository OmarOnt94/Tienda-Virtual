// --- Clase Base: Producto ---
class Producto {
    #id;
    #nombre;
    #precio;
    #categoria;

    constructor(id, nombre, precio, categoria) {
        this.#id = id;
        this.#nombre = nombre;
        this.#precio = precio;
        this.#categoria = categoria;
    }

    getId() { return this.#id; }
    getNombre() { return this.#nombre; }
    getPrecio() { return this.#precio; }
    getCategoria() { return this.#categoria; }

    calcularImpuesto() {
        return this.#precio * 0.10; // 10% de impuesto base
    }

    mostrarInformacion() {
        const impuesto = this.calcularImpuesto();
        const precioConImpuesto = this.#precio + impuesto;
        return `
            <h2>${this.#nombre}</h2>
            <p>ID: ${this.#id}</p>
            <p>Precio: $${this.#precio.toFixed(2)}</p>
            <p class="categoria">Categoría: ${this.#categoria}</p>
            <p class="impuesto">Impuesto (10%): $${impuesto.toFixed(2)}</p>
            <p>Precio Final: $${precioConImpuesto.toFixed(2)}</p>
        `;
    }
}

// --- Clases Derivadas ---

// 1. Clase Electrónicos
class Electronico extends Producto {
    #marca;
    #modelo;

    constructor(id, nombre, precio, marca, modelo) {
        super(id, nombre, precio, "Electrónicos");
        this.#marca = marca;
        this.#modelo = modelo;
    }

    getMarca() { return this.#marca; }
    getModelo() { return this.#modelo; }

    calcularImpuesto() {
        return this.getPrecio() * 0.15; // 15% de impuesto para electrónicos
    }

    mostrarInformacion() {
        const infoBase = super.mostrarInformacion();
        return `
            ${infoBase}
            <p>Marca: ${this.#marca}</p>
            <p>Modelo: ${this.#modelo}</p>
        `;
    }
}

// 2. Clase Ropa
class Ropa extends Producto {
    #talla;
    #material;

    constructor(id, nombre, precio, talla, material) {
        super(id, nombre, precio, "Ropa");
        this.#talla = talla;
        this.#material = material;
    }

    getTalla() { return this.#talla; }
    getMaterial() { return this.#material; }

    calcularImpuesto() {
        return this.getPrecio() * 0.08; // 8% de impuesto para ropa
    }

    mostrarInformacion() {
        const infoBase = super.mostrarInformacion();
        return `
            ${infoBase}
            <p>Talla: ${this.#talla}</p>
            <p>Material: ${this.#material}</p>
        `;
    }
}

// 3. Clase Alimentos
class Alimento extends Producto {
    #fechaCaducidad;
    #esOrganico;

    constructor(id, nombre, precio, fechaCaducidad, esOrganico) {
        super(id, nombre, precio, "Alimentos");
        this.#fechaCaducidad = fechaCaducidad;
        this.#esOrganico = esOrganico;
    }

    getFechaCaducidad() { return this.#fechaCaducidad; }
    esOrganico() { return this.#esOrganico; }

    calcularImpuesto() {
        if (this.#esOrganico) {
            return 0; // Alimentos orgánicos no tienen impuesto
        }
        return this.getPrecio() * 0.05; // 5% para alimentos no orgánicos
    }

    mostrarInformacion() {
        const infoBase = super.mostrarInformacion();
        return `
            ${infoBase}
            <p>Fecha de Caducidad: ${this.#fechaCaducidad}</p>
            <p>Orgánico: ${this.#esOrganico ? 'Sí' : 'No'}</p>
        `;
    }
}

// --- Lógica para mostrar los productos en el HTML ---
const productosTienda = [
    new Electronico(101, "Smartphone X", 800, "TechBrand", "X-Pro"),
    new Ropa(201, "Camiseta Algodón", 25, "M", "Algodón"),
    new Alimento(301, "Manzanas Orgánicas", 3.50, "2025-07-25", true),
    new Electronico(102, "Auriculares Bluetooth", 99.99, "AudioPro", "HP-200"),
    new Ropa(202, "Jeans Slim Fit", 59.99, "L", "Mezclilla"),
    new Alimento(302, "Pan Integral", 4.20, "2025-07-20", false)
];

const productosContainer = document.getElementById('productos-container');

productosTienda.forEach(producto => {
    const productCard = document.createElement('div');
    productCard.classList.add('producto-card');
    productCard.innerHTML = producto.mostrarInformacion();
    productosContainer.appendChild(productCard);
});