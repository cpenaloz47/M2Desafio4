const propiedades_alquiler = [
  {
    nombre: "Moderno Apartamento Vista Panorámica",
    imagen: "https://images.pexels.com/photos/279746/pexels-photo-279746.jpeg",
    descripcion: "Apartamento con excelente iluminación natural, terraza grande y vista a la ciudad.",
    ubicacion: "Providencia, Santiago",
    habitaciones: 3,
    costo: 750000,
    smoke: false,
    pets: true
  },
  {
    nombre: "Casa Tradicional con Jardín",
    imagen: "https://images.pexels.com/photos/106399/pexels-photo-106399.jpeg",
    descripcion: "Casa clásica con patio trasero, ideal para familias, con árboles y mucho espacio exterior.",
    ubicacion: "Ñuñoa, Santiago",
    habitaciones: 4,
    costo: 1200000,
    smoke: true,
    pets: true
  },
  {
    nombre: "Loft Minimalista en el Centro",
    imagen: "https://images.pexels.com/photos/323705/pexels-photo-323705.jpeg",
    descripcion: "Espacio abierto tipo loft, diseño minimalista, cerca del transporte público.",
    ubicacion: "Santiago Centro",
    habitaciones: 1,
    costo: 500000,
    smoke: false,
    pets: false
  },
  {
    nombre: "Casa Familiar Suburbana",
    imagen: "https://images.pexels.com/photos/211763/pexels-photo-211763.jpeg",
    descripcion: "Casa grande con garaje, jardín delantero y trasero, ambiente tranquilo.",
    ubicacion: "La Reina, Santiago",
    habitaciones: 5,
    costo: 1500000,
    smoke: true,
    pets: true
  },
  {
    nombre: "Departamento Moderno con Amenidades",
    imagen: "https://images.pexels.com/photos/271624/pexels-photo-271624.jpeg",
    descripcion: "Departamento moderno en edificio con piscina, gimnasio y seguridad 24h.",
    ubicacion: "Las Condes, Santiago",
    habitaciones: 2,
    costo: 900000,
    smoke: false,
    pets: true
  },
  {
    nombre: "Casa de Campo Acogedora",
    imagen: "https://images.pexels.com/photos/259588/pexels-photo-259588.jpeg",
    descripcion: "Hermosa casa de campo rodeada de naturaleza, ideal para descansar los fines de semana.",
    ubicacion: "Pirque, Región Metropolitana",
    habitaciones: 3,
    costo: 650000,
    smoke: true,
    pets: true
  },
  {
    nombre: "Departamento Compacto y Funcional",
    imagen: "https://images.pexels.com/photos/439391/pexels-photo-439391.jpeg",
    descripcion: "Departamento pequeño pero bien distribuido, perfecto para estudiantes o parejas jóvenes.",
    ubicacion: "Estación Central, Santiago",
    habitaciones: 1,
    costo: 400000,
    smoke: false,
    pets: false
  },
  {
    nombre: "Casa de Lujo con Piscina",
    imagen: "https://images.pexels.com/photos/261146/pexels-photo-261146.jpeg",
    descripcion: "Amplia casa con diseño moderno, piscina privada y quincho para asados.",
    ubicacion: "Vitacura, Santiago",
    habitaciones: 6,
    costo: 2500000,
    smoke: true,
    pets: true
  },
  {
    nombre: "Departamento Estudio Económico",
    imagen: "https://images.pexels.com/photos/271743/pexels-photo-271743.jpeg",
    descripcion: "Estudio práctico y económico, cercano a metro y supermercados.",
    ubicacion: "San Miguel, Santiago",
    habitaciones: 1,
    costo: 350000,
    smoke: false,
    pets: true
  }
];


const propiedades_venta = [
  {
    nombre: "Casa Moderna con Terraza",
    imagen: "https://images.pexels.com/photos/276724/pexels-photo-276724.jpeg",
    descripcion: "Casa de diseño contemporáneo con amplia terraza y ventanales panorámicos.",
    ubicacion: "Lo Barnechea, Santiago",
    habitaciones: 4,
    costo: 125000000,
    smoke: true,
    pets: true
  },
  {
    nombre: "Departamento en Edificio Nuevo",
    imagen: "https://images.pexels.com/photos/323780/pexels-photo-323780.jpeg",
    descripcion: "Departamento a estrenar en edificio con áreas comunes y seguridad 24 horas.",
    ubicacion: "Ñuñoa, Santiago",
    habitaciones: 2,
    costo: 85000000,
    smoke: false,
    pets: true
  },
  {
    nombre: "Casa Estilo Mediterráneo",
    imagen: "https://images.pexels.com/photos/259600/pexels-photo-259600.jpeg",
    descripcion: "Casa espaciosa estilo mediterráneo con jardín y piscina.",
    ubicacion: "Chicureo, Colina",
    habitaciones: 5,
    costo: 210000000,
    smoke: true,
    pets: true
  },
  {
    nombre: "Departamento Estudio Amoblado",
    imagen: "https://images.pexels.com/photos/1643383/pexels-photo-1643383.jpeg",
    descripcion: "Pequeño estudio amoblado ideal como primera inversión.",
    ubicacion: "Santiago Centro",
    habitaciones: 1,
    costo: 55000000,
    smoke: false,
    pets: false
  },
  {
    nombre: "Casa de Campo con Quincho",
    imagen: "https://images.pexels.com/photos/259588/pexels-photo-259588.jpeg",
    descripcion: "Amplia casa de campo con quincho techado y áreas verdes.",
    ubicacion: "Paine, Región Metropolitana",
    habitaciones: 3,
    costo: 98000000,
    smoke: true,
    pets: true
  },
  {
    nombre: "Penthouse de Lujo",
    imagen: "https://images.pexels.com/photos/323705/pexels-photo-323705.jpeg",
    descripcion: "Penthouse con vista panorámica, jacuzzi en la terraza y finas terminaciones.",
    ubicacion: "Las Condes, Santiago",
    habitaciones: 4,
    costo: 450000000,
    smoke: false,
    pets: true
  },
  {
    nombre: "Casa Rústica en la Montaña",
    imagen: "https://images.pexels.com/photos/259957/pexels-photo-259957.jpeg",
    descripcion: "Casa de madera rodeada de naturaleza, perfecta para desconectarse.",
    ubicacion: "Farellones, Región Metropolitana",
    habitaciones: 3,
    costo: 110000000,
    smoke: true,
    pets: true
  },
  {
    nombre: "Departamento Familiar con Balcón",
    imagen: "https://images.pexels.com/photos/439391/pexels-photo-439391.jpeg",
    descripcion: "Departamento amplio con balcón y excelente conectividad.",
    ubicacion: "La Florida, Santiago",
    habitaciones: 3,
    costo: 95000000,
    smoke: false,
    pets: true
  },
  {
    nombre: "Casa Grande con Piscina",
    imagen: "https://images.pexels.com/photos/2102587/pexels-photo-2102587.jpeg",
    descripcion: "Casa amplia con piscina, jardín trasero y estacionamiento para 3 autos.",
    ubicacion: "Peñalolén, Santiago",
    habitaciones: 5,
    costo: 185000000,
    smoke: true,
    pets: true
  }
];
