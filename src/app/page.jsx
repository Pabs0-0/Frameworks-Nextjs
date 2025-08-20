import Image from "next/image";

export default function Home() {

  //Ejercio 1
  const productos = [
  { id: 1,
    nombre: "Camiseta",
    precio: 25,
    categoria: { id: 1, nombre: "Ropa" }
  },
  { id: 2,
    nombre: "Zapatos deportivos",
    precio: 60,
    categoria: { id: 2, nombre: "Calzado" }
  },
  { id: 3,
    nombre: "Gorra",
    precio: 15,
    categoria: { id: 1, nombre: "Ropa" } 
  },
  { id: 4,
    nombre: "Pantalón",
    precio: 40,
    categoria: { id: 1, nombre: "Ropa" } 
  },
  { id: 5,
    nombre: "Bolso",
    precio: 30,
    categoria: { id: 3, nombre: "Accesorios" } 
  },
  ];

  //Ejercicio 2
  const usuarios = [
  { id: 1, nombre: "Ana", direccion: { calle: "Calle 10", ciudad: "Bogotá", pais: "Colombia"
  } },
  { id: 2, nombre: "Luis", direccion: { calle: "Av. Reforma", ciudad: "Ciudad de México",
  pais: "México" } },
  { id: 3, nombre: "Marta", direccion: { calle: "Gran Vía", ciudad: "Madrid", pais: "España"
  } },
  { id: 4, nombre: "John", direccion: { calle: "Main St", ciudad: "New York", pais: "USA" }
  },
  { id: 5, nombre: "Pedro", direccion: { calle: "Rua Augusta", ciudad: "Lisboa", pais:
  "Portugal" } },
  ];

  //Ejercicio 3
  const cursos = [
  { id: 1,
    nombre: "React",
    modulos: [{ nombre: "Componentes" }, { nombre: "Hooks" }]
  },
  { id: 2,
    nombre: "Next.js",
    modulos: [{ nombre: "SSR" },{ nombre: "Static Props" }] 
  },
  { id: 3,
    nombre: "Node.js",
    modulos: [{ nombre: "Express" },{ nombre: "Middlewares" }]
  },
  { id: 4,
    nombre: "Django",
    modulos: [{ nombre: "Modelos" },{ nombre: "Templates" }] 
  },
  { id: 5,
    nombre: "Flutter",
    modulos: [{ nombre: "Widgets" },{ nombre: "StateManagement" }] 
  },
  ];

  //Ejercicio 4
  const pedidos = [
  { id: 1,
    cliente: "Ana",
    productos: [{ nombre: "Camiseta", cantidad: 2 }, { nombre: "Gorra", cantidad: 1 }]
  },
  { id: 2,
    cliente: "Luis",
    productos: [{ nombre: "Zapatos", cantidad: 1 }, { nombre: "Bolso", cantidad: 2 }]
  },
  { id: 3,
    cliente: "Marta",
    productos: [{ nombre: "Pantalón", cantidad: 3 }]
  },
  { id: 4,
    cliente: "John",
    productos: [{ nombre: "Sudadera", cantidad: 1 }, { nombre:"Gorra", cantidad: 2 }]
  },
  { id: 5,
    cliente: "Pedro",
    productos: [{ nombre: "Camiseta", cantidad: 5 }] 
  },
  ];

  //Ejercicio 5
  const blogs = [
  {
    id: 1,
    titulo: "Aprendiendo React",
    autor: { nombre: "Ana", pais: "Colombia" },
    categorias: ["JavaScript", "Frontend"],
    comentarios: [
      {
        usuario: "Luis",
        texto: "Muy útil",
        respuestas: [
          {
            usuario: "Marta",
            texto: "Totalmente de acuerdo",
            reacciones: [
              {
                tipo: "like",
                usuario: { nombre: "Pedro", rol: "Estudiante" }
              },
              {
                tipo: "love",
                usuario: { nombre: "John", rol: "Desarrollador" }
              }
            ]
          }
        ]
      }
    ]
  },
  {
    id: 2,
    titulo: "Next.js SSR",
    autor: { nombre: "Luis", pais: "México" },
    categorias: ["JavaScript", "SSR"],
    comentarios: [
      {
        usuario: "Marta",
        texto: "Interesante",
        respuestas: [
          {
            usuario: "Ana",
            texto: "Lo probaré",
            reacciones: [
              {
                tipo: "like",
                usuario: { nombre: "Luis", rol: "Frontend Dev" }
              }
            ]
          }
        ]
      }
    ]
  },
  {
    id: 3,
    titulo: "Node.js API",
    autor: { nombre: "John", pais: "USA" },
    categorias: ["Backend", "API"],
    comentarios: [
      {
        usuario: "Pedro",
        texto: "Me sirvió mucho",
        respuestas: [
          {
            usuario: "Luis",
            texto: "Gracias por compartir",
            reacciones: [
              {
                tipo: "clap",
                usuario: { nombre: "Ana", rol: "Fullstack Dev" }
              }
            ]
          }
        ]
      }
    ]
  },
  {
    id: 4,
    titulo: "Django ORM",
    autor: { nombre: "Marta", pais: "España" },
    categorias: ["Backend", "Python"],
    comentarios: [
      {
        usuario: "Ana",
        texto: "Claro y conciso",
        respuestas: [
          {
            usuario: "John",
            texto: "Lo usaré en mi proyecto",
            reacciones: [
              {
                tipo: "like",
                usuario: { nombre: "Luis", rol: "Backend Dev" }
              }
            ]
          }
        ]
      }
    ]
  },
  {
    id: 5,
    titulo: "Flutter Widgets",
    autor: { nombre: "Pedro", pais: "Portugal" },
    categorias: ["Mobile", "UI"],
    comentarios: [
      {
        usuario: "Luis",
        texto: "Genial explicación",
        respuestas: [
          {
            usuario: "Marta",
            texto: "Muy claro todo",
            reacciones: [
              {
                tipo: "love",
                usuario: { nombre: "Ana", rol: "UI Designer" }
              }
            ]
          }
        ]
      }
    ]
  }
];

  return (
    <div>
      /*Ejercicio 1*/
      {
        productos.map((valor,i)=> (
          <div key={i}>
            <h1>Prenda: {valor.nombre}, precio: {valor.precio}, categoria: {valor.categoria.nombre}</h1>
          </div>
        )
      )
      }
  
    /*Ejercicio 2*/
      {
        usuarios.map((valor, i)=> (
          <div key={i}>
            <h1>Nombre usuario: {valor.nombre}, Direccion: {valor.direccion.calle},
                ciudad: {valor.direccion.ciudad}, Pais: {valor.direccion.pais}</h1>
          </div>
        )
      )
      }

    /*Ejercicio 3*/
      {
        cursos.map((valor, i)=> (
          <div key={i}>
            <h1>Nombre curso: {valor.nombre}, modulos: {valor.modulos.map((segundovalor, l)=>(
              <div key={l}>
                <h1> {segundovalor.nombre}</h1>
              </div>
            )
          )
            }</h1>

          </div>
        )
      )
      }
    
    /*Ejercicio 4*/
      {
        pedidos.map((valor, i)=> (
          <div key={i}>
            <h1>Nombre cliente: {valor.cliente}, productos: {valor.productos.map((segundovalor, r)=>(
              <div key={r}>
                <h1>{segundovalor.nombre}, cantidad: {segundovalor.cantidad} </h1>
              </div>
            )
          )
            }</h1>
          </div>
        )
      )
      }

    /*Ejercicio 5*/
    {
      blogs.map((valor,i)=>(
        <div key={i}>
          <h1>
            Titulo obra: {valor.titulo},
            autor obra: {valor.autor.nombre},
            pais de origen: {valor.autor.pais},
            categorias:{valor.categorias.map((segundovalor, v)=>(
              <div key={v}>
                <h1>{segundovalor}</h1>
              </div>
            )
          )
        }
            comentarios:{valor.comentarios.map((tercervalor,c)=>(
              <div key={c}>
                <h1>user:{tercervalor.usuario},
                    texto: {tercervalor.texto},
                    respuestas: {tercervalor.respuestas.map((cuartovalor, m)=>(
                      <div key={m}>
                        <h1>
                          usuarios: {cuartovalor.usuario},
                          texto: {cuartovalor.texto},
                          reacciones: {cuartovalor.reacciones.map((quintovalor, k)=>(
                            <div key={k}>
                              <h1>
                                tipo: {quintovalor.tipo},
                                usuario: {quintovalor.usuario.nombre},
                                rol: {quintovalor.usuario.rol}
                              </h1>
                            </div>
                          )
                        )
                      }
                        </h1>
                      </div>
                    )
                  )
                }
                </h1>
              </div>
            )
          )
        }
        </h1>
        </div>
      )
    )
    }

    </div>

  );
}
