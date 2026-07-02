import json
import os
import re
import secrets
import unicodedata
from datetime import datetime
from functools import wraps
from html import escape
from pathlib import Path

import psycopg
from psycopg.rows import namedtuple_row
from dotenv import load_dotenv
from flask import Flask, jsonify, request, send_from_directory


BASE_DIR = Path(__file__).resolve().parent
load_dotenv(BASE_DIR / ".env")
DATABASE_URL = os.getenv("DATABASE_URL", "")
ADMIN_KEY = os.getenv("MERLY_ADMIN_KEY", "").strip()
EXCHANGE_RATE = float(os.getenv("MERLY_EXCHANGE_RATE", "3.3127"))

app = Flask(__name__, static_folder=str(BASE_DIR), static_url_path="")

NLP_STOPWORDS = {
    "como",
    "cual",
    "cuales",
    "cuando",
    "dame",
    "del",
    "dime",
    "el",
    "en",
    "es",
    "eso",
    "esta",
    "las",
    "los",
    "para",
    "por",
    "que",
    "son",
    "sobre",
    "una",
    "un",
}


@app.after_request
def add_no_cache_headers(response):
    response.headers["Cache-Control"] = "no-store, max-age=0"
    response.headers["Pragma"] = "no-cache"
    response.headers["Expires"] = "0"
    return response


def is_admin_request():
    provided_key = request.headers.get("X-Merly-Admin-Key", "")
    return bool(ADMIN_KEY and secrets.compare_digest(provided_key, ADMIN_KEY))


def admin_required(view):
    @wraps(view)
    def wrapped(*args, **kwargs):
        if not is_admin_request():
            return jsonify({"ok": False, "error": "Acceso de administrador requerido."}), 401
        return view(*args, **kwargs)

    return wrapped


def get_connection():
    if not DATABASE_URL:
        raise RuntimeError(
            "Falta DATABASE_URL. Copia la cadena Transaction pooler de Supabase "
            "en el archivo .env local y en las variables de Vercel."
        )
    return psycopg.connect(
        DATABASE_URL,
        row_factory=namedtuple_row,
        prepare_threshold=None,
        connect_timeout=10,
        application_name="merly",
    )


def ensure_learning_schema():
    # El esquema se administra con supabase/migrations, no en cada arranque serverless.
    return None


def ensure_commerce_schema():
    # El esquema se administra con supabase/migrations, no en cada arranque serverless.
    return None


def normalize_text(value):
    text = str(value or "").lower()
    text = "".join(
        character
        for character in unicodedata.normalize("NFD", text)
        if unicodedata.category(character) != "Mn"
    )
    return re.sub(r"[^a-z0-9ñ\s]", " ", text)


def normalize_text(value):
    text = str(value or "").lower()
    text = "".join(
        character
        for character in unicodedata.normalize("NFD", text)
        if unicodedata.category(character) != "Mn"
    )
    return re.sub(r"[^a-z0-9\s]", " ", text)


def compact_text(value):
    return re.sub(r"\s+", " ", normalize_text(value)).strip()


def nlp_search_terms(query):
    normalized = normalize_text(query)
    terms = [
        term
        for term in normalized.split()
        if len(term) > 2 and term not in NLP_STOPWORDS
    ]
    if "nlp" in normalized:
        terms.extend(["procesamiento", "lenguaje", "natural"])
    return list(dict.fromkeys(terms))


def score_nlp_item(item, terms, normalized_query):
    haystack = normalize_text(
        " ".join(
            str(item.get(field) or "")
            for field in ("tema", "categoria", "descripcion", "ejemplo", "palabras_clave")
        )
    )
    topic = normalize_text(item.get("tema"))
    keywords = normalize_text(item.get("palabras_clave"))

    if not terms:
        return 1

    score = 0
    for term in terms:
        if term in topic:
            score += 5
        if term in keywords:
            score += 4
        if term in haystack:
            score += 1
    if normalized_query and normalized_query in haystack:
        score += 6
    return score


def load_laptops_from_db():
    query = """
        SELECT
          brand,
          code,
          sku,
          stock,
          cpu,
          ram,
          storage,
          CAST(price_usd AS DOUBLE PRECISION) AS "priceUsd",
          CAST(discount_usd AS DOUBLE PRECISION) AS "discountUsd",
          image_url AS image,
          name
        FROM laptops
        WHERE active = TRUE
        ORDER BY brand, price_usd;
    """
    with get_connection() as connection:
        cursor = connection.cursor()
        cursor.execute(query)
        columns = [column[0] for column in cursor.description]
        return [dict(zip(columns, row)) for row in cursor.fetchall()]


def format_pen(value):
    return f"S/ {value:,.2f}"


def price_pen(product):
    return float(product.get("priceUsd") or 0) * EXCHANGE_RATE


def product_video_card(product):
    match = re.search(r"\bRTX\s*\d{3,4}(?:\s*(?:Ada|\d+\s*GB))?", str(product.get("name") or ""), re.I)
    if not match:
        return "Integrada"
    return re.sub(r"\s+", " ", match.group(0)).replace("rtx", "RTX").replace("gb", "GB").strip()


def product_resolution(product):
    text = compact_text(product.get("name"))
    if "wuxga" in text:
        return "WUXGA"
    if "fhd" in text:
        return "FHD"
    if re.search(r"\bhd\b", text):
        return "HD"
    return "No especificada"


def product_screen_size(product):
    text = str(product.get("name") or "").lower()
    text = "".join(
        character
        for character in unicodedata.normalize("NFD", text)
        if unicodedata.category(character) != "Mn"
    ).replace(",", ".")
    match = re.search(r"pantalla(?: tactil)?\s*(13(?:\.\d+)?|14(?:\.\d+)?|15(?:\.\d+)?|16(?:\.\d+)?|17(?:\.\d+)?)", text)
    if not match:
        match = re.search(r"\b(13(?:\.\d+)?|14(?:\.\d+)?|15(?:\.\d+)?|16(?:\.\d+)?|17(?:\.\d+)?)\s*(?:fhd|hd|wuxga|pulg)", text)
    return f"{match.group(1)} pulgadas" if match else "No especificada"


def product_ram_number(product):
    match = re.search(r"\d+", str(product.get("ram") or ""))
    return int(match.group(0)) if match else 0


def product_storage_number(product):
    text = compact_text(product.get("storage"))
    if "1tb" in text or "1 tb" in text:
        return 1024
    match = re.search(r"\d+", text)
    return int(match.group(0)) if match else 0


def product_has_dedicated_gpu(product):
    return product_video_card(product) != "Integrada"


def product_search_text(product):
    raw_text = " ".join(
        str(product.get(field) or "")
        for field in ("brand", "code", "sku", "cpu", "ram", "storage", "name")
    )
    return compact_text(
        f"{raw_text} {product_video_card(product)} {product_resolution(product)} {product_screen_size(product)}"
    )


def merly_options(*values):
    return [value for value in values if value]


def product_card(product, reason=None):
    reason_html = f"<span>{escape(reason)}</span>" if reason else ""
    return f"""
      <div class="merly-reco-card">
        <b>{escape(product.get("brand", ""))} - {escape(str(product.get("name", "")).split(",")[0])}</b>
        <span>{format_pen(price_pen(product))} | {escape(product.get("cpu", ""))} | {escape(product.get("ram", ""))} | {escape(product.get("storage", ""))}</span>
        <span>Stock: {int(product.get("stock") or 0)} | Video: {escape(product_video_card(product))} | Pantalla: {escape(product_screen_size(product))} {escape(product_resolution(product))}</span>
        {reason_html}
      </div>
    """


def product_cards(products, reasons=None):
    reasons = reasons or {}
    return '<div class="merly-reco">' + "".join(
        product_card(product, reasons.get(product.get("sku"))) for product in products
    ) + "</div>"


def parse_budget(value):
    raw = str(value or "")
    candidates = []
    for match in re.finditer(r"\d[\d.,]*", raw):
        before = raw[match.start() - 1] if match.start() else ""
        after = raw[match.end()] if match.end() < len(raw) else ""
        if before.isalpha() or after.isalpha():
            continue
        number = int(re.sub(r"[^\d]", "", match.group(0)))
        if 1000 <= number <= 50000:
            candidates.append(number)
    if not candidates:
        return None

    text = compact_text(raw)
    has_money_context = any(
        contains_normalized_phrase(text, phrase)
        for phrase in (
            "presupuesto",
            "soles",
            "aprox",
            "aproximado",
            "hasta",
            "maximo",
            "tengo",
            "cuento con",
            "dispongo",
            "invertir",
        )
    ) or "s/" in raw.lower()
    is_bare_amount = bool(re.fullmatch(r"(?:aprox(?:imadamente)?\s+)?(?:s\s+)?\d[\d\s.,]*(?:\s+soles)?", text))
    mentions_laptop = any(
        contains_normalized_phrase(text, term)
        for term in ("laptop", "computadora", "notebook")
    )
    return candidates[-1] if has_money_context or is_bare_amount or mentions_laptop else None


def catalog_brands(laptops):
    return sorted({product["brand"] for product in laptops})


def contains_normalized_phrase(text, phrase):
    normalized_phrase = compact_text(phrase)
    if not normalized_phrase:
        return False
    return bool(re.search(rf"(?<![a-z0-9]){re.escape(normalized_phrase)}(?![a-z0-9])", text))


def detected_catalog_brands(message, laptops):
    text = compact_text(message)
    return [brand for brand in catalog_brands(laptops) if contains_normalized_phrase(text, brand)]


def query_terms(query):
    blocked = NLP_STOPWORDS | {
        "laptop",
        "laptops",
        "computadora",
        "computadoras",
        "notebook",
        "quiero",
        "necesito",
        "busco",
        "tiene",
        "tienen",
        "hay",
        "precio",
        "stock",
        "marca",
    }
    return [term for term in compact_text(query).split() if len(term) > 2 and term not in blocked]


def score_product(product, message):
    text = compact_text(message)
    terms = query_terms(message)
    haystack = product_search_text(product)
    score = 0

    if contains_normalized_phrase(text, product.get("sku")) or contains_normalized_phrase(text, product.get("code")):
        score += 30
    if contains_normalized_phrase(text, product.get("brand")):
        score += 12
    for term in terms:
        if term in compact_text(product.get("brand")):
            score += 7
        if term in compact_text(product.get("cpu")):
            score += 5
        if term in compact_text(product.get("ram")) or term in compact_text(product.get("storage")):
            score += 5
        if term in haystack:
            score += 2
    return score


def top_product_matches(laptops, message, limit=5, minimum_score=1):
    scored = [{**product, "matchScore": score_product(product, message)} for product in laptops]
    matches = [product for product in scored if product["matchScore"] >= minimum_score]
    matches.sort(key=lambda product: (-product["matchScore"], price_pen(product)))
    return matches[:limit]


def detect_use_cases(message):
    text = compact_text(message)
    patterns = {
        "estudios": ["estudio", "estudiar", "clases", "universidad", "colegio"],
        "programacion": ["programacion", "programar", "codigo", "desarrollo", "software"],
        "diseno": ["diseno", "photoshop", "illustrator", "adobe"],
        "arquitectura": ["arquitectura", "autocad", "revit", "sketchup", "planos"],
        "gaming": ["gaming", "videojuegos", "juegos", "jugar", "gamer"],
        "oficina": ["oficina", "trabajo", "trabajar", "laboral", "excel", "word", "documentos"],
        "edicion de video": ["edicion", "editar video", "premiere", "after effects", "render"],
    }
    return [use for use, words in patterns.items() if any(word in text for word in words)]


def recommendation_score(product, message, profile=None):
    profile = profile or {}
    text = compact_text(message)
    uses = detect_use_cases(message)
    if isinstance(profile.get("uso_principal"), list):
        uses.extend(compact_text(use) for use in profile["uso_principal"])

    budget = parse_budget(message) or profile.get("presupuesto") or 4500
    try:
        budget = float(budget)
    except (TypeError, ValueError):
        budget = 4500

    price = price_pen(product)
    score = 34 if price <= budget else max(0, 28 - ((price - budget) / max(budget, 1)) * 34)
    product_text = product_search_text(product)

    if "gaming" in uses:
        score += 28 if product_has_dedicated_gpu(product) else 4
    if "arquitectura" in uses or "edicion de video" in uses or "diseno" in uses:
        score += 24 if product_has_dedicated_gpu(product) or product_ram_number(product) >= 16 else 6
    if "programacion" in uses:
        score += 22 if product_ram_number(product) >= 16 or "i7" in product_text or "ryzen 7" in product_text else 8
    if "estudios" in uses or "oficina" in uses:
        score += 18 if price <= budget and product_ram_number(product) >= 8 else 7
    if compact_text(product.get("brand")) in text:
        score += 15
    if "rtx" in text or "grafica" in text or "tarjeta de video" in text:
        score += 16 if product_has_dedicated_gpu(product) else -10
    if "1tb" in text or "1 tb" in text:
        score += 12 if product_storage_number(product) >= 1024 else -4
    if "16gb" in text or "16 gb" in text:
        score += 10 if product_ram_number(product) >= 16 else -4

    return round(score)


def build_recommendations(laptops, message, profile=None, limit=3):
    scored = [
        {**product, "merlyScore": recommendation_score(product, message, profile)}
        for product in laptops
    ]
    scored.sort(key=lambda product: (-product["merlyScore"], price_pen(product)))
    return scored[:limit]


def extract_teaching(message):
    patterns = [
        r"aprende que\s+(.+?)\s*(?:=>|->|:)\s*(.+)",
        r"cuando te pregunten\s+(.+?)\s+responde\s+(.+)",
        r"si te preguntan\s+(.+?)\s+responde\s+(.+)",
    ]
    for pattern in patterns:
        match = re.search(pattern, message, re.I | re.S)
        if match:
            question = match.group(1).strip()
            answer = match.group(2).strip()
            if question and answer:
                return question, answer
    return None


def upsert_learned_response(question, answer, category="aprendida"):
    normalized = compact_text(question)[:500]
    with get_connection() as connection:
        cursor = connection.cursor()
        cursor.execute(
            """
            INSERT INTO merly_aprendizaje
              (patron_normalizado, pregunta, respuesta, categoria)
            VALUES (%s, %s, %s, %s)
            ON CONFLICT (patron_normalizado) DO UPDATE SET
              pregunta = EXCLUDED.pregunta,
              respuesta = EXCLUDED.respuesta,
              categoria = EXCLUDED.categoria,
              active = TRUE,
              veces = merly_aprendizaje.veces + 1,
              updated_at = CURRENT_TIMESTAMP;
            """,
            (normalized, question, answer, category),
        )
        connection.commit()


def record_unknown_question(message):
    normalized = compact_text(message)[:500]
    with get_connection() as connection:
        cursor = connection.cursor()
        cursor.execute(
            """
            INSERT INTO merly_aprendizaje
              (patron_normalizado, pregunta, categoria)
            VALUES (%s, %s, 'pendiente')
            ON CONFLICT (patron_normalizado) DO UPDATE SET
              veces = merly_aprendizaje.veces + 1,
              updated_at = CURRENT_TIMESTAMP
            RETURNING veces;
            """,
            (normalized, message),
        )
        row = cursor.fetchone()
        count = int(row.veces) if row else 1
        connection.commit()
    return count


def find_learned_response(message):
    terms = set(query_terms(message))
    normalized = compact_text(message)
    if not terms and not normalized:
        return None

    with get_connection() as connection:
        cursor = connection.cursor()
        cursor.execute(
            """
            SELECT pregunta, respuesta, categoria, veces, patron_normalizado
            FROM merly_aprendizaje
            WHERE active = TRUE AND respuesta IS NOT NULL
            ORDER BY updated_at DESC
            LIMIT 50;
            """
        )
        rows = cursor.fetchall()

    best = None
    best_score = 0
    for row in rows:
        pattern = compact_text(row.patron_normalizado)
        pattern_terms = set(query_terms(row.pregunta))
        score = 0
        if normalized == pattern:
            score += 20
        if pattern and pattern in normalized:
            score += 10
        score += len(terms & pattern_terms) * 3
        if score > best_score:
            best_score = score
            best = row

    return best if best and best_score >= 6 else None


def variant(message, options, previous_response=""):
    start = sum(ord(character) for character in message) % len(options)
    ordered_options = options[start:] + options[:start]
    previous = compact_text(previous_response)
    return next(
        (option for option in ordered_options if compact_text(option) != previous),
        ordered_options[0],
    )


def is_greeting_message(message):
    text = compact_text(message)
    greetings = {
        "hola",
        "holaa",
        "hola merly",
        "hola que tal",
        "que tal",
        "buenas",
        "buenos dias",
        "buenas tardes",
        "buenas noches",
        "como estas",
        "hola como estas",
        "hola merly como estas",
    }
    return text in greetings


def classify_catalog_intent(message, laptops=None):
    text = compact_text(message)
    laptops = laptops or []
    catalog_terms = (
        "laptop",
        "laptops",
        "computadora",
        "computadoras",
        "notebook",
        "catalogo",
        "procesador",
        "memoria ram",
        "almacenamiento",
        "tarjeta de video",
        "pantalla",
        "rtx",
        "ssd",
    )
    has_catalog_reference = any(contains_normalized_phrase(text, term) for term in catalog_terms)
    has_catalog_brand = bool(detected_catalog_brands(message, laptops)) if laptops else False
    has_product_identifier = any(
        contains_normalized_phrase(text, product.get("sku"))
        or contains_normalized_phrase(text, product.get("code"))
        for product in laptops
    )

    if extract_teaching(message):
        return "ensenanza"
    if is_greeting_message(message):
        return "saludo"

    invitation_patterns = (
        r"\b(?:podemos|quieres|vamos|te gustaria)\s+(?:salir|ir|comer|cenar|pasear|tomar|vernos)\b",
        r"\b(?:me gustaria|quisiera|quiero)\s+(?:invitarte|salir contigo|cenar contigo|hacer algo|conocerte)\b",
    )
    invitation_phrases = (
        "invitarte",
        "te invito",
        "una cita",
        "salir al cine",
        "ir al cine",
        "salir conmigo",
        "cenar contigo",
        "hacer algo contigo",
        "trabajar contigo",
        "ser mi novia",
        "ser mi pareja",
    )
    if any(re.search(pattern, text) for pattern in invitation_patterns) or any(
        contains_normalized_phrase(text, phrase) for phrase in invitation_phrases
    ):
        return "social_invitacion"

    personal_phrases = (
        "hola preciosa",
        "hola bonita",
        "hola hermosa",
        "hola linda",
        "hola guapa",
        "me gustas",
        "me encantas",
        "te quiero",
        "te amo",
        "eres preciosa",
        "eres bonita",
        "eres hermosa",
        "eres linda",
        "eres guapa",
        "quiero conocerte",
        "podemos conocernos",
        "dame tu numero",
        "dame tu whatsapp",
        "cuantos anos tienes",
        "que edad tienes",
        "donde vives",
        "tienes novio",
        "tienes pareja",
        "estas soltera",
        "estas casada",
    )
    if not has_catalog_reference and any(
        contains_normalized_phrase(text, phrase) for phrase in personal_phrases
    ):
        return "pregunta_personal"

    if contains_normalized_phrase(text, "gracias") or contains_normalized_phrase(text, "muchas gracias"):
        return "agradecimiento"
    if any(contains_normalized_phrase(text, word) for word in ("comparar", "compara", "comparacion", "diferencia")):
        return "comparacion"
    if any(contains_normalized_phrase(text, word) for word in ("barata", "barato", "economica", "economico", "menor precio")):
        return "barata"
    if any(contains_normalized_phrase(text, word) for word in ("cara", "caro", "mayor precio", "mas potente", "mejor rendimiento")):
        return "potente"
    if any(contains_normalized_phrase(text, word) for word in ("oferta", "descuento", "rebaja")):
        return "descuento"
    if any(contains_normalized_phrase(text, word) for word in ("stock", "disponible", "disponibles")):
        return "stock"
    if any(contains_normalized_phrase(text, word) for word in ("precio", "cuesta", "vale", "costaria")):
        return "precio"
    if contains_normalized_phrase(text, "marca") or contains_normalized_phrase(text, "marcas"):
        return "marcas"
    if parse_budget(message):
        return "recomendacion"
    if any(contains_normalized_phrase(text, word) for word in ("grafica", "rtx", "tarjeta de video", "gpu")):
        return "video"
    if contains_normalized_phrase(text, "ram") or contains_normalized_phrase(text, "memoria ram"):
        return "ram"
    if any(contains_normalized_phrase(text, word) for word in ("almacenamiento", "ssd", "1tb", "512gb", "256gb")):
        return "almacenamiento"
    if any(contains_normalized_phrase(text, word) for word in ("pantalla", "resolucion", "fhd", "wuxga", "pulgadas")):
        return "pantalla"
    if detect_use_cases(message):
        return "recomendacion"
    if has_catalog_reference and any(
        contains_normalized_phrase(text, word)
        for word in ("recomienda", "recomiendas", "recomendacion", "necesito", "busco", "quiero")
    ):
        return "recomendacion"
    if has_catalog_reference or has_catalog_brand or has_product_identifier:
        return "catalogo"
    return "rara"


def answer_catalog_question(message, laptops, profile=None, previous_response=""):
    text = compact_text(message)
    intent = classify_catalog_intent(message, laptops)
    matches = top_product_matches(laptops, message, limit=6, minimum_score=2)
    brands = detected_catalog_brands(message, laptops)

    if intent == "ensenanza":
        question, answer = extract_teaching(message)
        upsert_learned_response(question, answer)
        return {
            "ok": True,
            "tipoMensaje": "aprendizaje_manual",
            "respuesta": "Gracias por la aclaracion. La tendre en cuenta para responder mejor.",
            "opciones": merly_options("Ver marcas disponibles", "Laptop para estudiar", "Laptop para gaming", "Nueva consulta"),
            "recomendaciones": [],
        }

    if intent == "saludo":
        response = variant(
            message,
            [
                "¡Hola! Estoy lista para ayudarte. ¿Para qué usarás la laptop?",
                "¡Qué gusto saludarte! Dime tu presupuesto o el uso que le darás a la laptop.",
                "¡Hola de nuevo! Podemos buscar una laptop para estudiar, trabajar, programar o gaming.",
            ],
            previous_response,
        )
        return {
            "ok": True,
            "tipoMensaje": "saludo",
            "respuesta": response,
            "opciones": merly_options("Laptop para estudiar", "Laptop para programar", "Laptop para gaming", "Ver marcas disponibles"),
            "recomendaciones": [],
        }

    if intent in {"social_invitacion", "pregunta_personal"}:
        response = variant(
            message,
            [
                "Gracias por decírmelo. Soy una asistente virtual dedicada a orientarte sobre laptops. Puedo ayudarte a elegir una según tu uso y presupuesto.",
                "Aprecio tu comentario. Mi función es ayudarte exclusivamente con laptops, precios y recomendaciones de compra.",
                "Soy tu asesora virtual de laptops. No puedo participar en temas personales, pero con gusto te ayudo a encontrar el equipo adecuado.",
            ],
            previous_response,
        )
        return {
            "ok": True,
            "tipoMensaje": intent,
            "respuesta": response,
            "opciones": merly_options("Para estudiar", "Para trabajar", "Para programar", "Para gaming"),
            "recomendaciones": [],
        }

    if intent == "agradecimiento":
        return {
            "ok": True,
            "tipoMensaje": "agradecimiento",
            "respuesta": "Con gusto. Si quieres, puedo seguir ayudandote por precio, marca, RAM, almacenamiento, pantalla o uso principal.",
            "opciones": merly_options("La mas barata", "Con 16GB RAM", "Con RTX", "Nueva consulta"),
            "recomendaciones": [],
        }

    if intent == "marcas":
        counts = {brand: sum(1 for product in laptops if product["brand"] == brand) for brand in catalog_brands(laptops)}
        details = ", ".join(f"{brand} ({count})" for brand, count in counts.items())
        return {
            "ok": True,
            "tipoMensaje": "pregunta_marcas",
            "respuesta": f"Trabajo con estas marcas del catalogo: <b>{escape(details)}</b>. En total hay {len(laptops)} modelos activos.",
            "opciones": merly_options("Prefiero Lenovo", "Prefiero HP", "Tengo S/ 2500", "Para programar"),
            "recomendaciones": [],
        }

    if intent == "barata":
        selected = sorted(laptops, key=price_pen)[:3]
        return {
            "ok": True,
            "tipoMensaje": "pregunta_precio",
            "respuesta": f"Las opciones mas economicas del catalogo son:{product_cards(selected)}",
            "opciones": merly_options("Tengo S/ 2500", "Para estudiar", "Con 16GB RAM", "Nueva consulta"),
            "recomendaciones": selected,
        }

    if intent == "potente":
        selected = build_recommendations(laptops, message + " gaming rtx 16gb", profile, limit=3)
        return {
            "ok": True,
            "tipoMensaje": "pregunta_rendimiento",
            "respuesta": f"Si buscas rendimiento, priorizo grafica dedicada, buena RAM, procesador fuerte y SSD. Estas destacan:{product_cards(selected)}",
            "opciones": merly_options("Para gaming", "Para arquitectura", "Necesito RTX", "Nueva consulta"),
            "recomendaciones": selected,
        }

    if intent == "descuento":
        selected = [product for product in laptops if float(product.get("discountUsd") or 0) > 0]
        selected.sort(key=lambda product: float(product.get("discountUsd") or 0), reverse=True)
        return {
            "ok": True,
            "tipoMensaje": "pregunta_descuento",
            "respuesta": f"Estas son las laptops con mayor descuento registrado:{product_cards(selected[:4])}",
            "opciones": merly_options("La mas barata", "Con RTX", "Para estudiar", "Nueva consulta"),
            "recomendaciones": selected[:4],
        }

    if intent == "stock":
        selected = matches or ([product for product in laptops if product["brand"] in brands] if brands else laptops)
        total_stock = sum(int(product.get("stock") or 0) for product in selected)
        if len(selected) <= 5:
            details = product_cards(selected)
        else:
            brand_counts = {
                brand: sum(int(product.get("stock") or 0) for product in selected if product["brand"] == brand)
                for brand in catalog_brands(selected)
            }
            details = "<br>" + ", ".join(f"{escape(brand)}: {count} unidad(es)" for brand, count in brand_counts.items())
        return {
            "ok": True,
            "tipoMensaje": "pregunta_stock",
            "respuesta": f"Segun el catalogo actual hay <b>{total_stock}</b> unidad(es) para esa consulta.{details}",
            "opciones": merly_options("Ver marcas disponibles", "La mas barata", "Con RTX", "Nueva consulta"),
            "recomendaciones": selected[:5],
        }

    if intent == "precio":
        selected = matches or ([product for product in laptops if product["brand"] in brands] if brands else sorted(laptops, key=price_pen)[:3])
        return {
            "ok": True,
            "tipoMensaje": "pregunta_precio",
            "respuesta": f"Estos son los precios que encontre en el catalogo:{product_cards(selected[:5])}",
            "opciones": merly_options("La mas barata", "Con 1TB", "Para programar", "Nueva consulta"),
            "recomendaciones": selected[:5],
        }

    if intent in {"video", "ram", "almacenamiento", "pantalla"}:
        selected = matches
        if intent == "video" and "rtx" in text:
            selected = [product for product in laptops if product_has_dedicated_gpu(product)]
            numbers = re.findall(r"\b\d{3,4}\b", text)
            if numbers:
                selected = [product for product in selected if any(number in product_video_card(product) for number in numbers)]
        if intent == "ram":
            ram_match = re.search(r"\b(8|12|16|24|32)\s*gb\b", text)
            if ram_match:
                selected = [product for product in laptops if product_ram_number(product) >= int(ram_match.group(1))]
        if intent == "almacenamiento":
            if "1tb" in text or "1 tb" in text:
                selected = [product for product in laptops if product_storage_number(product) >= 1024]
            elif "512" in text:
                selected = [product for product in laptops if product_storage_number(product) >= 512]
            elif "256" in text:
                selected = [product for product in laptops if product_storage_number(product) >= 256]
        if intent == "pantalla":
            selected = matches or [
                product for product in laptops
                if any(term in product_search_text(product) for term in ("fhd", "wuxga", "hd", "15 6", "16"))
            ]
        selected = selected[:6]
        if not selected:
            return {
                "ok": True,
                "tipoMensaje": f"pregunta_{intent}",
                "respuesta": "No encontre una laptop que coincida exactamente con ese detalle en el catalogo actual. Puedo buscar por marca, precio, RAM, SSD, RTX o uso principal.",
                "opciones": merly_options("Con 16GB RAM", "Con 1TB", "Con RTX", "Nueva consulta"),
                "recomendaciones": [],
            }
        return {
            "ok": True,
            "tipoMensaje": f"pregunta_{intent}",
            "respuesta": f"Esto encontre sobre {intent} en el catalogo:{product_cards(selected)}",
            "opciones": merly_options("Ver precio", "Ver stock", "La mas barata", "Nueva consulta"),
            "recomendaciones": selected,
        }

    if intent == "comparacion":
        selected = matches[:2]
        if len(selected) < 2 and len(brands) >= 2:
            for brand in brands[:2]:
                brand_products = [product for product in laptops if product["brand"] == brand]
                selected.extend(sorted(brand_products, key=price_pen)[:1])
        selected = selected[:2] or build_recommendations(laptops, message, profile, limit=2)
        response = f"Comparacion rapida:{product_cards(selected)}"
        if len(selected) == 2:
            first, second = selected
            response += (
                f"<br><b>Resumen:</b> {escape(first['brand'])} cuesta {format_pen(price_pen(first))} "
                f"y {escape(second['brand'])} cuesta {format_pen(price_pen(second))}. "
                "Para rendimiento revisa CPU/RAM/GPU; para presupuesto gana la de menor precio."
            )
        return {
            "ok": True,
            "tipoMensaje": "pregunta_comparacion",
            "respuesta": response,
            "opciones": merly_options("Para gaming", "La mas barata", "Con 16GB RAM", "Nueva consulta"),
            "recomendaciones": selected,
        }

    if intent == "recomendacion":
        profile_uses = profile.get("uso_principal") if isinstance(profile, dict) else []
        profile_uses = profile_uses if isinstance(profile_uses, list) else []
        budget = parse_budget(message) or (profile.get("presupuesto") if isinstance(profile, dict) else None)
        uses = list(dict.fromkeys(detect_use_cases(message) + profile_uses))

        if not budget:
            return {
                "ok": True,
                "tipoMensaje": "solicitud_presupuesto",
                "respuesta": "Perfecto. ¿Cuál es tu presupuesto aproximado en soles? Con ese dato te mostraré opciones con sus precios.",
                "opciones": merly_options("Aprox. S/ 2000", "Aprox. S/ 2500", "Aprox. S/ 3500", "Aprox. S/ 5000"),
                "recomendaciones": [],
            }

        if not uses:
            return {
                "ok": True,
                "tipoMensaje": "solicitud_uso",
                "respuesta": f"Entendido, tu presupuesto es de {format_pen(float(budget))}. ¿Para qué uso necesitas la laptop?",
                "opciones": merly_options("Para estudiar", "Para trabajar", "Para programar", "Para gaming"),
                "recomendaciones": [],
            }

        selected = build_recommendations(laptops, message, profile, limit=3)
        return {
            "ok": True,
            "tipoMensaje": "recomendacion_nlp",
            "respuesta": "Encontré estas opciones según tu uso y presupuesto.",
            "opciones": [],
            "recomendaciones": selected,
        }

    if intent == "catalogo":
        selected = matches[:3] if matches and "recom" not in text else build_recommendations(laptops, message, profile, limit=3)
        return {
            "ok": True,
            "tipoMensaje": "recomendacion_nlp",
            "respuesta": f"Revise tu pedido y estas opciones encajan mejor con lo que buscas:{product_cards(selected)}",
            "opciones": merly_options("Con RTX", "Con 1TB", "La mas barata", "Nueva consulta"),
            "recomendaciones": selected,
        }

    learned = find_learned_response(message)
    if learned:
        return {
            "ok": True,
            "tipoMensaje": "respuesta_aprendida",
            "respuesta": escape(learned.respuesta),
            "opciones": merly_options("Ver laptops", "La mas barata", "Para estudiar", "Nueva consulta"),
            "recomendaciones": [],
        }

    record_unknown_question(message)
    fallback = variant(
        message,
        [
            "Puedo ayudarte principalmente con las laptops del catalogo.",
            "Mi especialidad es orientarte para elegir una laptop adecuada.",
            "Para darte una respuesta util, puedo guiarte con informacion de las laptops disponibles.",
        ],
    )
    return {
        "ok": True,
        "tipoMensaje": "pregunta_rara",
        "respuesta": f"{fallback} Dime tu presupuesto, uso principal, marca preferida o una especificacion como RAM, SSD, procesador, pantalla o tarjeta de video.",
        "opciones": merly_options("Ver marcas disponibles", "Laptop para estudiar", "Laptop para gaming", "Nueva consulta"),
        "recomendaciones": [],
    }


@app.get("/")
def index():
    return send_from_directory(BASE_DIR, "index.html")


@app.get("/api/health")
def health():
    ensure_learning_schema()
    ensure_commerce_schema()
    with get_connection() as connection:
        cursor = connection.cursor()
        cursor.execute("SELECT current_database() AS database_name")
        row = cursor.fetchone()
    return jsonify({"ok": True, "database": row.database_name})


@app.get("/api/config")
def public_config():
    whatsapp_number = re.sub(r"\D", "", os.getenv("MERLY_WHATSAPP_NUMBER", ""))
    return jsonify({"whatsappNumber": whatsapp_number})


def order_code():
    return f"MER-{datetime.now():%Y%m%d}-{secrets.token_hex(2).upper()}"


def order_dict(cursor, row):
    if not row:
        return None
    data = dict(zip([column[0] for column in cursor.description], row))
    for field in ("precioUnitario", "total"):
        if data.get(field) is not None:
            data[field] = float(data[field])
    if data.get("createdAt"):
        data["createdAt"] = data["createdAt"].isoformat()
    return data


ORDER_SELECT = """
    SELECT
      codigo_pedido AS codigo,
      sku,
      producto_nombre AS producto,
      cliente_nombre AS cliente,
      cliente_telefono AS telefono,
      cliente_email AS email,
      tipo_entrega AS "tipoEntrega",
      distrito,
      direccion,
      medio_pago AS "medioPago",
      estado,
      cantidad,
      precio_unitario_pen AS "precioUnitario",
      total_pen AS total,
      stock_reservado AS "stockReservado",
      created_at AS "createdAt"
    FROM pedidos
"""


@app.post("/api/pedidos")
def create_order():
    ensure_commerce_schema()
    data = request.get_json(silent=True) or {}
    sku = str(data.get("sku") or "").strip()
    customer = data.get("cliente") if isinstance(data.get("cliente"), dict) else {}
    name = str(customer.get("nombre") or "").strip()
    phone = str(customer.get("telefono") or "").strip()
    email = str(customer.get("email") or "").strip() or None
    delivery = str(data.get("tipoEntrega") or "").strip()
    district = str(data.get("distrito") or "").strip() or None
    address = str(data.get("direccion") or "").strip() or None
    payment = str(data.get("medioPago") or "").strip()

    if not sku or len(name) < 2:
        return jsonify({"ok": False, "error": "Producto y nombre del cliente son obligatorios."}), 400
    if not re.fullmatch(r"\+?[0-9\s-]{9,18}", phone):
        return jsonify({"ok": False, "error": "Ingresa un teléfono válido de 9 a 15 dígitos."}), 400
    if delivery not in {"Recojo en tienda", "Delivery"}:
        return jsonify({"ok": False, "error": "Selecciona recojo en tienda o delivery."}), 400
    if delivery == "Delivery" and (not district or not address):
        return jsonify({"ok": False, "error": "Distrito y dirección son obligatorios para delivery."}), 400
    if payment not in {"Yape o Plin", "Tarjeta", "Transferencia bancaria", "Efectivo en tienda"}:
        return jsonify({"ok": False, "error": "Selecciona un medio de pago válido."}), 400

    status = "Reservado para recojo" if payment == "Efectivo en tienda" else "Pendiente de confirmar pago"
    code = order_code()

    with get_connection() as connection:
        cursor = connection.cursor()
        try:
            cursor.execute(
                """
                SELECT id, sku, name, stock,
                       CAST(price_usd AS DOUBLE PRECISION) AS "priceUsd"
                FROM laptops
                WHERE sku = %s AND active = TRUE
                FOR UPDATE;
                """,
                (sku,),
            )
            laptop = cursor.fetchone()
            if not laptop:
                connection.rollback()
                return jsonify({"ok": False, "error": "La laptop ya no está disponible."}), 404
            if int(laptop.stock or 0) < 1:
                connection.rollback()
                return jsonify({"ok": False, "error": "La laptop se quedó sin stock."}), 409

            total = round(float(laptop.priceUsd) * EXCHANGE_RATE, 2)
            cursor.execute(
                "UPDATE laptops SET stock = stock - 1, updated_at = CURRENT_TIMESTAMP WHERE id = %s AND stock > 0;",
                (laptop.id,),
            )
            if cursor.rowcount != 1:
                connection.rollback()
                return jsonify({"ok": False, "error": "No se pudo reservar el stock."}), 409

            cursor.execute(
                """
                INSERT INTO pedidos
                  (codigo_pedido, laptop_id, sku, producto_nombre, cliente_nombre,
                   cliente_telefono, cliente_email, tipo_entrega, distrito, direccion,
                   medio_pago, estado, cantidad, precio_unitario_pen, total_pen)
                VALUES (%s, %s, %s, %s, %s, %s, %s, %s, %s, %s, %s, %s, 1, %s, %s);
                """,
                (
                    code,
                    laptop.id,
                    laptop.sku,
                    laptop.name,
                    name,
                    phone,
                    email,
                    delivery,
                    district,
                    address,
                    payment,
                    status,
                    total,
                    total,
                ),
            )
            connection.commit()
        except Exception:
            connection.rollback()
            raise

        cursor.execute(ORDER_SELECT + " WHERE codigo_pedido = %s;", (code,))
        order = order_dict(cursor, cursor.fetchone())

    return jsonify({"ok": True, "pedido": order}), 201


@app.get("/api/pedidos/<code>")
def get_order(code):
    ensure_commerce_schema()
    normalized_code = str(code or "").strip().upper()
    with get_connection() as connection:
        cursor = connection.cursor()
        cursor.execute(ORDER_SELECT + " WHERE codigo_pedido = %s;", (normalized_code,))
        order = order_dict(cursor, cursor.fetchone())
    if not order:
        return jsonify({"ok": False, "error": "No encontré un pedido con ese código."}), 404
    return jsonify({"ok": True, "pedido": order})


@app.get("/api/admin/aprendizaje")
@admin_required
def list_learning_questions():
    ensure_learning_schema()
    status = compact_text(request.args.get("estado") or "pendiente")
    with get_connection() as connection:
        cursor = connection.cursor()
        if status == "todos":
            cursor.execute(
                """
                SELECT id, pregunta, respuesta, categoria, veces, active, created_at, updated_at
                FROM merly_aprendizaje
                ORDER BY CASE WHEN respuesta IS NULL THEN 0 ELSE 1 END, veces DESC, updated_at DESC
                LIMIT 100;
                """
            )
        else:
            cursor.execute(
                """
                SELECT id, pregunta, respuesta, categoria, veces, active, created_at, updated_at
                FROM merly_aprendizaje
                WHERE active = TRUE AND respuesta IS NULL
                ORDER BY veces DESC, updated_at DESC
                LIMIT 100;
                """
            )
        columns = [column[0] for column in cursor.description]
        rows = [dict(zip(columns, row)) for row in cursor.fetchall()]
    for row in rows:
        for field in ("created_at", "updated_at"):
            if row.get(field):
                row[field] = row[field].isoformat()
    return jsonify(rows)


@app.post("/api/admin/aprendizaje")
@admin_required
def create_learning_answer():
    ensure_learning_schema()
    data = request.get_json(silent=True) or {}
    question = str(data.get("pregunta") or "").strip()
    answer = str(data.get("respuesta") or "").strip()
    category = str(data.get("categoria") or "aprendida").strip()
    if not question or not answer:
        return jsonify({"ok": False, "error": "Pregunta y respuesta son obligatorias."}), 400
    upsert_learned_response(question, answer, category)
    return jsonify({"ok": True})


@app.put("/api/admin/aprendizaje/<int:item_id>")
@admin_required
def update_learning_answer(item_id):
    ensure_learning_schema()
    data = request.get_json(silent=True) or {}
    answer = str(data.get("respuesta") or "").strip()
    category = str(data.get("categoria") or "aprendida").strip()
    if not answer:
        return jsonify({"ok": False, "error": "La respuesta es obligatoria."}), 400
    with get_connection() as connection:
        cursor = connection.cursor()
        cursor.execute(
            """
            UPDATE merly_aprendizaje
               SET respuesta = %s, categoria = %s, active = TRUE, updated_at = CURRENT_TIMESTAMP
             WHERE id = %s;
            """,
            (answer, category, item_id),
        )
        if cursor.rowcount != 1:
            return jsonify({"ok": False, "error": "La pregunta ya no existe."}), 404
        connection.commit()
    return jsonify({"ok": True})


@app.get("/api/laptops")
def laptops():
    query = """
        SELECT
          brand,
          code,
          sku,
          stock,
          cpu,
          ram,
          storage,
          CAST(price_usd AS DOUBLE PRECISION) AS "priceUsd",
          CAST(discount_usd AS DOUBLE PRECISION) AS "discountUsd",
          image_url AS image,
          name
        FROM laptops
        WHERE active = TRUE
        ORDER BY brand, price_usd;
    """
    with get_connection() as connection:
        cursor = connection.cursor()
        cursor.execute(query)
        columns = [column[0] for column in cursor.description]
        rows = [dict(zip(columns, row)) for row in cursor.fetchall()]
    return jsonify(rows)


@app.get("/api/nlp")
def nlp_knowledge():
    query = request.args.get("q", "").strip()
    normalized_query = normalize_text(query).strip()
    terms = nlp_search_terms(query)

    with get_connection() as connection:
        cursor = connection.cursor()
        cursor.execute(
            """
            SELECT
              id,
              tema,
              categoria,
              descripcion,
              ejemplo,
              palabras_clave,
              fuente,
              pagina
            FROM conocimiento_nlp
            WHERE active = TRUE
            ORDER BY categoria, tema;
            """
        )
        columns = [column[0] for column in cursor.description]
        rows = [dict(zip(columns, row)) for row in cursor.fetchall()]

    scored_rows = [
        {**row, "score": score_nlp_item(row, terms, normalized_query)}
        for row in rows
    ]
    matches = [row for row in scored_rows if row["score"] > 0]
    matches.sort(key=lambda row: (-row["score"], row["categoria"], row["tema"]))
    return jsonify(matches[:6])


@app.post("/api/nlp/conocimiento")
@admin_required
def save_nlp_knowledge():
    data = request.get_json(silent=True) or {}
    tema = str(data.get("tema") or "").strip()
    descripcion = str(data.get("descripcion") or "").strip()

    if not tema or not descripcion:
        return jsonify({"ok": False, "error": "tema y descripcion son obligatorios"}), 400

    categoria = str(data.get("categoria") or "Aprendizaje").strip()
    ejemplo = data.get("ejemplo")
    palabras_clave = data.get("palabras_clave") or data.get("palabrasClave")
    fuente = data.get("fuente") or "Merly"
    pagina = data.get("pagina")

    try:
        pagina = int(pagina) if pagina not in (None, "") else None
    except (TypeError, ValueError):
        pagina = None

    with get_connection() as connection:
        cursor = connection.cursor()
        cursor.execute(
            """
            INSERT INTO conocimiento_nlp
              (tema, categoria, descripcion, ejemplo, palabras_clave, fuente, pagina)
            VALUES (%s, %s, %s, %s, %s, %s, %s)
            ON CONFLICT (tema) DO UPDATE SET
              categoria = EXCLUDED.categoria,
              descripcion = EXCLUDED.descripcion,
              ejemplo = EXCLUDED.ejemplo,
              palabras_clave = EXCLUDED.palabras_clave,
              fuente = EXCLUDED.fuente,
              pagina = EXCLUDED.pagina,
              active = TRUE,
              updated_at = CURRENT_TIMESTAMP;
            """,
            (tema, categoria, descripcion, ejemplo, palabras_clave, fuente, pagina),
        )
        connection.commit()

    return jsonify({"ok": True})


@app.post("/api/merly/responder")
def merly_responder():
    data = request.get_json(silent=True) or {}
    message = str(data.get("mensaje") or "").strip()
    profile = data.get("perfil") if isinstance(data.get("perfil"), dict) else {}
    previous_response = str(data.get("ultimaRespuesta") or "").strip()

    if not message:
        return jsonify({"ok": False, "error": "mensaje es obligatorio"}), 400
    if extract_teaching(message) and not is_admin_request():
        return jsonify({"ok": False, "error": "La enseñanza manual requiere acceso de administrador."}), 401

    ensure_learning_schema()
    laptops_data = load_laptops_from_db()
    response = answer_catalog_question(message, laptops_data, profile, previous_response)
    return jsonify(response)


@app.post("/api/consultas")
def save_consulta():
    data = request.get_json(silent=True) or {}
    recomendaciones = data.get("recomendaciones")
    if not isinstance(recomendaciones, str):
        recomendaciones = json.dumps(recomendaciones or [], ensure_ascii=False)
    perfil = data.get("perfil_json")
    if not isinstance(perfil, str):
        perfil = json.dumps(data.get("perfil") or {}, ensure_ascii=False)

    query = """
        INSERT INTO consultas_usuario
          (
            mensaje,
            presupuesto,
            uso_principal,
            marca_preferida,
            tipo_mensaje,
            respuesta_merly,
            perfil_json,
            recomendaciones
          )
        VALUES (%s, %s, %s, %s, %s, %s, %s, %s);
    """
    with get_connection() as connection:
        cursor = connection.cursor()
        cursor.execute(
            query,
            (
                data.get("mensaje", ""),
                data.get("presupuesto"),
                data.get("uso_principal"),
                data.get("marca_preferida"),
                data.get("tipo_mensaje") or data.get("tipoMensaje"),
                data.get("respuesta_merly") or data.get("respuestaMerly"),
                perfil,
                recomendaciones,
            ),
        )
        connection.commit()
    return jsonify({"ok": True})


if __name__ == "__main__":
    port = int(os.getenv("PORT", "5000"))
    debug = os.getenv("FLASK_DEBUG", "0") == "1"
    app.run(host="127.0.0.1", port=port, debug=debug)
