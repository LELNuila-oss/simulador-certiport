export const domains = [
  {
    "id": 1,
    "name": "Principios de seguridad"
  },
  {
    "id": 2,
    "name": "Seguridad de redes"
  },
  {
    "id": 3,
    "name": "Seguridad de endpoints"
  },
  {
    "id": 4,
    "name": "Evaluación de vulnerabilidades y riesgo"
  },
  {
    "id": 5,
    "name": "Respuesta a incidentes"
  }
];

export const questions = [
  {
    "id": 1,
    "domain": 1,
    "objective": "1.1",
    "stem": "Una clínica pierde acceso al sistema de citas durante una hora. Los registros conservan su contenido y solo los usuarios autorizados pueden verlos. ¿Qué objetivo de la tríada se afectó directamente?",
    "options": [
      "Disponibilidad",
      "Integridad",
      "Confidencialidad",
      "Autenticidad"
    ],
    "correct": 0,
    "explanation": "La disponibilidad mide si los usuarios autorizados pueden usar el servicio cuando lo necesitan. La caída impidió gestionar citas, aunque el contenido mantuvo su integridad y siguió siendo confidencial."
  },
  {
    "id": 2,
    "domain": 1,
    "objective": "1.2",
    "stem": "Una organización quiere asociar resultados de ciberseguridad con seis funciones, incluida Govern. ¿Qué publicación debe usar como base?",
    "options": [
      "NIST Cybersecurity Framework 2.0",
      "ISO/IEC 27001",
      "CIS Ubuntu Linux Benchmark",
      "MITRE ATT&CK"
    ],
    "correct": 0,
    "explanation": "NIST CSF 2.0 agrupa resultados en Govern, Identify, Protect, Detect, Respond y Recover. ISO/IEC 27001 especifica requisitos del sistema de gestión, mientras que ATT&CK organiza comportamientos de adversarios."
  },
  {
    "id": 3,
    "domain": 1,
    "objective": "1.3",
    "stem": "En un servidor se identifica una biblioteca vulnerable. Un atacante potencial tiene capacidad de aprovecharla y el sistema procesa facturación. ¿Qué describe el riesgo?",
    "options": [
      "La posibilidad y el impacto de que se afecte la facturación aprovechando esa falla",
      "La existencia de la biblioteca vulnerable aunque se encuentre fuera de uso",
      "El identificador que se asignó a la biblioteca en el inventario",
      "La herramienta que el equipo usó para detectar versiones"
    ],
    "correct": 0,
    "explanation": "El riesgo combina la probabilidad de un evento y sus consecuencias en el contexto de la organización. La falla es la vulnerabilidad, el actor representa una amenaza y la facturación es lo que está en juego."
  },
  {
    "id": 4,
    "domain": 1,
    "objective": "1.4",
    "stem": "La directora financiera recibe un mensaje personalizado a su nombre que simula una solicitud del director general para cambiar una cuenta de pago. ¿Cuál es la clasificación más específica?",
    "options": [
      "Whaling",
      "Vishing",
      "Pharming",
      "Tailgating"
    ],
    "correct": 0,
    "explanation": "Whaling es phishing dirigido a una persona de alto perfil, como una directora financiera. La personalización también encaja con spear phishing, mientras que el cargo explica la clasificación más específica."
  },
  {
    "id": 5,
    "domain": 1,
    "objective": "1.5",
    "stem": "En una red corporativa se registra el inicio y el fin de cada sesión para auditoría. ¿Qué componente de AAA corresponde al registro?",
    "options": [
      "Accounting",
      "Authentication",
      "Authorization",
      "Attestation"
    ],
    "correct": 0,
    "explanation": "Accounting registra la actividad, como cuándo empezó y terminó una sesión. Authentication comprueba la identidad y Authorization determina los recursos o acciones permitidos."
  },
  {
    "id": 6,
    "domain": 1,
    "objective": "1.6",
    "stem": "Un proveedor publica por un canal confiable el SHA-256 esperado de una imagen de disco. ¿Qué acción permite detectar que tu copia cambió?",
    "options": [
      "Calcular su SHA-256 y compararlo con el valor esperado",
      "Cifrar la imagen local con una clave propia",
      "Cambiar el permiso de escritura del archivo descargado",
      "Confirmar que el archivo abría antes de la descarga"
    ],
    "correct": 0,
    "explanation": "Con un valor esperado confiable, comparar los hashes permite detectar cambios en los bytes de la imagen. El cifrado protege confidencialidad y cambiar permisos controla el acceso local."
  },
  {
    "id": 7,
    "domain": 2,
    "objective": "2.1",
    "stem": "Un PCAP muestra dos DHCP Offer para un mismo Discover. Uno anuncia una puerta de enlace ajena al inventario autorizado. ¿Qué hipótesis debes comprobar primero?",
    "options": [
      "Un servidor DHCP no autorizado está respondiendo en el segmento",
      "El resolvedor DNS del cliente se quedó sin registros de tipo A",
      "El cliente obtuvo una dirección mediante IPv6 Neighbor Discovery",
      "El NTP del servidor está usando una zona horaria distinta"
    ],
    "correct": 0,
    "explanation": "Dos respuestas por sí solas podrían corresponder a servidores legítimos, pero la puerta de enlace ajena al inventario justifica descartar un DHCP no autorizado. Correlaciona servidor, MAC y puerto con la configuración aprobada."
  },
  {
    "id": 8,
    "domain": 2,
    "objective": "2.2",
    "stem": "Una empresa debe publicar un portal web y limitar la exposición de su base de datos interna. ¿Qué diseño cumple mejor?",
    "options": [
      "Portal en DMZ y base interna, con reglas que permitan solo el flujo necesario entre ambos",
      "Portal y base en la misma VLAN de usuarios con NAT en el borde",
      "Portal y base en red privada con acceso lateral general al autenticar al usuario",
      "Base en la DMZ y portal en red interna con ACL solo entre usuarios"
    ],
    "correct": 0,
    "explanation": "Una DMZ separa el servicio expuesto de la red interna. Las reglas entre zonas reducen el acceso a la base de datos al flujo necesario. NAT traduce direcciones y por sí solo no da ese aislamiento."
  },
  {
    "id": 9,
    "domain": 2,
    "objective": "2.3",
    "stem": "Una herramienta de red analiza el tráfico en línea y bloquea paquetes cuando una firma coincide. ¿Qué tecnología describe el caso?",
    "options": [
      "IPS",
      "IDS pasivo",
      "Proxy de caché",
      "Honeypot"
    ],
    "correct": 0,
    "explanation": "Un IPS puede inspeccionar y bloquear tráfico en línea. Un IDS pasivo observa y genera alertas. Un proxy de caché y un honeypot cumplen propósitos distintos."
  },
  {
    "id": 10,
    "domain": 2,
    "objective": "2.4",
    "stem": "En una oficina, todos los equipos administrados admiten WPA3-Enterprise y hay infraestructura de autenticación. ¿Qué configuración ofrece mejor autenticación individual y cifrado?",
    "options": [
      "WPA3-Enterprise con identidad por usuario o dispositivo",
      "WPA2-Personal con una clave compartida y SSID oculto",
      "Red abierta con filtrado de MAC y portal informativo",
      "WPA3-Personal con una clave compartida por toda la oficina"
    ],
    "correct": 0,
    "explanation": "WPA3-Enterprise permite autenticación individual con la infraestructura empresarial indicada. WPA3-Personal usa una credencial compartida en este escenario. El SSID oculto y el filtrado MAC no equivalen a autenticación individual."
  },
  {
    "id": 11,
    "domain": 2,
    "objective": "2.5",
    "stem": "El firewall registra DENY UDP desde el mismo host interno a varias IP externas por el puerto 53. La política permite DNS solo por resolvedores internos. ¿Cuál es la primera conclusión sustentada?",
    "options": [
      "Hubo intentos de DNS directo bloqueados que debes validar con la línea base",
      "El firewall permitió y confirmó una exfiltración por DNS",
      "Ocurrió una caída de los resolvedores internos",
      "El tráfico bloqueado prueba que el host está infectado"
    ],
    "correct": 0,
    "explanation": "La entrada DENY demuestra que la política bloqueó tráfico directo al puerto 53. Una consulta mal dirigida, una mala configuración o una actividad sospechosa son hipótesis que requieren evidencia adicional."
  },
  {
    "id": 12,
    "domain": 3,
    "objective": "3.1",
    "stem": "En Linux, un archivo de configuración de credenciales es modificable por cualquier usuario local. ¿Cuál es la primera medida de hardening orientada a esa falla?",
    "options": [
      "Limitar lectura y escritura a propietarios o roles autorizados",
      "Cifrar la comunicación del servidor con TLS",
      "Activar la rotación de logs del servicio afectado",
      "Añadir autenticación MFA al correo de los administradores"
    ],
    "correct": 0,
    "explanation": "Los permisos excesivos son la debilidad descrita. Limitar lectura y escritura a roles autorizados protege el archivo y aplica mínimo privilegio. TLS resguarda datos en tránsito."
  },
  {
    "id": 13,
    "domain": 3,
    "objective": "3.2",
    "stem": "En Zorin quieres listar sockets TCP locales que están escuchando y mostrar puertos numéricos. ¿Qué opción elegirías?",
    "options": [
      "ss -ltn",
      "nslookup example.org",
      "tcpdump -D",
      "journalctl --list-boots"
    ],
    "correct": 0,
    "explanation": "En ss, -l muestra sockets en escucha, -t limita a TCP y -n evita resolver nombres de servicios. nslookup comprueba DNS y journalctl consulta eventos del sistema."
  },
  {
    "id": 14,
    "domain": 3,
    "objective": "3.3",
    "stem": "Capturaste tráfico de varios protocolos y quieres ocultar temporalmente todo excepto DNS sin cambiar lo guardado. ¿Qué haces en Wireshark?",
    "options": [
      "Aplicar dns como filtro de visualización",
      "Cambiar el filtro de captura y guardar un archivo nuevo",
      "Activar resolución de nombres para cada paquete",
      "Abrir solo los paquetes que tengan TCP en Protocol"
    ],
    "correct": 0,
    "explanation": "El filtro de visualización dns solo cambia lo que muestra Wireshark. Un filtro de captura limita qué paquetes se registran durante una captura nueva."
  },
  {
    "id": 15,
    "domain": 3,
    "objective": "3.4",
    "stem": "Una persona quiere usar su teléfono personal para acceder a correo empresarial. ¿Qué control se relaciona mejor con una política BYOD?",
    "options": [
      "Requerir inscripción y verificar cumplimiento antes de dar acceso",
      "Confiar en cualquier dispositivo con credenciales válidas",
      "Aplicar un filtro web únicamente en PCs corporativas",
      "Guardar un respaldo mensual del servidor de correo"
    ],
    "correct": 0,
    "explanation": "La inscripción y la comprobación de cumplimiento permiten aplicar requisitos como cifrado, parches o bloqueo de pantalla a un dispositivo personal antes de que acceda a recursos empresariales."
  },
  {
    "id": 16,
    "domain": 3,
    "objective": "3.5",
    "stem": "Se ven ocho eventos Windows 4625 para una cuenta y luego 4624 de la misma cuenta e IP. ¿Cuál es la lectura inicial más precisa?",
    "options": [
      "Varios fallos seguidos de un inicio exitoso que merece correlación",
      "Ocho inicios exitosos y un cierre de sesión confirmado",
      "Un cambio de grupos seguido de un reinicio",
      "Una detección de malware seguida de cuarentena"
    ],
    "correct": 0,
    "explanation": "En Windows, 4625 registra un fallo de inicio de sesión y 4624 uno exitoso. La secuencia justifica revisar hora, IP, tipo de inicio y MFA antes de declarar una intrusión."
  },
  {
    "id": 17,
    "domain": 3,
    "objective": "3.6",
    "stem": "Defender registra detección y cuarentena en un portátil que sigue transmitiendo a destinos anómalos. ¿Qué acción prioriza el SOC?",
    "options": [
      "Aislar según el procedimiento, conservar evidencia y validar la remediación",
      "Restaurar de inmediato desde el punto más reciente",
      "Cerrar la alerta porque ya hay un evento de cuarentena",
      "Borrar el historial de escaneo antes de volver a comprobar"
    ],
    "correct": 0,
    "explanation": "Las conexiones anómalas después de una cuarentena justifican aislamiento y validación adicional. El evento de cuarentena registra una acción sobre un hallazgo y no demuestra que todo el endpoint esté limpio."
  },
  {
    "id": 18,
    "domain": 4,
    "objective": "4.1",
    "stem": "Ves un CVE con puntuación crítica y una entrada en KEV. Aún no sabes qué versión usa tu servidor. ¿Cuál es el siguiente paso?",
    "options": [
      "Verificar versión, aviso del fabricante y exposición del activo",
      "Declarar confirmado un incidente en todos los servidores",
      "Posponer el hallazgo hasta el siguiente informe trimestral",
      "Usar solo el puntaje para afirmar que el servidor es vulnerable"
    ],
    "correct": 0,
    "explanation": "KEV aporta evidencia de explotación conocida y sirve para priorizar. La aplicabilidad a tu activo depende de la versión, configuración y exposición, que deben comprobarse con el inventario y el proveedor."
  },
  {
    "id": 19,
    "domain": 4,
    "objective": "4.2",
    "stem": "Dos activos comparten la misma debilidad. Uno procesa pagos por Internet y el otro está aislado con datos ficticios. ¿Qué criterio permite priorizar?",
    "options": [
      "La diferencia de exposición, probabilidad e impacto del negocio",
      "La antigüedad de los números de inventario de ambos activos",
      "La cantidad de líneas del informe de evaluación",
      "El número de proveedores que usa cada área"
    ],
    "correct": 0,
    "explanation": "El riesgo es contextual. El activo orientado a Internet y al procesamiento de pagos puede tener mayor exposición y consecuencias. Una misma debilidad técnica admite prioridades diferentes."
  },
  {
    "id": 20,
    "domain": 4,
    "objective": "4.3",
    "stem": "El equipo revisa código fuente sin ejecutar una aplicación para buscar flujos que llegan a consultas a base de datos. ¿Qué enfoque describe?",
    "options": [
      "SAST",
      "DAST",
      "Análisis de disponibilidad",
      "Triage de SIEM"
    ],
    "correct": 0,
    "explanation": "SAST analiza elementos estáticos, como código fuente, sin ejecutar la aplicación. DAST observa el comportamiento de la aplicación cuando está en ejecución."
  },
  {
    "id": 21,
    "domain": 5,
    "objective": "5.1",
    "stem": "Una regla diseñada para detectar actividad maliciosa genera una alerta durante una copia de seguridad programada. El analista confirma que la tarea estaba autorizada y que no hubo actividad maliciosa. ¿Cómo clasifica la alerta?",
    "options": [
      "Falso positivo",
      "Falso negativo",
      "Verdadero positivo",
      "Verdadero negativo"
    ],
    "correct": 0,
    "explanation": "Un falso positivo ocurre cuando el control alerta, pero la investigación confirma que la actividad era benigna. Un falso negativo ocurre cuando existió actividad relevante y el control omitió la alerta."
  },
  {
    "id": 22,
    "domain": 5,
    "objective": "5.2",
    "stem": "Debes entregar una copia de un archivo de logs a otra analista para examen. ¿Qué evidencia sostiene la cadena de custodia?",
    "options": [
      "Identidad, fecha, motivo de transferencia y verificación del hash",
      "Únicamente una captura de pantalla del tamaño del archivo",
      "Un cambio de nombre con el apellido de quien recibe",
      "Un ticket de cierre sin responsables ni hora"
    ],
    "correct": 0,
    "explanation": "La custodia documenta quién tuvo el artefacto, cuándo, para qué y cómo se mantuvo su integridad. El hash permite verificar cambios, mientras el registro acredita el traspaso."
  },
  {
    "id": 23,
    "domain": 5,
    "objective": "5.3",
    "stem": "En el ciclo de NIST SP 800-61 Rev. 2, el equipo compara el impacto con las acciones tomadas en una reunión posterior a la recuperación. ¿En qué etapa está?",
    "options": [
      "Actividad posterior al incidente",
      "Preparación",
      "Detección y análisis",
      "Contención, erradicación y recuperación"
    ],
    "correct": 0,
    "explanation": "La etapa posterior al incidente incluye la reunión de lecciones aprendidas y la evaluación de lo que funcionó. La recuperación técnica ya concluyó en el escenario."
  },
  {
    "id": 24,
    "domain": 5,
    "objective": "5.4",
    "stem": "Una inundación suspende la oficina. Atención al cliente habilita canales alternativos mientras TI restaura la central telefónica. ¿Cómo se reparten ambas tareas?",
    "options": [
      "Atención alternativa corresponde al BCP y restaurar tecnología al DRP",
      "Ambas corresponden al DRP porque el incidente afectó operaciones",
      "La atención alternativa corresponde al DRP y la restauración al BCP",
      "Ambas corresponden a la política de clasificación de datos"
    ],
    "correct": 0,
    "explanation": "El BCP mantiene funciones del negocio mediante alternativas. El DRP coordina la restauración de infraestructura y servicios tecnológicos. Ambos planes apoyan la recuperación de la organización."
  },
  {
    "id": 25,
    "domain": 5,
    "objective": "5.5",
    "stem": "El sistema cae a las 14:20. La última copia recuperable es de las 14:00. El objetivo de pérdida máxima es de 30 minutos. ¿Qué concluyes sobre ese objetivo?",
    "options": [
      "La pérdida potencial es de 20 minutos y cumple el RPO",
      "El plazo de restauración medido es de 20 minutos y cumple el RTO",
      "La pérdida potencial es de 30 minutos y cumple el RTO",
      "Aún se debe medir el tiempo de restauración para calcular el RPO"
    ],
    "correct": 0,
    "explanation": "RPO mide cuántos datos recientes se pueden perder, expresados como tiempo. Entre 14:00 y 14:20 hay 20 minutos. El RTO mide cuánto se tarda en restablecer el servicio."
  },
  {
    "id": 26,
    "domain": 1,
    "objective": "1.1",
    "stem": "Recursos Humanos quiere que una IA externa resuma expedientes de empleados. La política clasifica esos expedientes como restringidos. ¿Qué decisión corresponde primero a la gobernanza de seguridad?",
    "options": [
      "Verificar finalidad, autorización y retención y usar solo datos permitidos en un servicio aprobado",
      "Habilitar un acceso temporal para todo Recursos Humanos",
      "Conservar indefinidamente los datos que el servicio reciba",
      "Aceptar el servicio con tal de que permita borrar el historial manualmente"
    ],
    "correct": 0,
    "explanation": "La clasificación restringida obliga a aplicar la política al propósito, al uso de un proveedor externo, al acceso y a la retención. Limitar los datos al mínimo permitido reduce la exposición."
  },
  {
    "id": 27,
    "domain": 1,
    "objective": "1.2",
    "stem": "Te piden un conjunto priorizado de acciones prácticas para inventariar activos, gestionar configuraciones y revisar logs, aplicable a una pyme. ¿Qué referencia es la más adecuada?",
    "options": [
      "CIS Critical Security Controls",
      "Familia ISO/IEC 27000 como vocabulario del SGSI",
      "NIST SP 800-86",
      "MITRE ATT&CK Enterprise"
    ],
    "correct": 0,
    "explanation": "CIS Controls ofrece salvaguardas concretas y priorizadas para tareas como inventario, configuración y registros. Los CIS Benchmarks, por su parte, dan recomendaciones de configuración por producto."
  },
  {
    "id": 28,
    "domain": 1,
    "objective": "1.3",
    "stem": "Un servicio recibe un gran volumen de solicitudes desde muchos dispositivos comprometidos a la vez. Su disponibilidad cae. ¿Qué describe mejor el escenario?",
    "options": [
      "DDoS mediante una botnet",
      "Ataque físico contra un único servidor",
      "Fuerza bruta dirigida a una sola cuenta",
      "Escalada de privilegios de un usuario autenticado"
    ],
    "correct": 0,
    "explanation": "Un DDoS intenta degradar disponibilidad desde múltiples fuentes. Cuando un conjunto de dispositivos comprometidos ejecuta la actividad bajo coordinación, se trata de una botnet."
  },
  {
    "id": 29,
    "domain": 1,
    "objective": "1.4",
    "stem": "Un adhesivo en recepción reemplaza el QR oficial por otro que dirige a una página de inicio de sesión imitadora. ¿Qué señal clasifica mejor el mecanismo?",
    "options": [
      "Redirección maliciosa mediante QR con posible phishing",
      "Acceso físico por tailgating",
      "Vishing con suplantación telefónica",
      "Fuerza bruta contra el Wi-Fi de invitados"
    ],
    "correct": 0,
    "explanation": "El QR es el medio de redirección y la página imitadora busca inducir la entrega de información. El código debe verificarse por un canal independiente antes de interactuar con su destino."
  },
  {
    "id": 30,
    "domain": 1,
    "objective": "1.5",
    "stem": "Una empleada comparte un enlace de edición abierto sobre un documento interno. Solo tres compañeros necesitan leerlo y no deben editarlo. ¿Qué acción corresponde a autorización y mínimo privilegio?",
    "options": [
      "Restringir a esas tres identidades y asignar permiso de lectura",
      "Mantener el enlace público y exigir MFA a la propietaria",
      "Mantener edición para las tres identidades y cambiar la contraseña de la propietaria",
      "Pedir a las tres identidades que borren su historial de navegación"
    ],
    "correct": 0,
    "explanation": "Restringir el documento a tres lectores expresa quién puede acceder y qué puede hacer. El MFA valida a la propietaria, pero no corrige por sí mismo los permisos de un enlace."
  },
  {
    "id": 31,
    "domain": 1,
    "objective": "1.6",
    "stem": "Un navegador acepta una conexión HTTPS y valida un certificado confiable del dominio esperado. ¿Cuál es el propósito principal del certificado en el intercambio?",
    "options": [
      "Vincular la identidad del servidor con su clave pública bajo una cadena de confianza",
      "Cifrar los archivos locales del usuario de forma permanente",
      "Guardar el hash de cada contraseña de usuario de forma automática",
      "Autorizar a cada visitante a modificar el servidor"
    ],
    "correct": 0,
    "explanation": "Un certificado permite asociar la identidad del servidor con una clave pública y comprobarla mediante una cadena de confianza. TLS usa esa autenticación dentro de un intercambio que establece protección en tránsito."
  },
  {
    "id": 32,
    "domain": 2,
    "objective": "2.1",
    "stem": "En una red de administración, monitoreo y control remoto necesitan proteger credenciales en tránsito. ¿Qué par reemplaza mejor a Telnet y FTP respectivamente?",
    "options": [
      "SSH y SFTP",
      "SSH y SMTP",
      "HTTPS y SNMPv2c",
      "TLS y syslog sin transporte seguro"
    ],
    "correct": 0,
    "explanation": "SSH protege sesiones de administración y SFTP transfiere archivos mediante el protocolo SSH. Telnet y FTP tradicionales transmiten en claro salvo que se use una variante de seguridad ajena al escenario."
  },
  {
    "id": 33,
    "domain": 2,
    "objective": "2.2",
    "stem": "Un servicio en una red privada inicia conexiones a Internet por un dispositivo que traduce varias direcciones internas a una externa. ¿Qué función explica el comportamiento observado?",
    "options": [
      "NAT",
      "NAC",
      "Servidor DNS",
      "VLAN"
    ],
    "correct": 0,
    "explanation": "NAT traduce direcciones. Cuando varias direcciones comparten una IP externa, a menudo se distinguen por puertos. VLAN separa redes lógicas y NAC evalúa admisión a la red."
  },
  {
    "id": 34,
    "domain": 2,
    "objective": "2.3",
    "stem": "Una regla de red admite las respuestas de una conexión iniciada desde dentro porque conserva la información de cada flujo. ¿Qué propiedad del control se observa?",
    "options": [
      "Inspección con estado",
      "Filtrado sin estado",
      "Registro de DNS recursivo",
      "Filtrado únicamente por dirección MAC"
    ],
    "correct": 0,
    "explanation": "Un firewall con estado mantiene información de conexiones y usa ese contexto al evaluar paquetes de respuesta. El filtrado sin estado evalúa cada paquete conforme a sus campos y reglas."
  },
  {
    "id": 35,
    "domain": 2,
    "objective": "2.4",
    "stem": "Un jefe sugiere ocultar el SSID y permitir solo MAC registradas para reemplazar el cifrado inalámbrico. ¿Cuál es la evaluación más sólida?",
    "options": [
      "Mantener cifrado y autenticación robustos porque el SSID y las MAC se pueden observar o imitar",
      "Ocultar SSID y filtrar MAC basta para garantizar confidencialidad del tráfico",
      "Usar una red abierta si el identificador SSID se cambia cada mes",
      "Conservar solo una lista MAC si la red se separa en VLANs"
    ],
    "correct": 0,
    "explanation": "La autenticación y el cifrado como WPA3 protegen el acceso y el tráfico. La metadata Wi-Fi permite observar identificadores y una MAC se puede suplantar, de modo que filtrarla es una medida limitada."
  },
  {
    "id": 36,
    "domain": 2,
    "objective": "2.5",
    "stem": "Un IDS alerta TLS anómalo a las 18:10. El firewall indica ALLOW para el mismo origen, destino y minuto. ¿Qué harías a continuación?",
    "options": [
      "Correlacionar con procesos del endpoint y contexto del destino antes de concluir",
      "Clasificar como falso positivo porque el firewall permitió la sesión",
      "Cerrar la conexión como evidencia única de que hubo exfiltración",
      "Asumir que la firma del IDS ya aisló el dispositivo"
    ],
    "correct": 0,
    "explanation": "ALLOW significa que una regla autorizó ese tráfico, mientras la alerta indica que un sensor detectó un patrón. Revisar proceso, destino y línea base ayuda a confirmar o descartar compromiso."
  },
  {
    "id": 37,
    "domain": 3,
    "objective": "3.1",
    "stem": "Una empresa quiere limitar el acceso a datos de un Mac robado cuando está apagado. ¿Qué medida atiende directamente ese riesgo?",
    "options": [
      "Activar FileVault y administrar la clave de recuperación",
      "Crear un filtro de visualización en Wireshark",
      "Activar auditoría del correo en el SIEM",
      "Crear una copia diferencial cada semana"
    ],
    "correct": 0,
    "explanation": "FileVault protege datos en reposo frente al acceso al almacenamiento del Mac apagado. Administrar la clave de recuperación también permite recuperar acceso autorizado si se necesita."
  },
  {
    "id": 38,
    "domain": 3,
    "objective": "3.2",
    "stem": "Un usuario puede acceder a la IP de una aplicación, pero su nombre no resuelve. ¿Qué herramienta prueba directamente la resolución del nombre?",
    "options": [
      "nslookup",
      "netstat",
      "Zenmap",
      "ss"
    ],
    "correct": 0,
    "explanation": "nslookup pregunta al resolvedor DNS y muestra si existe una respuesta para el nombre. ss y netstat ayudan a examinar conexiones o sockets, que corresponden a otra parte del diagnóstico."
  },
  {
    "id": 39,
    "domain": 3,
    "objective": "3.3",
    "stem": "Una captura muestra SYN, luego SYN-ACK y finalmente ACK en un mismo flujo. ¿Qué puedes sostener con esos paquetes?",
    "options": [
      "Se observa el establecimiento TCP entre esos extremos",
      "Se confirmó que la aplicación autenticó al usuario",
      "Se comprobó el cifrado de la aplicación",
      "Se logró identificar el archivo transmitido"
    ],
    "correct": 0,
    "explanation": "SYN, SYN-ACK y ACK son los tres mensajes del establecimiento de una conexión TCP. La autenticación de la aplicación o el cifrado requieren evidencia de capas superiores."
  },
  {
    "id": 40,
    "domain": 3,
    "objective": "3.4",
    "stem": "Cambiaste la configuración de BYOD para exigir un nivel mínimo de parches. ¿Qué demuestra que el cambio funciona?",
    "options": [
      "Reporte de cumplimiento por equipo y prueba de bloqueo de un equipo fuera de política",
      "Captura del botón Guardar sin datos de dispositivos",
      "Inventario de direcciones MAC sin fecha",
      "Una encuesta de que los empleados conocen el cambio"
    ],
    "correct": 0,
    "explanation": "Un reporte por equipo demuestra el estado medido y una prueba con un equipo incumplidor verifica la aplicación efectiva de la regla. La confirmación visual de Guardar solo prueba que se usó la interfaz."
  },
  {
    "id": 41,
    "domain": 3,
    "objective": "3.5",
    "stem": "Windows registra un fallo a las 09:15 UTC y Linux uno a las 03:15 UTC−06:00. ¿Cómo los comparas antes de construir una cronología?",
    "options": [
      "Normalizas ambas horas a UTC y compruebas reloj y otros campos",
      "Los separas por seis horas porque así aparecen visualmente",
      "Ordenas sólo por el identificador numérico del evento",
      "Cambias la hora original de los archivos para que ambos muestren 09:15"
    ],
    "correct": 0,
    "explanation": "03:15 con desplazamiento UTC−06:00 equivale a 09:15 UTC. Validar la sincronización del reloj y correlacionar campos permite comprobar si los eventos pueden estar relacionados."
  },
  {
    "id": 42,
    "domain": 3,
    "objective": "3.6",
    "stem": "El último respaldo se tomó cuando ya habían empezado los indicadores de compromiso. ¿Qué eliges antes de recuperar los datos?",
    "options": [
      "Validar integridad y buscar una copia confiable previa, de acuerdo con el procedimiento",
      "Usar el respaldo más nuevo porque reduce el RPO automáticamente",
      "Devolver a producción el equipo antes de revisar la copia",
      "Eliminar las copias antiguas para simplificar la elección"
    ],
    "correct": 0,
    "explanation": "Una copia reciente puede contener datos o componentes comprometidos. Validar su integridad y procedencia, junto con una posible copia anterior, disminuye el riesgo de reinfección durante la recuperación."
  },
  {
    "id": 43,
    "domain": 4,
    "objective": "4.1",
    "stem": "El boletín de un fabricante cambia la lista de versiones afectadas. ¿Qué debe hacer quien mantiene el registro de vulnerabilidades?",
    "options": [
      "Versionar la actualización, citar fecha y fuente y avisar a responsables afectados",
      "Sobrescribir el informe previo y eliminar toda referencia a la fuente",
      "Marcar como mitigadas todas las versiones sin cotejar inventario",
      "Esperar la siguiente auditoría anual para actualizar la documentación"
    ],
    "correct": 0,
    "explanation": "Versionar el registro y citar fecha y fuente permite reconstruir cuándo cambió el alcance. Avisar a los responsables ayuda a reevaluar prioridades, parches e inventario."
  },
  {
    "id": 44,
    "domain": 4,
    "objective": "4.2",
    "stem": "Una empresa desactiva un servicio que puede dejar de prestar, eliminando esa exposición concreta. ¿Qué tratamiento aplica frente al riesgo de ese servicio?",
    "options": [
      "Evitar",
      "Transferir",
      "Aceptar",
      "Compartir"
    ],
    "correct": 0,
    "explanation": "Evitar significa abandonar la actividad que crea el riesgo. Transferir o compartir desplaza parte de las consecuencias, aceptar lo asume y mitigar baja la probabilidad o el impacto."
  },
  {
    "id": 45,
    "domain": 4,
    "objective": "4.3",
    "stem": "Una evaluación produce hallazgos de distintos niveles. El equipo de TI quiere corregirlos y gerencia decidir recursos. ¿Qué entregable cubre mejor ambas necesidades?",
    "options": [
      "Resumen ejecutivo y registro con evidencia, impacto, prioridad y mitigación",
      "Inventario de herramientas usadas sin hallazgos ni responsables",
      "Listado de CVE ordenado alfabéticamente",
      "Informe limitado a capturas y sin contexto del negocio"
    ],
    "correct": 0,
    "explanation": "Gerencia necesita contexto e impacto para decidir prioridades. El equipo técnico necesita evidencia, una medida propuesta y datos suficientes para verificar la corrección."
  },
  {
    "id": 46,
    "domain": 5,
    "objective": "5.1",
    "stem": "Una intrusión se confirma mediante revisión manual, pero la regla automatizada no alertó. ¿Qué clasificación corresponde a esa regla en ese caso?",
    "options": [
      "Falso negativo",
      "Verdadero negativo",
      "Falso positivo",
      "Verdadero positivo"
    ],
    "correct": 0,
    "explanation": "Un falso negativo ocurre cuando existe una intrusión y la regla no detecta el caso. Si la regla hubiera alertado y el evento se hubiera confirmado, sería un verdadero positivo."
  },
  {
    "id": 47,
    "domain": 5,
    "objective": "5.2",
    "stem": "Una analista distingue por qué se realizó una acción, cómo se suele realizar y qué hizo exactamente el adversario en el caso. ¿Qué marco organiza táctica, técnica y procedimiento?",
    "options": [
      "MITRE ATT&CK",
      "NIST Cybersecurity Framework",
      "CIS Benchmarks",
      "ISO/IEC 27001"
    ],
    "correct": 0,
    "explanation": "ATT&CK usa tácticas para el objetivo, técnicas para el modo habitual y procedimientos para implementaciones concretas observadas. Una técnica puede estar relacionada con varias tácticas."
  },
  {
    "id": 48,
    "domain": 5,
    "objective": "5.3",
    "stem": "El SOC detecta posible exposición de datos personales. Aún desconoce jurisdicción, tipos de datos y alcance. ¿Qué paso apoya una decisión de notificación?",
    "options": [
      "Preservar hechos, activar el plan y coordinar con privacidad/legal según el contexto",
      "Notificar a todos los clientes en un plazo universal único",
      "Completar primero la erradicación y después registrar la detección",
      "Enviar los logs completos a todos los proveedores del servicio"
    ],
    "correct": 0,
    "explanation": "La necesidad de notificar depende de hechos y obligaciones aplicables. Preservar evidencia y escalar a las funciones apropiadas ayuda a determinar jurisdicción, tipo de información, alcance, destinatarios y plazos."
  },
  {
    "id": 49,
    "domain": 5,
    "objective": "5.4",
    "stem": "Se hizo un backup completo el domingo y backups incrementales cada día hábil. ¿Qué necesitas para restaurar al cierre del jueves?",
    "options": [
      "La copia completa y los incrementales de lunes a jueves en orden",
      "La copia completa y solo el incremental del jueves",
      "Solo el incremental del jueves",
      "La copia completa y el incremental del lunes"
    ],
    "correct": 0,
    "explanation": "Una copia incremental conserva los cambios desde la última copia relevante. Restaurar al jueves requiere la base completa y cada incremental posterior, en secuencia. Una copia diferencial acumula cambios desde la última completa."
  },
  {
    "id": 50,
    "domain": 5,
    "objective": "5.5",
    "stem": "Una aplicación necesita retomar en dos horas. El sitio alternativo ya tiene una parte activa y datos replicados, pero se debe ampliar capacidad antes del cambio. ¿Qué estrategia describe?",
    "options": [
      "Warm standby",
      "Cold standby",
      "Hot standby con capacidad completa",
      "Almacenamiento offline sin sitio alterno"
    ],
    "correct": 0,
    "explanation": "Warm standby conserva una versión funcional con capacidad reducida y datos suficientes para ampliarla al recuperar. Hot standby está listo para asumir el servicio con mayor preparación. Cold standby exige configurar o recuperar más componentes."
  }
];
