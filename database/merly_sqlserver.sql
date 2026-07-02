IF DB_ID(N'AsistenteMerly') IS NULL
BEGIN
  CREATE DATABASE AsistenteMerly;
END;
GO

USE AsistenteMerly;
GO

IF OBJECT_ID(N'dbo.laptops', N'U') IS NULL
BEGIN
  CREATE TABLE dbo.laptops (
    id INT IDENTITY(1,1) PRIMARY KEY,
    brand NVARCHAR(60) NOT NULL,
    code NVARCHAR(30) NOT NULL,
    sku NVARCHAR(80) NOT NULL,
    stock INT NOT NULL DEFAULT 0,
    cpu NVARCHAR(120) NOT NULL,
    ram NVARCHAR(80) NOT NULL,
    storage NVARCHAR(80) NOT NULL,
    price_usd DECIMAL(10,2) NOT NULL,
    discount_usd DECIMAL(10,2) NOT NULL DEFAULT 0,
    image_url NVARCHAR(600) NULL,
    name NVARCHAR(500) NOT NULL,
    active BIT NOT NULL DEFAULT 1,
    created_at DATETIME2 NOT NULL DEFAULT SYSDATETIME(),
    updated_at DATETIME2 NOT NULL DEFAULT SYSDATETIME(),
    CONSTRAINT UQ_laptops_sku UNIQUE (sku)
  );
END;
GO

IF OBJECT_ID(N'dbo.consultas_usuario', N'U') IS NULL
BEGIN
  CREATE TABLE dbo.consultas_usuario (
    id INT IDENTITY(1,1) PRIMARY KEY,
    mensaje NVARCHAR(1000) NOT NULL,
    presupuesto DECIMAL(10,2) NULL,
    uso_principal NVARCHAR(120) NULL,
    marca_preferida NVARCHAR(60) NULL,
    tipo_mensaje NVARCHAR(60) NULL,
    respuesta_merly NVARCHAR(MAX) NULL,
    perfil_json NVARCHAR(MAX) NULL,
    recomendaciones NVARCHAR(MAX) NULL,
    created_at DATETIME2 NOT NULL DEFAULT SYSDATETIME()
  );
END;
GO

IF COL_LENGTH(N'dbo.consultas_usuario', N'tipo_mensaje') IS NULL
  ALTER TABLE dbo.consultas_usuario ADD tipo_mensaje NVARCHAR(60) NULL;
GO

IF COL_LENGTH(N'dbo.consultas_usuario', N'respuesta_merly') IS NULL
  ALTER TABLE dbo.consultas_usuario ADD respuesta_merly NVARCHAR(MAX) NULL;
GO

IF COL_LENGTH(N'dbo.consultas_usuario', N'perfil_json') IS NULL
  ALTER TABLE dbo.consultas_usuario ADD perfil_json NVARCHAR(MAX) NULL;
GO

IF OBJECT_ID(N'dbo.conocimiento_nlp', N'U') IS NULL
BEGIN
  CREATE TABLE dbo.conocimiento_nlp (
    id INT IDENTITY(1,1) PRIMARY KEY,
    tema NVARCHAR(180) NOT NULL,
    categoria NVARCHAR(100) NOT NULL,
    descripcion NVARCHAR(MAX) NOT NULL,
    ejemplo NVARCHAR(MAX) NULL,
    palabras_clave NVARCHAR(600) NULL,
    fuente NVARCHAR(260) NULL,
    pagina INT NULL,
    active BIT NOT NULL DEFAULT 1,
    created_at DATETIME2 NOT NULL DEFAULT SYSDATETIME(),
    updated_at DATETIME2 NOT NULL DEFAULT SYSDATETIME(),
    CONSTRAINT UQ_conocimiento_nlp_tema UNIQUE (tema)
  );
END;
GO

IF OBJECT_ID(N'dbo.merly_aprendizaje', N'U') IS NULL
BEGIN
  CREATE TABLE dbo.merly_aprendizaje (
    id INT IDENTITY(1,1) PRIMARY KEY,
    patron_normalizado NVARCHAR(500) NOT NULL,
    pregunta NVARCHAR(1000) NOT NULL,
    respuesta NVARCHAR(MAX) NULL,
    categoria NVARCHAR(80) NOT NULL DEFAULT N'pendiente',
    veces INT NOT NULL DEFAULT 1,
    active BIT NOT NULL DEFAULT 1,
    created_at DATETIME2 NOT NULL DEFAULT SYSDATETIME(),
    updated_at DATETIME2 NOT NULL DEFAULT SYSDATETIME(),
    CONSTRAINT UQ_merly_aprendizaje_patron UNIQUE (patron_normalizado)
  );
END;
GO

IF OBJECT_ID(N'dbo.pedidos', N'U') IS NULL
BEGIN
  CREATE TABLE dbo.pedidos (
    id INT IDENTITY(1,1) PRIMARY KEY,
    codigo_pedido NVARCHAR(30) NOT NULL,
    laptop_id INT NOT NULL,
    sku NVARCHAR(80) NOT NULL,
    producto_nombre NVARCHAR(500) NOT NULL,
    cliente_nombre NVARCHAR(120) NOT NULL,
    cliente_telefono NVARCHAR(30) NOT NULL,
    cliente_email NVARCHAR(160) NULL,
    tipo_entrega NVARCHAR(30) NOT NULL,
    distrito NVARCHAR(100) NULL,
    direccion NVARCHAR(300) NULL,
    medio_pago NVARCHAR(60) NOT NULL,
    estado NVARCHAR(80) NOT NULL,
    cantidad INT NOT NULL DEFAULT 1,
    precio_unitario_pen DECIMAL(12,2) NOT NULL,
    total_pen DECIMAL(12,2) NOT NULL,
    stock_reservado BIT NOT NULL DEFAULT 1,
    created_at DATETIME2 NOT NULL DEFAULT SYSDATETIME(),
    updated_at DATETIME2 NOT NULL DEFAULT SYSDATETIME(),
    CONSTRAINT UQ_pedidos_codigo UNIQUE (codigo_pedido),
    CONSTRAINT FK_pedidos_laptop FOREIGN KEY (laptop_id) REFERENCES dbo.laptops(id)
  );

  CREATE INDEX IX_pedidos_telefono ON dbo.pedidos(cliente_telefono);
  CREATE INDEX IX_pedidos_estado ON dbo.pedidos(estado, created_at DESC);
END;
GO

MERGE dbo.conocimiento_nlp AS target
USING (VALUES
  (
    N'Natural Language Processing (NLP)',
    N'Concepto',
    N'El Procesamiento de Lenguaje Natural permite que un sistema trabaje con texto escrito por personas para entender, clasificar, extraer informacion o generar respuestas.',
    N'Merly puede usar NLP para interpretar una consulta como "quiero una laptop para programar" y detectar uso, presupuesto o preferencias.',
    N'nlp; procesamiento de lenguaje natural; lenguaje natural; texto; inteligencia artificial',
    N'SIML - PPT - Semana 09',
    28
  ),
  (
    N'Entity Extraction',
    N'Tecnica NLP',
    N'La extraccion de entidades identifica y clasifica elementos importantes dentro de un texto, como personas, lugares, organizaciones, fechas o productos.',
    N'En "Pedro Sanchez visito Madrid el lunes", Pedro Sanchez es persona, Madrid es lugar y lunes es fecha.',
    N'entity extraction; extraccion de entidades; entidades; persona; lugar; organizacion; fecha',
    N'SIML - PPT - Semana 09',
    28
  ),
  (
    N'Sentiment Analysis',
    N'Tecnica NLP',
    N'El analisis de sentimientos busca identificar la emocion o actitud expresada en un texto y puede clasificarla como positiva, negativa o neutra.',
    N'"Este celular es increible" expresa un sentimiento positivo.',
    N'sentiment analysis; analisis de sentimientos; sentimiento; positivo; negativo; neutro; opinion',
    N'SIML - PPT - Semana 09',
    28
  ),
  (
    N'Raw Language Processing',
    N'Tecnica NLP',
    N'El procesamiento de lenguaje crudo trabaja con texto tal como llega desde usuarios, redes sociales o documentos antes de limpiarlo o estructurarlo.',
    N'Puede incluir errores ortograficos, abreviaciones como "tqm", emojis, simbolos o frases incompletas.',
    N'raw language processing; lenguaje crudo; texto crudo; texto sin limpiar; abreviaciones; emojis',
    N'SIML - PPT - Semana 09',
    28
  ),
  (
    N'Topic Classification',
    N'Tecnica NLP',
    N'La clasificacion de temas asigna una o mas categorias a un texto de entrada, como correos, noticias, comentarios o mensajes de usuarios.',
    N'Un correo puede clasificarse como trabajo, personal o promocion; una noticia puede clasificarse como politica, deportes, economia o salud.',
    N'topic classification; clasificacion de temas; clasificacion tematica; categorias; texto',
    N'SIML - PPT - Semana 09',
    29
  ),
  (
    N'Relationship Extraction',
    N'Tecnica NLP',
    N'La extraccion de relaciones identifica vinculos entre entidades dentro de un texto usando estructuras como sujeto, relacion y objeto.',
    N'En "Barack Obama nacio en Hawai", la relacion detectada es: Barack Obama - nacio en - Hawai.',
    N'relationship extraction; extraccion de relaciones; relaciones; entidades; sujeto; objeto',
    N'SIML - PPT - Semana 09',
    29
  ),
  (
    N'Preprocesamiento manual',
    N'Flujo NLP',
    N'El preprocesamiento manual prepara el texto antes de modelarlo: detectar idioma, tokenizar, extraer caracteristicas y usar algoritmos clasicos como SVM o regresion logistica.',
    N'Puede usarse antes de analisis de sentimientos, clasificacion, extraccion de entidades, traduccion o modelado de temas.',
    N'preprocesamiento; features; caracteristicas; svm; regresion logistica; modelado',
    N'SIML - PPT - Semana 09',
    30
  ),
  (
    N'Embeddings y representaciones densas',
    N'Deep Learning NLP',
    N'Las representaciones densas convierten palabras o frases en vectores numericos compactos. Son comunes en modelos de Deep Learning porque capturan patrones del lenguaje.',
    N'La palabra "gato" podria representarse como un vector de muchas dimensiones, por ejemplo [0.23, -0.55, 0.01, 0.76].',
    N'embeddings; representaciones densas; vectores; deep learning; vector numerico',
    N'SIML - PPT - Semana 09',
    31
  ),
  (
    N'Normalizacion de texto',
    N'Preprocesamiento NLP',
    N'La normalizacion convierte el texto a una forma mas uniforme, por ejemplo pasando todo a minusculas y eliminando tildes.',
    N'"Programacion en Python" puede convertirse en "programacion en python".',
    N'normalizacion; minusculas; tildes; limpiar texto; preprocesamiento',
    N'SIML - PPT - Semana 09',
    36
  ),
  (
    N'Tokenizacion',
    N'Preprocesamiento NLP',
    N'La tokenizacion divide un texto en unidades mas pequenas llamadas tokens, normalmente palabras o frases.',
    N'"hola mundo" se convierte en ["hola", "mundo"].',
    N'tokenizacion; tokens; palabras; dividir texto; nltk',
    N'SIML - PPT - Semana 09',
    36
  ),
  (
    N'Eliminacion de stopwords',
    N'Preprocesamiento NLP',
    N'La eliminacion de stopwords quita palabras comunes con poco significado para el analisis, como articulos, preposiciones o conectores.',
    N'En "el alumno estudia en la universidad", se pueden quitar "el", "en" y "la".',
    N'stopwords; palabras vacias; eliminar palabras comunes; limpieza de texto',
    N'SIML - PPT - Semana 09',
    36
  ),
  (
    N'Lematizacion',
    N'Preprocesamiento NLP',
    N'La lematizacion reduce palabras a su forma base usando un diccionario o modelo linguistico, por eso suele ser mas precisa que el stemming.',
    N'"corriendo" puede convertirse en "correr".',
    N'lematizacion; lema; spacy; forma base; stemming',
    N'SIML - PPT - Semana 09',
    36
  ),
  (
    N'Eliminacion de signos y numeros',
    N'Preprocesamiento NLP',
    N'Esta etapa elimina caracteres especiales, signos y numeros cuando no aportan valor al analisis de texto.',
    N'"Hola!!! 123" puede limpiarse como "Hola".',
    N'signos; numeros; regex; expresiones regulares; limpiar texto',
    N'SIML - PPT - Semana 09',
    36
  ),
  (
    N'Pipeline completo de preprocesamiento',
    N'Flujo NLP',
    N'Un flujo completo puede normalizar texto, eliminar signos, tokenizar, quitar stopwords y lematizar para dejar tokens listos para analisis o modelado.',
    N'"Los alumnos estan estudiando programacion en Python!!!" puede producir tokens como alumno, estudiar, programacion y python.',
    N'pipeline; flujo completo; normalizacion; tokenizacion; stopwords; lematizacion',
    N'SIML - PPT - Semana 09',
    43
  )
) AS source (tema, categoria, descripcion, ejemplo, palabras_clave, fuente, pagina)
ON target.tema = source.tema
WHEN MATCHED THEN
  UPDATE SET
    categoria = source.categoria,
    descripcion = source.descripcion,
    ejemplo = source.ejemplo,
    palabras_clave = source.palabras_clave,
    fuente = source.fuente,
    pagina = source.pagina,
    active = 1,
    updated_at = SYSDATETIME()
WHEN NOT MATCHED THEN
  INSERT (tema, categoria, descripcion, ejemplo, palabras_clave, fuente, pagina)
  VALUES (source.tema, source.categoria, source.descripcion, source.ejemplo, source.palabras_clave, source.fuente, source.pagina);
GO

MERGE dbo.laptops AS target
USING (VALUES
  (N'HP', N'021062', N'HP715-FB3093DX', 14, N'AMD Ryzen 7', N'16GB DDR5 - 5600', N'512GB SSD M.2', 1147, 52, N'assets/hp-victus-15-fb3093dx-ryzen-7.png', N'Laptop HP Ryzen 7 7445HS Victus 15-FB3093DX Gaming, 15.6 FHD 144Hz, RAM 16GB, SSD 512GB, RTX 4050 6GB'),
  (N'ASUS', N'022207', N'90NB13Y1-M02EA0', 9, N'INTEL Core 5', N'16GB DDR5', N'512GB SSD M.2', 635, 30, N'assets/asus-vivobook-core-5-120u.png', N'Laptop ASUS Core 5 120U Vivobook 15 X1504VA-BQ4609, 15.6 FHD, RAM 16GB, SSD 512GB, Quiet Blue'),
  (N'DELL', N'022148', N'40VPG', 9, N'INTEL Core 7', N'16GB DDR5 - 5600', N'512GB SSD M.2', 1219, 60, N'assets/dell-pro-pc16250-core-ultra-7.png', N'Laptop Dell Pro Core Ultra 7-150U PC16250, pantalla 16, RAM 16GB, SSD 512GB, Windows 11 Pro'),
  (N'LENOVO', N'020384', N'21KY000NLM', 6, N'INTEL Core Ultra 7', N'32GB DDR5 - 5600', N'1TB SSD M.2', 2488, 48, N'assets/lenovo-thinkpad-p16v-gen-2-core-ultra-7.png', N'Laptop Lenovo Core Ultra 7 155H ThinkPad P16V Gen 2, pantalla 16 WUXGA, RAM 32GB, SSD 1TB, RTX 1000 Ada'),
  (N'LENOVO', N'022045', N'83KU0013US', 5, N'AMD Ryzen AI 7', N'16GB DDR5 - 7500', N'1TB SSD M.2', 985, 62, N'assets/lenovo-ideapad-16akp10-ryzen-ai-7.png', N'Laptop Lenovo 2-in-1 Ryzen AI 7 350 Ideapad 16AKP10, pantalla tactil 16 WUXGA, RAM 16GB, SSD 1TB'),
  (N'LENOVO', N'021088', N'83K100KFLM', 5, N'INTEL Core i7', N'24GB DDR5 - 4800', N'512GB SSD M.2', 930, 29, N'assets/lenovo-ideapad-slim-3-i7-13620h.png', N'Laptop Lenovo Core i7-13620H Ideapad Slim 3 15IRH10, pantalla 15.3, RAM 24GB, SSD 512GB'),
  (N'ACER', N'022273', N'NHU1PAA003', 4, N'INTEL Core i7', N'16GB DDR4', N'512GB SSD M.2', 1380, 65, N'assets/acer-nitro-core-i7-13620h.png', N'Laptop Acer Core i7-13620H Nitro V ANV15-52-778V, 15.6 FHD 165Hz, RAM 16GB, SSD 512GB, RTX 5050 8GB'),
  (N'LENOVO', N'019339', N'82S9012QLM', 1, N'INTEL Core i5', N'8GB DDR4 - 3200', N'512GB SSD M.2', 875, 68, N'assets/lenovo-ideapad-gaming-3-i5-12450h.png', N'Laptop Lenovo Core i5-12450H Ideapad Gaming 3, 15.6 FHD 120Hz, RAM 8GB, SSD 512GB, RTX 3050 4GB'),
  (N'GIGABYTE', N'014205', N'U4 UD-70US823SO', 1, N'INTEL Core i7', N'16GB DDR4 - 3200', N'512GB SSD M.2', 1232, 33, N'assets/gigabyte-u4-core-i7-1195g7.png', N'Laptop Gigabyte Core i7-1195G7 U4 Gamer, pantalla 14 FHD, RAM 16GB, SSD 512GB, Windows 11'),
  (N'TECLAST', N'013776', N'6940709683439', 1, N'INTEL Core i3', N'12GB DDR4', N'256GB SSD', 405, 35, N'assets/teclast-f15-pro-core-i3-1005g1.png', N'Laptop Teclast Core i3 1005G1 F15 Pro, pantalla 15.6 HD, RAM 12GB, SSD 256GB, Windows 10'),
  (N'HP', N'022294', N'D31TFLA#ABM', 28, N'INTEL Core Ultra 5', N'24GB DDR5 - 5600', N'512GB SSD M.2', 750, 0, N'assets/hp-core-ultra-5-225u-ai-15-fd2362la.png', N'Laptop HP Core Ultra 5 225U AI 15-FD2362LA, pantalla 15.6 FHD, RAM 24GB, SSD 512GB'),
  (N'LENOVO', N'021962', N'83GW005GLD', 27, N'INTEL Core i7', N'8GB DDR5 - 5200', N'512GB SSD M.2', 755, 0, N'assets/lenovo-v15-g4-irl-i7-13620h.png', N'Laptop Lenovo Core i7-13620H V15 G4 IRL, pantalla 15.6, RAM 8GB, SSD 512GB, sin sistema')
) AS source (brand, code, sku, stock, cpu, ram, storage, price_usd, discount_usd, image_url, name)
ON target.sku = source.sku
WHEN MATCHED THEN
  UPDATE SET
    brand = source.brand,
    code = source.code,
    stock = source.stock,
    cpu = source.cpu,
    ram = source.ram,
    storage = source.storage,
    price_usd = source.price_usd,
    discount_usd = source.discount_usd,
    image_url = source.image_url,
    name = source.name,
    active = 1,
    updated_at = SYSDATETIME()
WHEN NOT MATCHED THEN
  INSERT (brand, code, sku, stock, cpu, ram, storage, price_usd, discount_usd, image_url, name)
  VALUES (source.brand, source.code, source.sku, source.stock, source.cpu, source.ram, source.storage, source.price_usd, source.discount_usd, source.image_url, source.name);
GO

SELECT id, brand, sku, stock, price_usd, name
FROM dbo.laptops
ORDER BY brand, price_usd;
GO



USE AsistenteMerly;

SELECT TOP 20 *
FROM dbo.consultas_usuario
ORDER BY created_at DESC;




USE AsistenteMerly;
GO

SELECT
    mensaje AS [Mensaje],
    tipo_mensaje AS [Tipo de mensaje],
    respuesta_merly AS [Respuesta de Merly]
FROM dbo.consultas_usuario
ORDER BY created_at DESC;
GO
