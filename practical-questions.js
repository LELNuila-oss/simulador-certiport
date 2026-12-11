function exercise(id, objective, stem, evidence, pairs, explanation) {
  return {
    id, domain: Number(objective[0]), objective, stem, evidence, explanation,
    targets: pairs.map(([target]) => target),
    options: pairs.map(([, option]) => option),
  };
}

export const practicalQuestions = [
  exercise(101, "5.1", "Correlaciona los inicios de sesión de una misma cuenta con lo que demuestra cada registro.", [
    "09:11  WIN-23  EventID=4625  user=soporte  src=192.0.2.87",
    "09:12  WIN-23  EventID=4624  user=soporte  src=192.0.2.87",
    "09:13  SIEM    rule=fail_then_success  account=soporte",
  ], [
    ["Evento de las 09:11", "Intento de autenticación fallido"],
    ["Evento de las 09:12", "Inicio de sesión exitoso"],
    ["Alerta de las 09:13", "Correlación que requiere validar el contexto"],
  ], "La secuencia 4625 → 4624 justifica investigar. La regla correlaciona los eventos, pero los datos no te dicen quién controlaba el dispositivo de origen."),

  exercise(102, "2.5", "Asocia cada entrada del firewall con la decisión aplicada al tráfico.", [
    "10:03 action=DENY  src=10.30.5.11 dst=198.51.100.18 dpt=53 proto=UDP",
    "10:04 action=ALLOW src=10.30.5.11 dst=10.30.0.53 dpt=53 proto=UDP",
    "10:05 action=DENY  src=10.30.5.11 dst=203.0.113.16 dpt=22 proto=TCP",
  ], [
    ["10:03", "Se bloqueó una consulta directa hacia un servicio DNS externo"],
    ["10:04", "Se permitió tráfico hacia el resolvedor interno"],
    ["10:05", "Se bloqueó tráfico hacia el puerto habitual de SSH"],
  ], "La acción indica qué hizo el firewall con cada flujo. Un DENY registra un intento bloqueado y no demuestra que el servicio de destino recibiera los datos."),

  exercise(103, "3.5", "Distingue qué muestra cada evento de SSH del servidor de administración.", [
    "11:21 sshd: Failed password for admin from 192.0.2.18",
    "11:22 sshd: Accepted publickey for admin from 192.0.2.18",
    "11:27 sshd: pam_unix(sshd:session): session closed for user admin",
  ], [
    ["11:21", "Falló la autenticación por contraseña"],
    ["11:22", "El servidor aceptó una clave pública"],
    ["11:27", "La sesión quedó cerrada"],
  ], "Los mensajes distinguen el método y el estado de la sesión. El evento Accepted muestra autenticación exitosa, pero la autorización del acceso requiere evidencia adicional."),

  exercise(104, "3.3", "Clasifica los resultados de tres consultas DNS del mismo equipo.", [
    "12:10  q=app.example.test       status=NOERROR   A=192.0.2.50",
    "12:11  q=old.example.test       status=NXDOMAIN",
    "12:12  q=api.example.test       status=SERVFAIL",
  ], [
    ["app.example.test", "El servidor devolvió una dirección IPv4"],
    ["old.example.test", "La respuesta indica que el nombre no existe"],
    ["api.example.test", "El servidor no pudo completar la resolución"],
  ], "Un NXDOMAIN y un SERVFAIL tienen significados distintos. En un caso el servidor comunica que el nombre no existe. En el otro comunica un fallo al procesar la consulta."),

  exercise(105, "2.5", "Asocia cada acción registrada con su efecto. Consulta el modo del sensor antes de sacar una conclusión.", [
    "13:10 sensor=IDS mode=passive signature=DNS-anomaly action=alert",
    "13:11 sensor=IPS mode=inline  signature=policy-match action=drop",
    "13:12 sensor=FW  rule=web-egress action=allow",
  ], [
    ["IDS pasivo", "Generó una alerta sin intervenir en el flujo"],
    ["IPS en línea", "Descartó el tráfico que coincidió con su política"],
    ["Firewall", "Permitió el flujo conforme a una regla"],
  ], "Cada registro confirma la acción de un control. Una alerta pasiva no bloquea por sí sola, y permitir tráfico no demuestra que su contenido sea benigno."),

  exercise(106, "3.6", "Identifica qué evidencia aporta cada entrada del registro de protección del endpoint.", [
    "08:02 EDR host=WS19 verdict=malicious file=sample.tmp",
    "08:03 EDR host=WS19 action=quarantine target=sample.tmp status=success",
    "08:06 EDR host=WS19 action=scan result=second_detection",
  ], [
    ["08:02", "El producto identificó un archivo como malicioso"],
    ["08:03", "Terminó la cuarentena de un archivo concreto"],
    ["08:06", "Apareció otro hallazgo que requiere investigación"],
  ], "Una cuarentena exitosa solo habla del archivo indicado. Una detección posterior es motivo para mantener la investigación y revisar el alcance antes de devolver el equipo a operación."),

  exercise(107, "5.1", "Clasifica cada resultado de una regla diseñada para detectar accesos maliciosos.", [
    "A  alerta=sí  investigación=intrusión confirmada",
    "B  alerta=sí  investigación=prueba autorizada",
    "C  alerta=no  investigación=intrusión confirmada",
    "D  alerta=no  investigación=actividad rutinaria",
  ], [
    ["Registro A", "Verdadero positivo"],
    ["Registro B", "Falso positivo"],
    ["Registro C", "Falso negativo"],
    ["Registro D", "Verdadero negativo"],
  ], "Primero determina si la regla emitió una alerta. Luego contrasta esa decisión con el resultado de la investigación. Una alerta ante una prueba benigna es un falso positivo."),

  exercise(108, "2.1", "Relaciona cada evento DHCP con lo que aporta a la investigación de una puerta de enlace inesperada.", [
    "09:00 client=10:22:33:44:55:66 type=DISCOVER xid=0xa91",
    "09:00 type=OFFER xid=0xa91 server=10.1.0.5 router=10.1.0.1",
    "09:00 type=OFFER xid=0xa91 server=10.1.0.77 router=10.1.0.77",
    "Inventario: servidor autorizado=10.1.0.5; gateway autorizado=10.1.0.1",
  ], [
    ["DISCOVER", "Solicitud inicial del cliente"],
    ["Oferta de 10.1.0.5", "Coincide con el servidor y la puerta de enlace autorizados"],
    ["Oferta de 10.1.0.77", "Respuesta que se debe investigar por no coincidir con el inventario"],
  ], "El identificador xid vincula las dos ofertas con la misma solicitud. El inventario permite distinguir la oferta esperada de la que requiere verificar origen y autorización."),

  exercise(109, "3.5", "Interpreta los códigos del proxy al analizar una secuencia de acceso a una aplicación.", [
    "10:11 GET /reports    status=401 user=-",
    "10:12 GET /admin      status=403 user=reader",
    "10:13 GET /reports    status=200 user=reader",
  ], [
    ["401", "El recurso requiere credenciales válidas"],
    ["403", "El servidor rechaza el acceso a ese recurso"],
    ["200", "La solicitud terminó correctamente"],
  ], "El 401 se relaciona con credenciales válidas. En este caso, el 403 muestra que el usuario autenticado no obtuvo acceso a esa ruta. El 200 demuestra éxito de la solicitud indicada."),

  exercise(110, "5.1", "Ordena una investigación de alertas de identidad con el protocolo indicado en el caso.", [
    "14:00 IAM user=ana event=MFA_DENY count=6",
    "14:02 IAM user=ana event=MFA_APPROVE src=198.51.100.9",
    "Protocolo: primero preservar, luego validar por otro canal, después escalar si se confirma.",
  ], [
    ["Primera acción", "Correlacionar y preservar los eventos vinculados a la cuenta"],
    ["Segunda acción", "Consultar a la usuaria por un canal de verificación conocido"],
    ["Tercera acción", "Escalar como incidente si la aprobación no fue autorizada"],
  ], "La aprobación posterior a varios rechazos da contexto a una posible fatiga MFA. El protocolo del escenario pide preservar y validar antes de la declaración del incidente."),

  exercise(111, "3.3", "Clasifica qué refleja cada fragmento de tráfico observado por el analista.", [
    "A  TCP  client→server [SYN], server→client [SYN,ACK], client→server [ACK]",
    "B  TLS  client→server ClientHello; server→client ServerHello",
    "C  DNS  q=app.example.test  status=NOERROR  A=192.0.2.30",
  ], [
    ["Fragmento A", "Establecimiento de una conexión TCP"],
    ["Fragmento B", "Intercambio inicial para negociar TLS"],
    ["Fragmento C", "Resolución del nombre a una dirección IPv4"],
  ], "El establecimiento TCP se observa a nivel de transporte. Los mensajes iniciales de TLS corresponden a otra capa y por sí solos no prueban autenticación del usuario."),

  exercise(112, "3.5", "Coloca los eventos en orden cronológico. Todas las horas deben compararse en UTC.", [
    "A  proxy  14:03:10 UTC",
    "B  sshd   08:02:40 UTC−06:00",
    "C  EDR    14:03:00 UTC",
  ], [
    ["Primero", "Evento B"],
    ["Segundo", "Evento C"],
    ["Tercero", "Evento A"],
  ], "El evento B equivale a las 14:02:40 UTC. Normalizar la zona horaria antes de ordenar ayuda a reconstruir correctamente la secuencia."),

  exercise(113, "5.2", "Asocia cada hallazgo con la fase correspondiente de la Cyber Kill Chain.", [
    "A  El actor recopila nombres de empleados antes del contacto.",
    "B  Un adjunto preparado llega al buzón de la víctima.",
    "C  La víctima abre el adjunto y se observa ejecución por una falla.",
  ], [
    ["Hallazgo A", "Reconnaissance · Reconocimiento"],
    ["Hallazgo B", "Delivery · Entrega"],
    ["Hallazgo C", "Exploitation · Explotación"],
  ], "La recolección de información precede al envío. El envío del adjunto corresponde a Delivery. La ejecución que aprovecha la falla corresponde a Exploitation."),

  exercise(114, "5.2", "Relaciona los hallazgos del equipo de respuesta con la fase de la Cyber Kill Chain.", [
    "A  El EDR confirma que se creó un servicio persistente.",
    "B  El equipo comprometido recibe instrucciones de un servidor externo.",
    "C  Se confirma la transferencia no autorizada de expedientes.",
  ], [
    ["Hallazgo A", "Installation · Instalación"],
    ["Hallazgo B", "Command and Control · Mando y control"],
    ["Hallazgo C", "Actions on Objectives · Acciones sobre objetivos"],
  ], "La persistencia corresponde a instalación. El canal que recibe instrucciones es C2. La transferencia de los expedientes materializa el objetivo atribuido al incidente."),

  exercise(115, "5.2", "Ordena las fases de la Cyber Kill Chain de Lockheed Martin.", [], [
    ["Fase 1", "Reconnaissance"],
    ["Fase 2", "Weaponization"],
    ["Fase 3", "Delivery"],
    ["Fase 4", "Exploitation"],
    ["Fase 5", "Installation"],
    ["Fase 6", "Command and Control"],
    ["Fase 7", "Actions on Objectives"],
  ], "La cadena parte de la recopilación de información y la preparación, continúa con entrega, explotación e instalación, y culmina con mando y control y acciones sobre objetivos."),

  exercise(116, "5.2", "Distingue las fases que se observan en el informe del correo y el endpoint.", [
    "A  El equipo de inteligencia confirma que el actor preparó el adjunto antes del envío.",
    "B  La pasarela registra que aceptó el mensaje con el adjunto.",
    "C  El producto de endpoint observa ejecución por una falla al abrirlo.",
  ], [
    ["Informe A", "Weaponization · Preparación del artefacto"],
    ["Informe B", "Delivery · Entrega"],
    ["Informe C", "Exploitation · Explotación"],
  ], "Preparar un artefacto para su uso, transferirlo y aprovechar una falla son acciones distintas dentro del modelo."),

  exercise(117, "5.2", "Relaciona cada evidencia con la etapa que demuestra de forma directa.", [
    "A  El expediente documenta un canal por el que el intruso recibe instrucciones.",
    "B  El mismo expediente confirma que el objetivo era interrumpir la operación.",
    "C  Datos del caso: la interrupción se materializa cuando quedan inaccesibles los archivos.",
  ], [
    ["Evidencia A", "Command and Control"],
    ["Evidencias B y C juntas", "Actions on Objectives"],
  ], "Un canal para recibir instrucciones demuestra C2. El incidente culmina en acciones sobre objetivos cuando se ejecuta la acción que produce el impacto perseguido."),

  exercise(118, "5.2", "Ordena las fases tardías que el analista logra confirmar en este caso.", [
    "El host conserva acceso tras reiniciar, después responde a instrucciones remotas y finalmente se confirma la sustracción de archivos.",
  ], [
    ["Persistencia tras el reinicio", "Installation"],
    ["Instrucciones remotas", "Command and Control"],
    ["Sustracción confirmada", "Actions on Objectives"],
  ], "El acceso persistente, la capacidad de impartir instrucciones y el cumplimiento del objetivo son tres hallazgos distintos. Una comunicación por sí sola no prueba que se hayan robado archivos."),

  exercise(119, "5.2", "Asocia cada evidencia con lo que permite inferir en la Cyber Kill Chain.", [
    "A  Se documentan búsquedas públicas de cargos y áreas antes del incidente.",
    "B  La pasarela entrega el archivo al buzón y no hay telemetría de apertura.",
    "C  El EDR confirma un proceso inesperado causado por una falla al abrirlo.",
  ], [
    ["Evidencia A", "Reconocimiento previo"],
    ["Evidencia B", "Entrega observada"],
    ["Evidencia C", "Explotación observada"],
  ], "La entrega puede confirmarse con registros del correo. Para ubicar explotación hace falta evidencia de que se aprovechó una falla, como la ejecución documentada por el endpoint."),

  exercise(120, "1.5", "Asocia cada registro de un servicio de acceso con el componente AAA.", [
    "08:30 IAM account=operador factor=security_key result=verified",
    "08:31 IAM account=operador resource=reports decision=read_only",
    "08:42 IAM account=operador session=closed duration=11m",
  ], [
    ["Verificación de la llave", "Authentication · Autenticación"],
    ["Acceso de solo lectura", "Authorization · Autorización"],
    ["Registro de duración", "Accounting · Registro de actividad"],
  ], "AAA distingue comprobar la identidad, decidir permisos y registrar actividad. Una autenticación exitosa no concede permisos de edición por sí sola."),

  exercise(121, "2.2", "Relaciona cada flujo con la decisión de segmentación descrita.", [
    "DMZ: portal público; DATA: base interna; ADMIN: equipo de operaciones.",
    "Política: la DMZ recibe HTTPS. Solo el portal accede al puerto específico de la base. La administración se hace desde ADMIN.",
  ], [
    ["Internet → portal HTTPS", "Permitir la entrada al servicio público de la DMZ"],
    ["Portal → puerto requerido de la base", "Permitir una excepción específica de DMZ a DATA"],
    ["Internet → administración de la base", "Bloquear el acceso administrativo directo"],
  ], "La DMZ limita la exposición del servicio público. Una regla estrecha para el puerto de la base conserva la separación entre redes y evita acceso directo desde Internet."),

  exercise(122, "4.1", "Relaciona el estado de cada activo con la acción de gestión de vulnerabilidades.", [
    "A  Inventario y aviso del proveedor confirman versión afectada en un servicio expuesto.",
    "B  El inventario documenta la versión corregida y una comprobación posterior.",
    "C  El inventario identifica el producto, pero desconoce la versión instalada.",
  ], [
    ["Activo A", "Priorizar la remediación y acordar el plazo"],
    ["Activo B", "Registrar la evidencia de corrección"],
    ["Activo C", "Verificar la versión antes de decidir aplicabilidad"],
  ], "La existencia de un CVE no demuestra por sí sola que todos los activos sean vulnerables. La versión instalada, el aviso del fabricante y la exposición ayudan a priorizar."),

  exercise(123, "5.3", "Ordena las primeras decisiones conforme al procedimiento del caso.", [
    "Procedimiento: conservar el registro volátil antes de aislar si es seguro hacerlo, contener la propagación y recuperar desde una copia verificada tras erradicar.",
  ], [
    ["Primera acción", "Preservar el registro volátil según el procedimiento"],
    ["Siguiente prioridad", "Contener y aislar el host afectado"],
    ["Tras la erradicación", "Restaurar desde una copia verificada y validar el servicio"],
  ], "El orden responde a las condiciones del escenario. La recuperación debe usar una fuente confiable y contemplar una comprobación previa al retorno a producción."),

  exercise(124, "5.5", "Relaciona cada requisito de recuperación con el concepto que mide.", [
    "Interrupción: 12:00. Última copia utilizable: 11:45. Servicio restablecido: 12:50.",
  ], [
    ["Pérdida potencial de datos", "15 minutos desde la última copia utilizable"],
    ["Tiempo de recuperación real", "50 minutos desde la interrupción"],
    ["RPO de 10 minutos", "La pérdida de datos supera el objetivo"],
    ["RTO de 60 minutos", "El tiempo de restauración cumple el objetivo"],
  ], "El RPO se compara con cuánto se retrocede hasta el último dato recuperable. El RTO se compara con el tiempo transcurrido hasta restablecer el servicio."),

  exercise(125, "1.6", "Elige la medida apropiada para cada requisito de seguridad de datos.", [], [
    ["Comprobar que la descarga coincide con un valor publicado por una fuente confiable", "Comparar su hash criptográfico"],
    ["Comprobar la identidad del servidor durante una sesión HTTPS", "Validar su certificado y cadena de confianza"],
    ["Proteger los datos de un portátil robado mientras está apagado", "Cifrar la unidad"],
  ], "Un hash permite comparar integridad, un certificado verificado vincula identidad y clave pública, y el cifrado de la unidad protege datos en reposo."),

  exercise(126, "3.1", "Asocia cada hallazgo de una revisión de endpoint con la corrección más directa.", [
    "A  Un archivo con credenciales es legible por cualquier cuenta local.",
    "B  Un portátil con datos restringidos carece de protección del disco apagado.",
    "C  Un equipo ofrece un servicio que ningún proceso del negocio necesita.",
  ], [
    ["Hallazgo A", "Reducir los permisos del archivo a cuentas autorizadas"],
    ["Hallazgo B", "Activar cifrado de la unidad y gestionar su recuperación"],
    ["Hallazgo C", "Deshabilitar el servicio innecesario"],
  ], "El hardening aplica controles al riesgo observado. Los permisos limitan lectura local, el cifrado protege datos en reposo y deshabilitar servicios reduce superficie de ataque."),

  exercise(127, "4.3", "Un equipo de seguridad prepara la evaluación de una aplicación. Asocia cada evidencia con el enfoque utilizado.", [
    "A  Informe de flujos de datos obtenido al revisar el código sin ejecutarlo.",
    "B  Informe del evaluador sobre el comportamiento de la aplicación en ejecución.",
    "C  Revisión de avisos públicos del proveedor sin enviar tráfico al activo.",
  ], [
    ["Informe A", "SAST · Análisis estático"],
    ["Informe B", "DAST · Análisis dinámico"],
    ["Revisión C", "Reconocimiento pasivo"],
  ], "SAST analiza representaciones estáticas. DAST observa la aplicación en funcionamiento. Consultar material ya publicado sin interactuar con el objetivo es reconocimiento pasivo."),

  exercise(128, "5.2", "Asocia cada anotación de un caso forense con la función que cumple.", [
    "A  SHA-256 registrado para el original antes de hacer una copia.",
    "B  Registro de entrega con responsable, fecha y motivo.",
    "C  Copia verificada utilizada para examinar los registros.",
  ], [
    ["Anotación A", "Referencia para comprobar la integridad"],
    ["Anotación B", "Documentación de la cadena de custodia"],
    ["Anotación C", "Análisis con preservación del original"],
  ], "El hash permite comprobar si el contenido cambió. La cadena de custodia describe quién manipuló la evidencia. El examen puede realizarse sobre una copia verificada.",
  ),
];
