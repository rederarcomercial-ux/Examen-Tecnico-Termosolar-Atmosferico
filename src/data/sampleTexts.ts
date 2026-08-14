import { SampleText } from '../types';
import { TERMOTANQUES_SAMPLE_TEXT } from './termotanquesExamPreset';

export const SAMPLE_TEXTS: SampleText[] = [
  TERMOTANQUES_SAMPLE_TEXT,
  {
    id: 'pedagogia',
    titulo: 'Evaluación Formativa y Aprendizaje Significativo',
    materia: 'Pedagogía y Didáctica',
    nivel: 'Formación Docente',
    descripcion: 'Texto académico sobre la función reguladora de la evaluación y las ideas clave de Ausubel y Perrenoud.',
    contenido: `La evaluación formativa se define no como una calificación sumativa final, sino como un proceso continuo de regulación de la enseñanza y el aprendizaje. Siguiendo las contribuciones de Philippe Perrenoud, la evaluación en el aula debe permitir al docente identificar los esquemas de pensamiento de los estudiantes y ajustar las estrategias didácticas en tiempo real. 

David Ausubel sostiene en la Teoría del Aprendizaje Significativo que la condición fundamental para que un conocimiento perdure es que el alumno pueda relacionar el nuevo material de manera no arbitraria y sustantiva con sus ideas previas (subsumidores). Si la información es retenida de manera memorística y desconectada, no existe aprendizaje significativo.

Por su parte, los distractores y errores en las evaluaciones de opción múltiple no deben verse como meros fracasos del alumno, sino como indicadores del grado de comprensión y de los sesgos conceptuales frecuentes. Una evaluación bien diseñada utiliza la retroalimentación cualitativa (feedback) para ofrecer pistas pedagógicas, fomentando la metacognición y la autoevaluación reflexiva.`
  },
  {
    id: 'biologia',
    titulo: 'Fotosíntesis y Mecanismos Bioenergéticos Celulares',
    materia: 'Biología Celular',
    nivel: 'Secundaria / Terciario',
    descripcion: 'Análisis del proceso fotosintético en tilacoides y estroma, cloroplastos y ciclo de Calvin.',
    contenido: `La fotosíntesis es el proceso metabólico mediante el cual los organismos autótrofos convierten la energía luminosa en energía química almacenada en moléculas de glucosa. Este proceso ocurre en los cloroplastos de las células vegetales y consta de dos etapas principales: la fase lumínica o dependiente de la luz y la fase oscura o Ciclo de Calvin.

En la fase lumínica, que se lleva a cabo en la membrana de los tilacoides, la energía solar es absorbida por los pigmentos de fotosistema (principalmente la clorofila a y b). La energía capturada provoca la fotólisis del agua, liberando moléculas de oxígeno (O2) como subproducto e impulsando la síntesis de ATP y NADPH.

En la fase oscura, que ocurre en el estroma del cloroplasto, no se requiere luz directa pero sí los insumos producidos en la fase lumínica (ATP y NADPH). Mediante la enzima RuBisCO, el dióxido de carbono (CO2) es fijado e incorporado en una secuencia de reacciones químicas para sintetizar azúcares de tres carbonos (G3P), que posteriormente formarán glucosa.`
  },
  {
    id: 'historia',
    titulo: 'La Revolución de Mayo de 1810 y el Proceso Emancipador',
    materia: 'Historia Argentina y Latinoamericana',
    nivel: 'Secundaria / Universitario',
    descripcion: 'Factores causales, la teoría de la retroversión de la soberanía y el Cabildo Abierto del 22 de mayo.',
    contenido: `La Revolución de Mayo de 1810 en el Virreinato del Río de la Plata estuvo multicausalmente determinada por factores externos e internos. Entre las causas externas se destacan la invasión napoleónica a la Península Ibérica en 1808, la prisión del rey Fernando VII y la subsecuente caída de la Junta Central de Sevilla en mayo de 1810.

Al conocerse la noticia del colapso institucional en España, los criollos de Buenos Aires exigieron la convocatoria a un Cabildo Abierto. En el debate del 22 de mayo, el abogado Juan José Castelli fundamentó la posición patriota invocando la "teoría de la retroversión de la soberanía": ante la ausencia o cautiverio del monarca legítimo, la soberanía vuelve al pueblo, el cual tiene el derecho inalienable de instalar un gobierno provisorio.

El 25 de mayo de 1810 se constituyó la Primera Junta de Gobierno, presidida por Cornelio Saavedra y con Mariano Moreno como uno de sus secretarios clave. Aunque la Junta juró fidelidad formal a Fernando VII (estrategia conocida como la "máscara de Fernando VII"), el acontecimiento marcó la ruptura irreversible con la autoridad virreinal española y el inicio del proceso de emancipación en Sudamérica.`
  },
  {
    id: 'filosofia',
    titulo: 'El Falsacionismo y la Epistemología de Karl Popper',
    materia: 'Filosofía de la Ciencia',
    nivel: 'Universitario / Terciario',
    descripcion: 'El criterio de demarcación, la crítica al inductivismo y la asimetría lógica entre verificación y falsación.',
    contenido: `Karl Popper revolucionó la filosofía de la ciencia con su propuesta del Falsacionismo en su obra "La lógica de la investigación científica" (1934). Popper criticó severamente el inductivismo y el positivismo lógico, los cuales sostenían que las teorías científicas se demuestran o verifican mediante la acumulación reiterada de observaciones empíricas.

Según Popper, ninguna cantidad de observaciones confirmatorias (por ejemplo, ver millones de cisnes blancos) puede demostrar lógicamente la verdad universal de una afirmación ("todos los cisnes son blancos"). Sin embargo, una sola observación contradictoria (encontrar un solo cisne negro) basta para refutar o falsar categóricamente la hipótesis. Esta propiedad se conoce como la asimetría lógica entre verificación y falsación.

Por lo tanto, el criterio de demarcación popperiano para distinguir una teoría científica de una pseudocientífica o metafísica no es la "verificabilidad", sino la "falsabilidad". Una teoría es genuinamente científica si hace predicciones arriesgadas y precisas que, en principio, pueden ser contrastadas y potencialmente refutadas por la experiencia empírica. Las teorías que explican absolutamente cualquier resultado posible no son falsables y, por ende, carecen de carácter científico.`
  }
];
