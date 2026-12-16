// Añade los vídeos en la carpeta videos y escribe su ruta en video y videoRespuesta.
const preguntas = [
{cat:'refranes',q:'A quien madruga…',op:['Dios le ayuda','El sol le saluda','Nunca le falta trabajo'],ok:0,exp:'Anima a tomar la iniciativa y aprovechar las oportunidades.',video:'videos/refran-001.mp4',ia:true,videoAcierto:'videos/refran-001-acierto.mp4',videoError:'videos/refran-001-error.mp4'},
{cat:'refranes',q:'En casa del herrero…',op:['Martillo de hierro','Cuchillo de palo','Siempre hay fuego'],ok:1,exp:'A veces falta precisamente aquello que alguien sabe hacer mejor.',video:'',videoRespuesta:''},
{cat:'refranes',q:'Más sabe el diablo por viejo…',op:['Que por listo','Que por sabio','Que por diablo'],ok:2,exp:'Reconoce el valor de la experiencia acumulada.',video:'',videoRespuesta:''},
{cat:'expresiones',q:'¿Qué significa estar en las nubes?',op:['Estar distraído','Tener frío','Viajar mucho'],ok:0,exp:'Significa estar despistado o pensando en otra cosa.',video:'',videoRespuesta:''},
{cat:'expresiones',q:'¿Qué significa tirar la casa por la ventana?',op:['Mudarse','Gastar mucho en una celebración','Limpiar la casa'],ok:1,exp:'Se utiliza cuando alguien hace un gasto extraordinario.',video:'',videoRespuesta:''},
{cat:'expresiones',q:'¿Qué significa dar en el clavo?',op:['Construir una mesa','Equivocarse','Acertar'],ok:2,exp:'Significa acertar con una respuesta o solución.',video:'',videoRespuesta:''},
{cat:'palabras',q:'¿Qué es una alcuza?',op:['Un recipiente para aceite','Una manta','Un tipo de zapato'],ok:0,exp:'Es un recipiente tradicional utilizado para guardar aceite.',video:'',videoRespuesta:''},
{cat:'palabras',q:'¿Para qué sirve un botijo?',op:['Guardar libros','Conservar el agua fresca','Medir el tiempo'],ok:1,exp:'El barro poroso permite enfriar el agua por evaporación.',video:'',videoRespuesta:''},
{cat:'palabras',q:'¿Qué es una talega?',op:['Una silla','Una herramienta de campo','Una bolsa de tela'],ok:2,exp:'Es una bolsa, normalmente de tela, utilizada para transportar cosas.',video:'',videoRespuesta:''},
{cat:'edadismo',q:'¿Qué es el edadismo?',op:['Discriminar por la edad','Celebrar cumpleaños','Estudiar historia'],ok:0,exp:'El edadismo incluye estereotipos, prejuicios y discriminación por edad.',video:'',videoRespuesta:''},
{cat:'edadismo',q:'Una persona mayor quiere aprender a usar una aplicación. ¿Qué hacemos?',op:['Decidir por ella','Ofrecer ayuda si la desea','Decirle que es demasiado tarde'],ok:1,exp:'Aprender es posible a cualquier edad. Respetar la autonomía es fundamental.',video:'',videoRespuesta:''},
{cat:'edadismo',q:'¿Qué favorece la convivencia entre generaciones?',op:['Separar siempre por edades','Suponer que todos piensan igual','Compartir experiencias y escucharse'],ok:2,exp:'El intercambio de conocimientos y la escucha mutua ayudan a cuestionar prejuicios.',video:'',videoRespuesta:''}
];
