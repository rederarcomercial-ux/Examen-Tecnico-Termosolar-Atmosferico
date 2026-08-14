import { Question, ExamConfig, SampleText } from '../types';

export const TERMOTANQUES_SAMPLE_TEXT: SampleText = {
  id: 'termotanques',
  titulo: 'Manual Técnico de Termotanques Solares Atmosféricos',
  materia: 'Instalaciones Térmicas y Energías Renovables',
  nivel: 'Formación Técnica / Terciario',
  descripcion: 'Examen Técnico Final del Curso de Termotanques Solares Atmosféricos (CIC II 2026). Cubre colectores de tubo de vacío, efecto termosifón, presiones, venteo y prevención de choques térmicos.',
  contenido: `Los termotanques solares atmosféricos de tubos de vacío son sistemas de calentamiento de agua por energía solar que operan a presión atmosférica (sistemas abiertos). 

1. AISLAMIENTO TÉRMICO Y TUBOS DE VACÍO:
Los tubos colectores logran reducir las pérdidas de calor en más del 95% gracias al vacío generado en el espacio entre los dos tubos concéntricos de vidrio templado de borosilicato. Como el vacío no conduce el calor por conducción ni convección, actúa como un aislante térmico perfecto. Asimismo, el tubo interior cuenta con un recubrimiento selectivo de nitrato de aluminio (Al-N/Al) de alta absorción solar (>93%) y baja emisividad.

2. EFECTO TERMOSIFÓN Y CONSERVACIÓN NOCTURNA:
La circulación del agua entre los tubos y el tanque acumulador se produce de manera natural por el "efecto termosifón", generado por el cambio de densidad y peso específico del agua al calentarse. El agua caliente (menos densa) asciende hacia el tanque mientras el agua fría desciende a los tubos. El tanque acumulador posee una capa de espuma de poliuretano expandido que limita la pérdida de temperatura entre 3 y 6 °C cada 24 horas ante la ausencia de sol.

3. ORIENTACIÓN, INCLINACIÓN Y PREVENCIÓN DE CHOQUE TÉRMICO:
En el hemisferio sur (Argentina), la orientación obligatoria para optimizar la captación solar es hacia el Norte geográfico con una inclinación aproximada de 45°. Durante la instalación o mantenimiento, los tubos de vacío NO deben cargarse con agua fría estando expuestos al sol seco, ya que el choque térmico brusco causa la rotura inmediata del vidrio. Si estuvieron al sol, deben cubrirse o enfriarse antes del llenado.

4. LÍMITES DE PRESIÓN, VENTEO Y ACCESORIOS:
Los tanques atmosféricos soportan como límite de seguridad un máximo de 0.5 kg/cm² de presión (equivalente a 5 metros de columna de agua por encima del equipo). Si la fuente de agua (tanque elevado o red) supera los 5 metros, es OBLIGATORIO instalar un tanque rompecarga (tanque de carga intermedia regulador). El caño de venteo NUNCA debe sellarse, bloquearse ni reemplazarse por válvulas mecánicas, ya que presurizaría el estanque provocando su colapso estructural. Para la corrosión por aguas duras, el equipo incorpora una barra sacrificial de ánodo de magnesio. Al realizar conexiones hidráulicas en los niples de acero del tanque, es indispensable sujetarlos con una contra-llave para no retorcer ni romper las soldaduras internas. Para lubricar los retenes al insertar los tubos de vidrio se debe usar únicamente agua con detergente (soluble en agua).`
};

export const TERMOTANQUES_CONFIG_PRESET: ExamConfig = {
  materia: 'Termotanques Solares Atmosféricos - CIC II 2026',
  institucion: 'Centro de Formación Técnica y Profesional',
  profesor: 'Prof. Capacitador Técnico',
  nivelEducativo: 'Capacitación Profesional',
  cantidadPreguntas: 12,
  opcionesPorPregunta: 4,
  enfoqueBloom: 'Equilibrado',
  estiloPreguntas: 'Directas',
  instruccionesAlumno: 'Lea atentamente cada consigna. Marque únicamente la respuesta correcta. Mínimo para aprobar: 7 respuestas correctas (70%).'
};

export const TERMOTANQUES_QUESTIONS_PRESET: Question[] = [
  {
    id: 'tt-1',
    pregunta: '¿Cómo logran los tubos colectores reducir las pérdidas de calor en más de un 95 %?',
    opciones: [
      'A través de la espuma de poliuretano expandido que recubre el vidrio.',
      'Mediante la circulación de agua asistida por bombas presurizadoras.',
      'Gracias a la extracción del aire entre los dos tubos de vidrio templado, lo que genera un vacío.',
      'Utilizando radiación difusa directa sobre el tanque acumulador.'
    ],
    respuestaCorrecta: 2,
    fuenteCita: 'El espacio entre el tubo exterior y el interior está al vacío. Como el vacío no conduce el calor, actúa como un aislante térmico perfecto, impidiendo que el frío exterior enfríe el agua.',
    justificacion: 'El vacío generado entre los tubos concéntricos elimina la transmisión de calor por conducción y convección con el aire exterior.',
    analisisDistractores: {
      0: 'La espuma de poliuretano aísla el tanque acumulador de acero, no los tubos de captación.',
      1: 'Los sistemas atmosféricos funcionan por circulación convectiva natural sin bombas.',
      3: 'La radiación difusa se capta pero el aislamiento térmico proviene del vacío físico.'
    },
    nivelBloom: 'Comprender',
    dificultad: 'Intermedio',
    puntos: 10
  },
  {
    id: 'tt-2',
    pregunta: 'El desplazamiento del agua entre el colector y el tanque se produce de forma natural (termosifón). ¿Qué fenómeno físico genera este movimiento?',
    opciones: [
      'La presión constante de la red hidráulica.',
      'El cambio de densidad y peso específico del agua al calentarse.',
      'La inclinación a 45º del colector solar.',
      'El empuje del ánodo de magnesio.'
    ],
    respuestaCorrecta: 1,
    fuenteCita: 'El efecto termosifón se basa en que el agua caliente es menos densa (más liviana) que el agua fría. Al calentarse en los tubos, el agua asciende naturalmente hacia el termotanque, mientras que el agua fría desciende para ocupar su lugar.',
    justificacion: 'Al calentarse, las moléculas de agua se dilatan disminuyendo su densidad, creando una corriente de convección ascendente hacia el tanque.',
    analisisDistractores: {
      0: 'La presión de la red es externa y constante, no produce la circulación cerrada del termosifón.',
      2: 'La inclinación orienta la fuerza de gravedad, pero el motor impulsor es la diferencia de densidad del agua.',
      3: 'El ánodo de magnesio es una barra anticorrosiva pasiva, no un elemento propulsor.'
    },
    nivelBloom: 'Comprender',
    dificultad: 'Fácil',
    puntos: 10
  },
  {
    id: 'tt-3',
    pregunta: 'Ante la ausencia de sol, como durante la noche, ¿cuál es la pérdida de temperatura estimada del agua dentro del tanque acumulador?',
    opciones: [
      'Entre 3 y 6 grados cada 24 horas.',
      'Entre 10 y 15 grados cada 12 horas.',
      'Menos de 1 grado cada 24 horas.',
      'El equipo pierde todo su calor si no hay un apoyo eléctrico.'
    ],
    respuestaCorrecta: 0,
    fuenteCita: 'El tanque acumulador está aislado con una capa de espuma de poliuretano expandido, por lo que las pérdidas térmicas ante la ausencia de sol rondan entre los 3 y 6 grados cada 24 horas.',
    justificacion: 'La densidad y espesor (50 mm) de la capa de poliuretano inyectado conserva eficientemente el agua caliente durante la noche.',
    analisisDistractores: {
      1: 'Perder de 10 a 15 grados indicaría un fallo grave de aislamiento o fuga de agua.',
      2: 'Un grado cada 24 horas requeriría aislamiento al vacío completo también en el depósito.',
      3: 'La aislación es un mecanismo pasivo que retiene la temperatura sin requerir energía eléctrica.'
    },
    nivelBloom: 'Recordar',
    dificultad: 'Fácil',
    puntos: 10
  },
  {
    id: 'tt-4',
    pregunta: 'Para optimizar el rendimiento del equipo en gran parte del territorio argentino, ¿cuál es la orientación e inclinación ideales?',
    opciones: [
      'Orientado al sur geográfico con 20º de inclinación.',
      'Orientado al este geográfico para captar el sol de la mañana a 15º.',
      'Orientado al norte geográfico con una inclinación de 45º.',
      'Totalmente plano a 0º para recibir radiación perpendicular directa.'
    ],
    respuestaCorrecta: 2,
    fuenteCita: 'Debido a que nos encontramos en el hemisferio sur, la orientación obligatoria para captar la máxima radiación es hacia el norte geográfico, con un ángulo de inclinación aproximado de 45º.',
    justificacion: 'En el hemisferio sur, el sol se desplaza por el cuadrante Norte. Un ángulo de 45° optimiza la captación en los meses fríos de menor radiación.',
    analisisDistractores: {
      0: 'Orientar al sur en Argentina dejaría el equipo completamente en sombra proyectada.',
      1: 'Orientar al este desaprovecha la radiación del mediodía y la tarde.',
      3: 'Colocarlo a 0° disminuye sensiblemente el rendimiento en invierno y dificulta el efecto termosifón.'
    },
    nivelBloom: 'Aplicar',
    dificultad: 'Intermedio',
    puntos: 10
  },
  {
    id: 'tt-5',
    pregunta: 'Durante la instalación, ¿cuál es el procedimiento correcto respecto a la exposición solar de los tubos de vacío antes de cargarlos con agua?',
    opciones: [
      'Deben dejarse al sol al menos una hora para que el sistema esté precalentado al momento del llenado.',
      'Se deben colocar primero y dejarlos al sol para que el nitrato de aluminio se active correctamente.',
      'No deben exponerse al sol; si lo estuvieron, hay que esperar al anochecer o cubrirlos para que se enfríen y evitar roturas por cambio brusco de temperatura.',
      'Es indiferente, ya que el vidrio de borosilicato resiste cualquier cambio extremo de temperatura sin importar el momento del llenado.'
    ],
    respuestaCorrecta: 2,
    fuenteCita: 'Los tubos expuestos al sol superan altas temperaturas. Llenarlos con agua fría de forma repentina provoca choque térmico y estallido, por lo que deben cubrirse o esperar al anochecer.',
    justificacion: 'El choque térmico entre el cristal interno caliente (>200 °C) y el agua fría provoca tensiones mecánicas incontrolables que rompen el borosilicato.',
    analisisDistractores: {
      0: 'Dejar los tubos al sol sin agua genera una sobretemperatura seca que provocará el estallido al cargarlos.',
      1: 'El recubrimiento selectivo de nitrato de aluminio no requiere activación previa al sol.',
      3: 'Aunque el borosilicato es resistente a cambios térmicos, no soporta un gradiente brusco superior a 150 °C.'
    },
    nivelBloom: 'Aplicar',
    dificultad: 'Avanzado',
    puntos: 10
  },
  {
    id: 'tt-6',
    pregunta: '¿Cuál es el límite máximo de presión que soporta el termotanque solar (altura del depósito de agua) sin necesidad de colocar un tanque regulador adicional?',
    opciones: [
      '10 metros de altura (1.0 Kg/cm2).',
      '5 metros por encima del termotanque (0.5 Kg/cm2).',
      '1 metro de altura (0.1 Kg/cm2).',
      'Admite conexión directa a la red pública sin límite de presión.'
    ],
    respuestaCorrecta: 1,
    fuenteCita: 'Los tanques atmosféricos convencionales toleran como límite de seguridad 0.5 kg/cm², equivalente a una columna de agua de unos 5 metros.',
    justificacion: 'Las costuras y retenes de los equipos atmosféricos no están dimensionados para soportar presiones hidráulicas superiores a 0.5 kg/cm².',
    analisisDistractores: {
      0: 'Una columna de 10 metros genera 1.0 kg/cm², lo cual deformará el depósito interno.',
      2: '1 metro de altura es una condición operativa segura, pero no marca el límite máximo permitido (5 metros).',
      3: 'La conexión directa a la red de agua de la calle destruye el equipo atmosférico por exceso de presión.'
    },
    nivelBloom: 'Recordar',
    dificultad: 'Intermedio',
    puntos: 10
  },
  {
    id: 'tt-7',
    pregunta: 'Si el equipo pierde presión, temperatura por la parte superior, o se busca mejorar el rendimiento del circuito, ¿es recomendable bloquear o modificar el caño de venteo?',
    opciones: [
      'Sí, reemplazar el venteo por una válvula de alivio mecánica mejora considerablemente la presión.',
      'Sí, sellarlo evita la evaporación excesiva del agua durante los meses de verano.',
      'No, bajo ningún concepto se debe sellar o bloquear, ni reemplazar por una válvula de alivio, ya que esto puede provocar daños irreparables.',
      'Solo se debe sellar si la instalación se realiza en zonas con vientos fuertes superiores a 100 km/h.'
    ],
    respuestaCorrecta: 2,
    fuenteCita: 'El equipo es un sistema abierto a la atmósfera. Sellar o bloquear el caño de venteo presuriza el tanque y provoca su estallido o deformación irreversible.',
    justificacion: 'El caño de venteo o respiradero garantiza la operación a presión cero. Bloquearlo genera acumulación de vapor y sobrepresión que colapsa la estructura.',
    analisisDistractores: {
      0: 'Las válvulas mecánicas de alivio no ofrecen la vía libre requerida por un depósito atmosférico abierto.',
      1: 'Sellar el tanque para evitar evaporación destruirá el termotanque en el primer ciclo de ebullición.',
      3: 'Los vientos fuertes requieren fijar la tubería con soportes rígidos, nunca cerrar la salida libre del aire.'
    },
    nivelBloom: 'Analizar',
    dificultad: 'Avanzado',
    puntos: 10
  },
  {
    id: 'tt-8',
    pregunta: '¿Qué función específica cumple el ánodo de magnesio dentro del equipo?',
    opciones: [
      'Incrementar la temperatura del agua en días lluviosos.',
      'Retrasar y prevenir las incrustaciones o el ataque de aguas duras o salitrosas en los elementos más vulnerables.',
      'Filtrar sedimentos de la red hidráulica antes de que ingresen al tanque.',
      'Actuar como sensor de temperatura para el controlador electrónico.'
    ],
    respuestaCorrecta: 1,
    fuenteCita: 'El ánodo de magnesio actúa como sacrificio protegiendo contra la corrosión y las incrustaciones en soldaduras, sensores y resistencia eléctrica.',
    justificacion: 'Al ser electroquímicamente más activo que el acero del tanque, el magnesio atrae la corrosión galvánica consumiéndose progresivamente en lugar de las chapas.',
    analisisDistractores: {
      0: 'El ánodo de magnesio es un elemento de protección metálica sin función de generación térmica.',
      2: 'No posee estructura física de filtro de malla para retener partículas sólidas.',
      3: 'Es una barra sólida de magnesio pasiva, sin componentes electrónicos ni sensores de temperatura.'
    },
    nivelBloom: 'Comprender',
    dificultad: 'Fácil',
    puntos: 10
  },
  {
    id: 'tt-9',
    pregunta: 'Al realizar la conexión hidráulica en los niples de acero del tanque, ¿qué precaución mecánica es indispensable para no dañar el equipo?',
    opciones: [
      'Girar libremente los niples roscados hasta ajustarlos a la cañería externa.',
      'Desplazar axialmente (hacia adentro o afuera) los niples para que encajen mejor.',
      'Aplicar únicamente pegamento epoxi sin usar herramientas de sujeción.',
      'Utilizar una llave para sujetar y mantener fijo el niple de acero del tanque evitando que gire o se desplace.'
    ],
    respuestaCorrecta: 3,
    fuenteCita: 'Es indispensable usar una llave para inmovilizar el niple de salida del tanque y evitar que rote o sufra desplazamientos axiales que rompan las soldaduras internas.',
    justificacion: 'La sujeción con contra-llave absorbe el torque de ajuste, impidiendo que el esfuerzo torsional fisure la soldadura del acero inoxidable del depósito.',
    analisisDistractores: {
      0: 'Hacer girar el niple de salida fracturará la soldadura fina de la envolvente interna del tanque.',
      1: 'Desplazar el niple romperá el sello de inyección de poliuretano y la costura de soldadura.',
      2: 'Las uniones roscadas requieren selladores anaeróbicos/teflón y ajuste mecánico controlado.'
    },
    nivelBloom: 'Aplicar',
    dificultad: 'Intermedio',
    puntos: 10
  },
  {
    id: 'tt-10',
    pregunta: 'Para facilitar la inserción de los tubos de vacío en los retenes del tanque de forma segura, ¿qué producto de lubricación se debe utilizar?',
    opciones: [
      'Aceites lubricantes sintéticos y espesos.',
      'Cualquier lubricante que no sea soluble en agua para garantizar la hermeticidad.',
      'Una solución espesa de agua con detergente (lubricante soluble en agua).',
      'Grasa grafitada de alta densidad.'
    ],
    respuestaCorrecta: 2,
    fuenteCita: 'Se debe usar exclusivamente una solución espesa de agua con detergente (lubricante soluble en agua). Nunca aceites derivados del petróleo.',
    justificacion: 'El agua jabonosa lubrica la goma de silicona permitiendo el deslizamiento sin atacar el elastómero ni contaminar el agua sanitaria.',
    analisisDistractores: {
      0: 'Los aceites derivados del petróleo degradan, ablandan y destruyen las juntas de silicona sintética.',
      1: 'Los lubricantes insolubles en agua contaminan el agua de consumo y atacan los retenes.',
      3: 'La grasa grafitada reacciona químicamente con los empaques de silicona deteriorando su elasticidad.'
    },
    nivelBloom: 'Aplicar',
    dificultad: 'Fácil',
    puntos: 10
  },
  {
    id: 'tt-11',
    pregunta: '¿Qué componente absorbe principalmente la radiación solar y la transforma en energía térmica dentro del tubo de vacío?',
    opciones: [
      'La capa exterior de vidrio templado transparente.',
      'El recubrimiento selectivo de nitrato de aluminio (Al-N/Al) en el tubo interior.',
      'El tanque acumulador de acero inoxidable SUS304.',
      'La barra de ánodo de magnesio flotante.'
    ],
    respuestaCorrecta: 1,
    fuenteCita: 'El tubo interior de vidrio lleva un recubrimiento especial selectivo (usualmente nitrato de aluminio) de alta absorción y baja emisividad que capta la energía solar.',
    justificacion: 'El nitrato de aluminio depositado sobre la pared del tubo interno capta la radiación solar y la transforma en radiación térmica infrarroja retenida por el vacío.',
    analisisDistractores: {
      0: 'El vidrio exterior es transparente para permitir el paso máximo de fotones de luz.',
      2: 'El tanque de acero retiene el agua caliente pero está protegido dentro de la carcasa, no capta la radiación solar.',
      3: 'El ánodo de magnesio se ubica sumergido dentro del estanque y no interviene en la captación óptica.'
    },
    nivelBloom: 'Recordar',
    dificultad: 'Fácil',
    puntos: 10
  },
  {
    id: 'tt-12',
    pregunta: 'Si un tanque auxiliar o cisterna se encuentra a más de 5 metros de altura sobre el termotanque atmosférico, ¿qué elemento accesorio es obligatorio colocar?',
    opciones: [
      'Una bomba presurizadora trifásica de alta potencia.',
      'Un tanque de carga intermedia (tanque rompecarga o flotante regulador).',
      'Una válvula de retención de cierre rápido hidráulico.',
      'Un segundo ánodo de magnesio reforzado.'
    ],
    respuestaCorrecta: 1,
    fuenteCita: 'Para evitar que la presión de red o de un tanque elevado rompa el depósito atmosférico, se debe instalar un tanque de carga intermedia o rompecarga que reduzca la presión a cero.',
    justificacion: 'El tanque de carga o rompecarga actúa como regulador de nivel con válvula flotante, interrumpiendo la columna de presión hidráulica elevada.',
    analisisDistractores: {
      0: 'Agregar una bomba presurizadora aumentaría la presión haciendo colapsar de inmediato el tanque atmosférico.',
      2: 'La válvula de retención impide el reflujo del agua pero no atenúa la presión estática de la columna.',
      3: 'El ánodo es una barra galvánica que no regula presiones hidráulicas.'
    },
    nivelBloom: 'Aplicar',
    dificultad: 'Intermedio',
    puntos: 10
  }
];
