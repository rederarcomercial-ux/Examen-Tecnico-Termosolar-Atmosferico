export interface MasterQuestion {
  id: number;
  q: string;
  options: string[];
  correct: number;
  explanation: string;
}

export const DEFAULT_INSTRUCTOR_EMAIL = 'solucionessustentables2000@gmail.com';

export const MASTER_QUESTIONS: MasterQuestion[] = [
  {
    id: 1,
    q: "Según el manual, ¿cómo logra el termotanque solar calentar el agua a través de los tubos colectores de vacío?",
    options: [
      "Mediante una resistencia eléctrica que permanece encendida continuamente.",
      "Por el efecto invernadero: el tubo exterior transparente y el interior con recubrimiento de nitrato de aluminio atrapan el calor, y el vacío entre ambos reduce en más del 95% las pérdidas de calor.",
      "A través de una bomba recirculadora externa que inyecta calor por fricción.",
      "Mediante una cámara de aire simple conectada al caño de venteo."
    ],
    correct: 1,
    explanation: "Texto textual del manual: 'Básicamente por el efecto invernadero... Los tubos colectores están compuestos por 2 tubos de vidrio templado (borosilicato) concéntricos... El tubo exterior es transparente y el interior tiene un recubrimiento de nitrato de aluminio que actúa como cuerpo opaco absorbiendo el calor captado del sol. En su fabricación, al espacio entre ambos se le extrajo el aire provocando un vacio, que reduce en más del 95 % las pérdidas de calor'."
  },
  {
    id: 2,
    q: "Según el manual, ¿cómo se desplaza y acumula el agua en el tanque en un sistema por termosifón?",
    options: [
      "Requiere obligatoriamente de una bomba eléctrica o componente mecánico.",
      "Por convección natural, producto del cambio de densidad o peso específico del agua al calentarse (el agua caliente disminuye su peso y sube al tanque, mientras la fría desciende al colector).",
      "Por la presión del viento que empuja el agua a través del venteo.",
      "Por la succión ejercida por el ánodo de magnesio ubicado en el centro."
    ],
    correct: 1,
    explanation: "Texto del manual: 'El agua se desplaza del colector sin necesidad de bombas, componentes eléctricos o mecánicos. En este sistema, también llamado por termosifón, el desplazamiento del agua entre el colector y el tanque acumulador es por convección natural, producto del cambio de densidad o peso especifico del agua al calentarse...'"
  },
  {
    id: 3,
    q: "Ante la ausencia de sol durante la noche, ¿cuál es la pérdida de temperatura del agua en el tanque acumulador según el manual?",
    options: [
      "El equipo pierde todo su calor si no tiene apoyo eléctrico.",
      "Pérdidas de 3 a 6 grados cada 24 horas, gracias a la capa de espuma de poliuretano expandido.",
      "Pérdidas de 15 a 20 grados cada 12 horas.",
      "Menos de 1 grado cada 48 horas."
    ],
    correct: 1,
    explanation: "Texto del manual: 'El tanque acumulador está aislado con una capa de espuma de poliuretano expandido, las pérdidas de temperatura ante la ausencia de sol son de 3-6 grados cada 24 hs'."
  },
  {
    id: 4,
    q: "Según el manual, ¿cuál es la orientación e inclinación adecuada del equipo en el territorio argentino?",
    options: [
      "Mirando al Sur geográfico con inclinación de 15°.",
      "Mirando al Norte geográfico (desviaciones de hasta 20° al Este u Oeste no modifican sustancialmente el rendimiento) y con una inclinación de 45°.",
      "Mirando estrictamente al Este con inclinación de 90°.",
      "Mirando al Oeste con inclinación horizontal de 0°."
    ],
    correct: 1,
    explanation: "Texto del manual: 'Deberá instalarse en un lugar soleado, siempre mirando al norte geográfico; desviaciones de hasta 20 ª al Este u Oeste no modifican sustancialmente su rendimiento... La inclinación del colector del termotanque es de 45º, adecuada para gran parte del territorio argentino...'"
  },
  {
    id: 5,
    q: "A los efectos de aprovechar el rendimiento al máximo, ¿en qué horario no debe haber sombras sobre el colector durante los días más cortos del año (Junio-Julio)?",
    options: [
      "Entre las 6 y las 9 horas.",
      "Entre las 9 y las 15 horas.",
      "Entre las 16 y las 20 horas.",
      "Únicamente a las 12:00 del mediodía."
    ],
    correct: 1,
    explanation: "Texto del manual: '...es importante a los efectos de aprovechar su rendimiento al máximo, no tener sombras sobre el colector entre las 9 y las 15 horas durante los días más cortos del año. – Meses de Junio-Julio'."
  },
  {
    id: 6,
    q: "Para evitar sombras en invierno, ¿cuál es la separación mínima necesaria entre el equipo solar y un obstáculo (pared, tapial, árbol, etc.) según el manual?",
    options: [
      "Igual a la mitad de la altura del obstáculo.",
      "Equivalente al doble de la altura del obstáculo (ejemplo: si hay un tapial de 1 metro al este, alejar el equipo 2 metros hacia el oeste).",
      "Exactamente 50 cm sin importar la altura del tapial.",
      "Diez metros de distancia fija."
    ],
    correct: 1,
    explanation: "Texto del manual: 'la separación entre el equipo solar y el obstáculo debe ser equivalente al doble de la altura del obstáculo. Esto aplica para toda obstrucción que se encuentre al frente (norte) o a los laterales del equipo (este y oeste). Ejemplo: si hay un tapial de 1 metro de altura al este, el equipo debe quedar alejado 2 metros hacia el Oeste del tapial'."
  },
  {
    id: 7,
    q: "¿Qué resistencia al viento y al impacto de granizo tienen el equipo y los tubos según el manual?",
    options: [
      "Vientos de hasta 40 km/h y granizo de 5 mm.",
      "El equipo resiste vientos de hasta 120 km/h y los tubos resisten granizos de hasta 25 mm de diámetro.",
      "Vientos de hasta 300 km/h y cualquier tipo de impacto.",
      "No resiste ningún viento superior a 30 km/h sin romperse."
    ],
    correct: 1,
    explanation: "Texto del manual: 'El equipo, instalado y fijado correctamente a la superficie, resiste vientos de hasta 120km/h. Los tubos de vidrio resisten granizos de hasta 25 mm de diámetro'."
  },
  {
    id: 8,
    q: "Según las advertencias del manual, ¿por qué NO se debe cargar el tanque con agua si el equipo estuvo expuesto al sol por más de media hora?",
    options: [
      "Porque el agua se calienta demasiado rápido para el consumo.",
      "Porque el agua fría puede romper los tubos por el cambio drástico de temperatura (choque térmico) y deformar el tanque interno.",
      "Porque se bloquea automáticamente el ánodo de magnesio.",
      "Porque se activa la alarma del controlador electrónico."
    ],
    correct: 1,
    explanation: "Texto del manual en mayúsculas destacadas: 'NO CARGUE EL TANQUE CON AGUA SI EL EQUIPO ESTUVO EXPUESTO AL SOL POR MAS DE MEDIA HORA, YA QUE EL AGUA FRIA PUEDE ROMPER LOS TUBOS POR EL CAMBIO DRASTICO DE TEMPERATURA Y DEFORMAR EL TANQUE INTERNO DEL EQUIPO. Espere hasta al anochecer para cargarlo de agua'."
  },
  {
    id: 9,
    q: "Antes de colocar cada tubo colector, ¿cómo se deben lubricar los extremos y qué lubricantes están prohibidos?",
    options: [
      "Se debe usar grasa pesada de litio o aceite quemado de motor.",
      "Sumergir el extremo abierto unos 30 cm en una solución espesa de agua con detergente (50% agua y 50% detergente). NO usar aceites o lubricantes no solubles en agua.",
      "Se deben colocar completamente secos sin ningún tipo de líquido.",
      "Se debe utilizar pegamento de silicona neutra o sellador de poliuretano."
    ],
    correct: 1,
    explanation: "Texto del manual: '1. Sumergir el extremo abierto unos 30 cm. en una solución espesa de agua con detergente (50 % de agua y 50 % de detergente)... NO use aceites o lubricantes NO solubles en agua'."
  },
  {
    id: 10,
    q: "Según el manual, ¿cómo se detecta si un tubo de vacío perdió el vacío por una fisura o golpe?",
    options: [
      "El tubo se torna completamente de color azul oscuro.",
      "La capa plateada en el extremo inferior del tubo se vuelve blanca - como una nube - y debe reemplazarse.",
      "El tubo comienza a vibrar y hacer ruido con el sol.",
      "El agua sale con espuma por las canillas."
    ],
    correct: 1,
    explanation: "Texto del manual: 'Cuando la capa plateada en este extremo del tubo se vuelve blanca - como una nube- indica que el mismo ha perdido el vacio por una fisura debida a un golpe, en este caso este tubo debe reemplazarse'."
  },
  {
    id: 11,
    q: "¿Cuál es la función del ánodo de magnesio provisto con el equipo según la Ficha Técnica del manual?",
    options: [
      "Calentar el agua en días muy lluviosos.",
      "Retrasa y previene las incrustaciones o el ataque de aguas duras o salitrosas en los elementos más vulnerables dentro del acumulador solar (resistencia eléctrica, sensores, soldaduras).",
      "Medir el nivel de agua para enviarlo al tablero digital.",
      "Evitar que los tubos giren con el viento."
    ],
    correct: 1,
    explanation: "Texto del manual (Ficha Técnica): 'Ánodo De Magnesio: Retrasa y previene las incrustaciones o el ataque de aguas duras o salitrosas en los elementos más vulnerables dentro del acumulador solar (resistencia eléctrica, sensores, soldaduras)'."
  },
  {
    id: 12,
    q: "¿A qué presiones debe funcionar el equipo para evitar pérdidas y cuál es la altura máxima de columna de agua admisible sobre el tanque sin accesorios reguladores?",
    options: [
      "Presiones mayores a 5 kg/cm² (50 metros de columna de agua).",
      "Presiones menores a 0.5 Kg/cm² (no se deben superar los 5 metros por encima del tanque del calefón; 1 m de columna de agua = 0.1 Kg/cm²).",
      "Cualquier presión de bomba presurizadora sin límite.",
      "Presión cero absoluta únicamente."
    ],
    correct: 1,
    explanation: "Texto del manual (Generales): 'Para evitar pérdidas el equipo debe funcionar a presiones menores a 0.5 Kg/cm2, (considere que 1 m de columna de agua son 0,1Kg/cm2, es decir no se deben superar los 5 metros por encima del tanque del calefón). Si la presión fuese mayor, colocar el tanque de regulación de presión... o un tanque de agua fría auxiliar'."
  },
  {
    id: 13,
    q: "En una instalación de alimentación directa desde depósito de agua elevado, ¿qué función cumple el caño de venteo y qué altura debe tener?",
    options: [
      "Debe estar sellado con un tapón hermético para no perder calor.",
      "Actúa como corte automático de llenado e igualador de presiones, debiendo extenderse a una altura ligeramente superior a la del depósito de agua.",
      "Debe medir exactamente 10 cm y colocarse hacia abajo.",
      "Se debe conectar directamente al desagüe pluvial."
    ],
    correct: 1,
    explanation: "Texto del manual: 'El venteo cumple la función de: Corte automático de llenado del equipo sin elementos mecánicos, pues iguala las presiones dentro del acumulador solar con las del depósito de agua, para este fin el venteo deberá extenderse a una altura ligeramente superior a la del depósito de agua. Actuar como alivio del incremento de presión...'"
  },
  {
    id: 14,
    q: "Según el manual, ¿cuál es la función del Tanque Flotante (asistente) y del Tanque Regulador de Presión?",
    options: [
      "Aumentar la presión de agua caliente en la ducha.",
      "Permitir alimentar el equipo desde un tanque elevado, agua de red o bomba hidroneumática/presurizadora, cortando o regulando la presión para no dañar el acumulador.",
      "Almacenar agua caliente adicional para la noche.",
      "Mezclar el agua caliente con agua fría a 50 °C a la salida del termotanque."
    ],
    correct: 1,
    explanation: "Texto del manual: 'Tanque Flotante: Cuenta con un flotante mecánico que corta el paso de agua de alimentación cuando el acumulador solar está lleno. Permite alimentar el equipo desde un tanque elevado, agua de red o desde bomba hidroneumática o presurizadora. Tanque Regulador De Presión: Flotante con corte automático de carga lenta...'"
  },
  {
    id: 15,
    q: "¿Dónde se instala la Válvula Mezcladora Termostática Regulable y a qué temperatura recomienda graduarla el manual?",
    options: [
      "Se instala en el caño de venteo y se gradúa a 90 °C.",
      "Se instala a la salida de agua caliente del equipo solar en combinación con agua fría para evitar quemaduras y se recomienda graduar en 50 °C.",
      "Se instala en la entrada del tanque asistente y se gradúa a 20 °C.",
      "Se instala adentro de los tubos de vacío y no se puede regular."
    ],
    correct: 1,
    explanation: "Texto del manual: 'Válvula Mezcladora Termostática Regulable: Permite alimentar la instalación de agua caliente a una temperatura uniforme, se instala la salida de agua caliente del equipo solar en combinación con la alimentación de agua fría. Evita escaldaduras... Por lo general estas válvulas permiten graduar la mezcla de 40 a 65 grados. Se recomienda graduar en 50 °C'."
  },
  {
    id: 16,
    q: "Cuando se instala un controlador electrónico con sensor y válvula solenoide, ¿qué indicación IMPORTANTE da el manual sobre los caños pescadores?",
    options: [
      "Deben soldarse al fondo del tanque acumulador.",
      "Se deben retirar los 2 caños pescadores removibles que trae el equipo.",
      "Deben dejarse puestos obligatoriamente para que funcione la solenoide.",
      "Deben colocarse dentro del caño de venteo."
    ],
    correct: 1,
    explanation: "Texto del manual en mayúsculas destacadas: 'Importante: CUANDO SE UTILIZA EL CONTROLADOR ELECTRONICO SE DEBEN RETIRAR LOS 2 CAÑOS PESCADORES REMOVIBLES QUE TRAE EL EQUIPO'."
  },
  {
    id: 17,
    q: "Para la instalación de la resistencia eléctrica con termostato, ¿qué materiales y protecciones eléctricas exige el manual?",
    options: [
      "Cable unipolar de 1 mm² y llave de luz común.",
      "Cable tripolar tipo taller (según norma IRAM-NM 247) de 2,5 mm², llave térmica de 10 A, disyuntor de 16 A / 30 mA y descarga a tierra fijada a la estructura.",
      "Cable paralelo de velador sin llave térmica ni disyuntor.",
      "Conexión directa sin fusible a la red de 380V trifásica."
    ],
    correct: 1,
    explanation: "Texto del manual: 'Materiales a utilizar: Cable tripolar tipo taller (según norma IRAM-MN 247) de 2,5mm2 de sección, certificado para condiciones de intemperie... Debe colocar una llave térmica o Interruptor termo-magnético de 10 A. El disyuntor es un elemento necesario de uso obligatorio... debe ser de uso domiciliario de 16 A y una sensibilidad máxima de 30mA... Conecte los cables y la descarga a tierra... fíjelo a un bulón con tuerca de la estructura'."
  },
  {
    id: 18,
    q: "Antes de activar la resistencia eléctrica, ¿qué verificación de nivel de agua exige obligatoriamente el manual?",
    options: [
      "Que el equipo esté completamente vacío.",
      "Cerciorarse que el equipo cuente con más del 80% de su capacidad de agua acumulada para que la resistencia quede inmersa totalmente en el agua.",
      "Que el tanque tenga un máximo del 10% de agua.",
      "No requiere tener agua para la prueba inicial."
    ],
    correct: 1,
    explanation: "Texto del manual: 'ATENCION: antes de activar la resistencia eléctrica cerciórese que el equipo cuente con más del 80 % de su capacidad de agua acumulada para que la resistencia quede inmersa totalmente en el agua, caso contrario la resistencia se dañara y deberá reemplazarla'."
  },
  {
    id: 19,
    q: "En una integración en serie con un calefón a gas o eléctrico, ¿cómo operan las válvulas según el manual?",
    options: [
      "La Válvula 1 y la Válvula 2 deben estar siempre cerradas.",
      "La Válvula 1 (by-pass original) permanece siempre cerrada y la Válvula 2 (paso solar) siempre abierta; el calefón permanece apagado y el equipo solar abastece directamente o actúa como economizador.",
      "El calefón debe estar al máximo las 24 horas del día.",
      "Se debe anular la salida de agua caliente del termotanque solar."
    ],
    correct: 1,
    explanation: "Texto del manual: 'La Válvula 1 permanece siempre cerrada, anula la instalación original y solo se habilita si el termotanque solar sale de servicio. La Válvula 2 siempre permanece abierta... En condiciones climáticas normales, el calefón estará APAGADO, y la provisión de agua caliente será 100 % directa del solar, si la radiación solar fuese insuficiente... el equipo solar trabaja como ECONOMIZADOR del calefón'."
  },
  {
    id: 20,
    q: "Según la sección de MANTENIMIENTO del manual, ¿qué tareas se deben realizar una vez al año?",
    options: [
      "Pintar los tubos con pintura negra y cambiar los bulones.",
      "Drenar el acumulador descalzando la cañería desde la unión doble para enjuagar sedimentos, retirar los tubos y lavar su interior con solución jabonosa.",
      "Cambiar el tanque acumulador completo y la estructura soporte.",
      "Rellenar los tubos de vacío con gas refrigerante."
    ],
    correct: 1,
    explanation: "Texto del manual (Mantenimiento): '2. Una vez al año se debe: drenar el acumulador, esto se hace cerrando las válvulas de ingreso de agua y descalzando la cañería de salida desde la unión doble... enjuagando varias veces para desplazar posibles sedimentos depositados en la base... retirar los tubos y lavar su interior con solución jabonosa, pudiendo utilizar agua a presión (hidrolavadora)...'."
  }
];
