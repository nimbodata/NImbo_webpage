# Publicación programada del blog

Un post se muestra (listado, home, página del post, prerender y `dist/sitemap.xml`) solo si su fecha es
`<= hoy` en `America/Argentina/Buenos_Aires`. Un post con fecha futura da redirección a `/blog`, no se
prerenderiza y no está en el sitemap. Los enlaces internos de posts publicados a posts todavía programados
se muestran como texto sin link hasta que salga el destino.

- Código: `src/data/blog.js` (`SCHEDULE`, `hoyArgentina`, `publicados`) y `scripts/prerender.mjs`.
- El filtro se aplica **en el build** (`scripts/blog-schedule.mjs`, plugin de Vite): el bundle del navegador y el prerender solo
  contienen los posts ya publicados; el texto de los futuros no se envía al cliente y no depende del reloj del dispositivo.
- La fecha vale en el **build**: para que un post salga en su día hace falta un deploy ese día (ver abajo).
- Para mover un post: cambiar su fecha en `SCHEDULE`. Un post nuevo con `date` futuro y sin entrada en `SCHEDULE` también queda oculto.
- `public/sitemap.xml` sigue listando todos; el que se publica es el `dist/sitemap.xml` filtrado que genera el build.

## Calendario (1 por día hábil; sin 25/12 ni 01/01)

| Fecha | Post |
|---|---|
| ya publicado (16/12) | #102 vencimientos-arca-23-diciembre-alertas-automaticas |
| ya publicado (21/12) | #110, #111 y #112 (fecha de hoy, no estaban entre los 31 pendientes) |
| 22/12/2026 | whatsapp-prohibe-asistentes-ia-proposito-general-pymes (#80) |
| 23/12/2026 | chequeo-automatico-cheques-echeq-bcra-pymes (#104) |
| 24/12/2026 | rappi-lina-agente-ia-restaurantes (#101) |
| 28/12/2026 | dots-de-chatgpt-pymes-seguimiento-comercial (#74) |
| 29/12/2026 | mercado-libre-agentes-de-ia-vendedores |
| 30/12/2026 | agente-de-gemini-google-workspace-pymes |
| 31/12/2026 | como-reclamar-tu-negocio-en-chatgpt-desde-argentina |
| 04/01/2027 | conectar-claude-o-chatgpt-sistema-de-gestion-mcp |
| 05/01/2027 | whatsapp-business-saco-los-pedidos |
| 06/01/2027 | recordatorios-de-pago-por-whatsapp-sin-parecer-estafa |
| 07/01/2027 | estafa-cambio-cbu-proveedor-controles-automaticos (#62) |
| 08/01/2027 | chat-nube-lumi-tiendanube-agente-de-ia-y-sistema-de-gestion |
| 11/01/2027 | imputar-cobranzas-automaticamente-una-transferencia-varias-facturas (#99) |
| 12/01/2027 | probar-agente-de-ia-antes-de-lanzarlo (#107) |
| 13/01/2027 | varios-agentes-de-ia-en-la-empresa |
| 14/01/2027 | es-seguro-conectar-agente-ia-sistema-whatsapp |
| 15/01/2027 | especialista-ia-in-house-o-consultora-pyme (#108) |
| 18/01/2027 | agente-de-ia-o-automatizacion-reglas-fijas |
| 19/01/2027 | agente-de-whatsapp-por-suscripcion-o-a-medida |
| 20/01/2027 | clientes-que-dejaron-de-comprar-alerta-whatsapp |
| 21/01/2027 | agente-de-ia-para-cotizar-lista-de-precios |
| 22/01/2027 | agente-ia-pymes-exportadoras-consultas-cotizaciones |
| 25/01/2027 | flujo-de-caja-proyectado-pyme |
| 26/01/2027 | cuanto-gasta-en-ia-una-pyme-por-mes |
| 27/01/2027 | politica-de-uso-de-ia-para-pymes-plantilla |
| 28/01/2027 | usar-ia-no-es-implementarla-reclamos-mail-whatsapp |
| 29/01/2027 | del-chatbot-al-agente-ia-checklist-pyme |
| 01/02/2027 | capacitacion-ia-equipo-pyme-taller-proceso-automatizado |
| 02/02/2027 | que-preguntarle-a-una-consultora-de-automatizacion-ia |
| 03/02/2027 | puedo-hacer-mi-propio-sistema-con-ia |

Criterio de orden: primero lo temporal (noticias de WhatsApp, BCRA, Rappi, Dots), al final las guías atemporales.
Los posts anteriores al 27/11/2026 no se tocaron.

## Lo que tiene que hacer la persona (Vercel)

1. Revisar por qué no se despliega `main` desde el 27/11: log del último build y Settings → Git (repo y rama de producción).
2. Al mergear este PR, redeploy de `main` a Production (así sale #102 antes del 23/12).
3. Crear un Deploy Hook para `main` (Settings → Git → Deploy Hooks) y llamarlo una vez por día, hacia las 00:05 hora Argentina (03:05 UTC), con un cron (GitHub Actions schedule, cron-job.org o similar), para que cada post salga en su fecha.
