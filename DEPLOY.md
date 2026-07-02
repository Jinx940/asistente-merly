# Publicar Merly en Supabase y Vercel

## 1. Crear la base en Supabase

1. Crea un proyecto en Supabase y guarda bien la contraseña de la base de datos.
2. En el panel abre **SQL Editor**, crea una consulta nueva y ejecuta todo el archivo
   `supabase/migrations/202607020001_initial_schema.sql`.
3. Pulsa **Connect**, elige **Transaction pooler** y copia la cadena de conexión.
   Debe usar el puerto `6543` y terminar con `?sslmode=require`.

La migración crea las cinco tablas, los índices, el catálogo inicial y el conocimiento
NLP. También activa RLS sin políticas públicas: el navegador no puede leer pedidos,
direcciones ni consultas directamente; únicamente el backend de Merly accede con
`DATABASE_URL`.

## 2. Copiar el historial local

El SQL Server actual contiene consultas, aprendizaje y pedidos. Después de crear las
tablas, copia `.env.example` como `.env`, pega la conexión de Supabase y ejecuta:

```powershell
py -m pip install -r requirements.txt -r requirements-migration.txt
py scripts/migrate_sqlserver_to_supabase.py
```

La transferencia va directamente de SQL Server a Supabase; no crea archivos con
nombres, teléfonos, correos ni direcciones. Se puede repetir sin duplicar registros.

## 3. Probar en la computadora

1. Copia `.env.example` como `.env`.
2. Sustituye `DATABASE_URL` por la cadena Transaction pooler real.
3. Instala y ejecuta:

```powershell
py -m pip install -r requirements.txt
py app.py
```

Comprueba `http://127.0.0.1:5000/api/health`. Debe responder con `"ok": true`.

## 4. Publicar en Vercel

Desde esta carpeta:

```powershell
npx vercel@latest
npx vercel@latest env add DATABASE_URL production
npx vercel@latest env add DATABASE_URL preview
npx vercel@latest env add MERLY_ADMIN_KEY production
npx vercel@latest env add MERLY_WHATSAPP_NUMBER production
npx vercel@latest --prod
```

Cuando Vercel solicite el valor de `DATABASE_URL`, pega la misma cadena Transaction
pooler de Supabase. No subas `.env` a Git ni pongas esa cadena en `script.js`.
Usa una clave larga y aleatoria para `MERLY_ADMIN_KEY`; protege las rutas que enseñan
respuestas nuevas a Merly para que un visitante no pueda alterar su conocimiento.

Finalmente abre `https://TU-DOMINIO.vercel.app/api/health` y realiza una consulta y
un pedido de prueba. Los registros aparecerán en **Supabase > Table Editor**.
