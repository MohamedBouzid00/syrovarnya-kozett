import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const estado = defineCollection({
  loader: glob({ pattern: '**/*.json', base: './src/content/estado' }),
  schema: z.object({
    semanaTexto: z.string(),
    mensajePrincipal: z.string(),
    loteActivo: z.array(
      z.object({
        item: z.string(),
        estado: z.enum(['В наличии', 'Осталось мало', 'Под заказ', 'Скоро']),
        detalle: z.string(),
      })
    ),
    estacionActual: z.enum(['vesna', 'leto', 'osen', 'zima']),
    maduracionBodega: z.array(
      z.object({
        queso: z.string(),
        diasActuales: z.number(),
        diasTotales: z.number(),
        listoFecha: z.string(),
        notas: z.string(),
      })
    ).optional(),
  }),
});

const productos = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/productos' }),
  schema: z.object({
    title: z.string(),
    categoria: z.enum(['Сыры и масло', 'Мёд и пасека', 'Фермерский двор']),
    origen: z.string(),
    precio: z.string(),
    unidad: z.string(),
    disponibilidad: z.enum(['В наличии', 'Малая партия', 'По сезону']),
    maridaje: z.string(),
    pasosOrigen: z.array(z.string()),
    orden: z.number(),
  }),
});

const visitas = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/visitas' }),
  schema: z.object({
    title: z.string(),
    duracion: z.string(),
    idealPara: z.string(),
    precio: z.string(),
    incluye: z.array(z.string()),
    destacado: z.string(),
    orden: z.number(),
  }),
});

const blog = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/blog' }),
  schema: z.object({
    title: z.string(),
    excerpt: z.string(),
    image: z.string().optional(),
    pubDate: z.string(),
    part: z.string().optional(),
    orden: z.number(),
  }),
});

const faq = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/faq' }),
  schema: z.object({
    question: z.string(),
    orden: z.number(),
  }),
});


const categoriasRecetas = defineCollection({
  loader: glob({ pattern: '**/*.json', base: './src/content/categorias-recetas' }),
  schema: z.object({
    slug: z.string(),
    nombre: z.string(),
    orden: z.number(),
  }),
});

const recetas = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/recetas' }),
  schema: z.object({
    title: z.string(),
    subtituloCinta: z.string().optional(),
    categoriaSlug: z.string(),
    tiempo: z.string(),
    porciones: z.string(),
    temperatura: z.string().optional(),
    horneado: z.string().optional(),
    excerpt: z.string(),
    image: z.string().optional(),
    ingredientesGranja: z.array(z.string()),
    ingredientesBase: z.array(z.string()).optional(),
    ingredientesTabla: z.array(z.object({
      nombre: z.string(),
      cantidad: z.string(),
      nota: z.string().optional(),
    })).optional(),
    secretos: z.array(z.object({
      titulo: z.string(),
      texto: z.string(),
    })).optional(),
    orden: z.number(),
  }),
});


const habitantes = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/habitantes' }),
  schema: z.object({
    nombre: z.string(),
    zona: z.enum(['Козий двор', 'Корова и птичник', 'Пасека Бакфаст', 'Огород и луга']),
    razaOTipo: z.string(),
    edadODato: z.string(),
    caracter: z.string(),
    favorito: z.string(),
    image: z.string().optional(),
    orden: z.number(),
  }),
});


const diario = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/diario' }),
  schema: z.object({
    fecha: z.string(),
    etiqueta: z.string(),
    titulo: z.string().optional(),
    imagenes: z.array(z.string()).optional(),
  }),
});

export const collections = { estado, productos, visitas, blog, faq, categoriasRecetas, recetas, habitantes, diario };
