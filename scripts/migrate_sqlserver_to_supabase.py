"""Copia los datos existentes de SQL Server a Supabase sin guardarlos en archivos."""

import os
from pathlib import Path

import psycopg
import pyodbc
from dotenv import load_dotenv


ROOT = Path(__file__).resolve().parents[1]
load_dotenv(ROOT / ".env")


def source_connection():
    driver = os.getenv("MERLY_DB_DRIVER", "ODBC Driver 18 for SQL Server")
    server = os.getenv("MERLY_DB_SERVER", r".\SQLEXPRESS")
    database = os.getenv("MERLY_DB_NAME", "AsistenteMerly")
    connection_string = (
        f"DRIVER={{{driver}}};SERVER={server};DATABASE={database};"
        "Trusted_Connection=yes;Encrypt=no;TrustServerCertificate=yes;"
    )
    return pyodbc.connect(connection_string, timeout=10)


def destination_connection():
    database_url = os.getenv("DATABASE_URL", "")
    if not database_url:
        raise RuntimeError("Falta DATABASE_URL en .env")
    return psycopg.connect(database_url, prepare_threshold=None, connect_timeout=15)


def read_rows(connection, table, columns):
    cursor = connection.cursor()
    cursor.execute(f"SELECT {', '.join(columns)} FROM dbo.{table}")
    return [tuple(row) for row in cursor.fetchall()]


def migrate():
    counts = {}
    with source_connection() as source, destination_connection() as destination:
        cursor = destination.cursor()

        rows = read_rows(
            source,
            "laptops",
            ("brand", "code", "sku", "stock", "cpu", "ram", "storage", "price_usd", "discount_usd", "image_url", "name", "active", "created_at", "updated_at"),
        )
        cursor.executemany(
            """
            INSERT INTO laptops
              (brand, code, sku, stock, cpu, ram, storage, price_usd, discount_usd,
               image_url, name, active, created_at, updated_at)
            VALUES (%s, %s, %s, %s, %s, %s, %s, %s, %s, %s, %s, %s, %s, %s)
            ON CONFLICT (sku) DO UPDATE SET
              brand = EXCLUDED.brand, code = EXCLUDED.code, stock = EXCLUDED.stock,
              cpu = EXCLUDED.cpu, ram = EXCLUDED.ram, storage = EXCLUDED.storage,
              price_usd = EXCLUDED.price_usd, discount_usd = EXCLUDED.discount_usd,
              image_url = EXCLUDED.image_url, name = EXCLUDED.name,
              active = EXCLUDED.active, updated_at = EXCLUDED.updated_at
            """,
            rows,
        )
        counts["laptops"] = len(rows)

        rows = read_rows(
            source,
            "conocimiento_nlp",
            ("tema", "categoria", "descripcion", "ejemplo", "palabras_clave", "fuente", "pagina", "active", "created_at", "updated_at"),
        )
        cursor.executemany(
            """
            INSERT INTO conocimiento_nlp
              (tema, categoria, descripcion, ejemplo, palabras_clave, fuente, pagina,
               active, created_at, updated_at)
            VALUES (%s, %s, %s, %s, %s, %s, %s, %s, %s, %s)
            ON CONFLICT (tema) DO UPDATE SET
              categoria = EXCLUDED.categoria, descripcion = EXCLUDED.descripcion,
              ejemplo = EXCLUDED.ejemplo, palabras_clave = EXCLUDED.palabras_clave,
              fuente = EXCLUDED.fuente, pagina = EXCLUDED.pagina,
              active = EXCLUDED.active, updated_at = EXCLUDED.updated_at
            """,
            rows,
        )
        counts["conocimiento_nlp"] = len(rows)

        rows = read_rows(
            source,
            "merly_aprendizaje",
            ("patron_normalizado", "pregunta", "respuesta", "categoria", "veces", "active", "created_at", "updated_at"),
        )
        cursor.executemany(
            """
            INSERT INTO merly_aprendizaje
              (patron_normalizado, pregunta, respuesta, categoria, veces, active,
               created_at, updated_at)
            VALUES (%s, %s, %s, %s, %s, %s, %s, %s)
            ON CONFLICT (patron_normalizado) DO UPDATE SET
              pregunta = EXCLUDED.pregunta, respuesta = EXCLUDED.respuesta,
              categoria = EXCLUDED.categoria, veces = EXCLUDED.veces,
              active = EXCLUDED.active, updated_at = EXCLUDED.updated_at
            """,
            rows,
        )
        counts["merly_aprendizaje"] = len(rows)

        rows = read_rows(
            source,
            "consultas_usuario",
            ("id", "mensaje", "presupuesto", "uso_principal", "marca_preferida", "tipo_mensaje", "respuesta_merly", "perfil_json", "recomendaciones", "created_at"),
        )
        cursor.executemany(
            """
            INSERT INTO consultas_usuario
              (legacy_sqlserver_id, mensaje, presupuesto, uso_principal,
               marca_preferida, tipo_mensaje, respuesta_merly, perfil_json,
               recomendaciones, created_at)
            VALUES (%s, %s, %s, %s, %s, %s, %s, %s, %s, %s)
            ON CONFLICT (legacy_sqlserver_id) DO NOTHING
            """,
            rows,
        )
        counts["consultas_usuario"] = len(rows)

        rows = read_rows(
            source,
            "pedidos",
            ("codigo_pedido", "sku", "producto_nombre", "cliente_nombre", "cliente_telefono", "cliente_email", "tipo_entrega", "distrito", "direccion", "medio_pago", "estado", "cantidad", "precio_unitario_pen", "total_pen", "stock_reservado", "created_at", "updated_at"),
        )
        cursor.executemany(
            """
            INSERT INTO pedidos
              (codigo_pedido, laptop_id, sku, producto_nombre, cliente_nombre,
               cliente_telefono, cliente_email, tipo_entrega, distrito, direccion,
               medio_pago, estado, cantidad, precio_unitario_pen, total_pen,
               stock_reservado, created_at, updated_at)
            SELECT %s, id, %s, %s, %s, %s, %s, %s, %s, %s, %s, %s, %s, %s, %s,
                   %s, %s, %s
              FROM laptops
             WHERE sku = %s
            ON CONFLICT (codigo_pedido) DO UPDATE SET
              estado = EXCLUDED.estado, stock_reservado = EXCLUDED.stock_reservado,
              updated_at = EXCLUDED.updated_at
            """,
            [row + (row[1],) for row in rows],
        )
        counts["pedidos"] = len(rows)
        destination.commit()

    print("Migración terminada:")
    for table, count in counts.items():
        print(f"  {table}: {count}")


if __name__ == "__main__":
    migrate()
