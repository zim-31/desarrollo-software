### 4

En este desafío se propone el desarrollo y prueba de un programa para resolver un problema de verificación de equilibrio del conjunto de símbolos de agrupamiento (paréntesis, corchetes, llaves) en una cadena que representa una expresión aritmética o lógica.

Se tiene una cadena de caracteres que solo puede contener símbolos de agrupamiento (paréntesis, corchetes o llaves, abiertos o cerrados), dígitos, letras y símbolos de operadores aritméticos o lógicos. La consigna es analizar esa cadena, e informar si la misma tiene correctamente equilibrados los símbolos de agrupamiento, además de algún otro resultado que surgirá del mismo análisis. 

Ejemplo 1: la cadena "[2*(3-a)]+b-(x+z)" está correctamente equilibrada: todo símbolo de agrupamiento abierto, tiene ubicado (en el orden correcto) su correspondiente símbolo de cierre.

Ejemplo  2: la cadena "{[2*(3-a)]+b-(x+z)}/[(5+d)*(6+t)]" está correctamente equilibrada: todo símbolo de agrupamiento abierto, tiene ubicado (en el orden correcto) su correspondiente símbolo de cierre.

Ejemplo  3: la cadena "{[2*(3-a])+b-(x+z)}/[(5+d)*(6+t)]" NO está correctamente equilibrada: los dos símbolos de apertura marcados en rojo, tienen incorrectamente ubicados sus símbolos de cierre (también marcados en rojo).

Ejemplo  4: la cadena "{[2*(3-a)]+b-(x+z)}/[(5+d)*(6+t)]))]}" NO está correctamente equilibrada: si bien todo símbolo de agrupamiento abierto tiene ubicado (en el orden correcto) su correspondiente símbolo de cierre, resulta que en este caso aparecen símbolos de cierre de más (los resaltados en rojo).

Ejemplo  5: la cadena "{[2*(3-a)]+b-(x+z)}/[(5+d)*(6+t)](([" NO está correctamente equilibrada: si bien hasta el primer paréntesis abierto marcado en rojo todo símbolo de agrupamiento abierto, tiene ubicado (en el orden correcto) su correspondiente símbolo de cierre, resulta que en este caso aparecen símbolos de apertura de más (los resaltados en rojo).

Las cadenas a analizar serán 8(ocho) y vendrán todas en un archivo de texto simple llamado expresiones.txt (que puede descargar haciendo click aquí). Ese archivo contiene ocho líneas, y obviamente cada línea es una de las cadenas a analizar. Cada línea de separa de la siguiente con un salto de línea. Su tarea:

a.) Cree un proyecto nuevo en PyCharm para desarrollar el programa que necesitará en este desafío.

b.) Descargue el archivo expresiones.txt provisto por la Cátedra, e inclúyalo en el proyecto que acaba de crear.

c.) Cree su programa dentro del proyecto, y en ese programa, asegúrese de que cuando abra el archivo de texto sea el archivo expresiones.txt que tiene en el proyecto.

d.) El programa que desarrolle, debe abrir ese archivo, procesarlo línea por línea (es decir: cadena por cadena), y por cada cadena deberá ser capaz de indicar:

    d.1) Si la cadena está correctamente equilibrada (Ok).

    d.2) O bien, si está desequilibrada porque hay símbolos de cierre de más (Sobran cierres).

    d.3) O bien, si está desequilibrada porque hay símbolos de apertura incorrectamente cerrados (Desequilibrio interno).

    d.4) O bien, si está desequilibrada porque hay símbolos de apertura de más (Sobran aperturas).

e.) En las preguntas que siguen en este desafío, se dará opción para que el estudiante elija alguna de esas alternativas, para cada una de las ocho cadenas que deben procesar.

f.) Se incluye una pregunta conceptual extra para responder en relación al problema. Además, recuerden que al tratarse de un desafío de programación se les pide al final que suban el código fuente que hayan desarrollado, pero solo por razones de completitud de la tarea, y por si en algún momento fuese necesario hacer alguna revisión de ese fuente (por el motivo que sea).

g.) Más abajo, en este mismo enunciado, se sugiere un algoritmo en pseudocódigo para resolver el problema usando una pila de caracteres para llevar a cabo el control (y es ESA solución la que nos interesa que intenten programar, más allá de que seguro existen muchas otras formas de hacerlo).

h.)  Para el desarrollo de sus programa, los estudiantes pueden usar las herramientas y técnicas del lenguaje que consideren oportunas, sin restricción de ningún tipo. Solo resuélvanlo. Como quieran. Como puedan. Como les parezca.



El esquema de pesudocódigo usando una pila sugerido para el algoritmo general podría ser el siguiente:
Abrir el archivo de texto.
Para cada expresion del archivo:
    Crear una pila p inicialmente vacía.
    Para cada símbolo s en la expresion:
        Si s es de apertura:
            Almacenarlo en la pila p.
        sino:
            Si s es de cierre:
                Si la pila p está vacía:
                    Mostrar "Sobran cierres" 
                sino:
                    Retirar de la pila p un valor y guardarlo en ps.
                    Si s no es el opuesto de ps:
                        Mostrar "Desequilibrio interno" 
    Si la pila p no terminó vacía:
        Mostrar "Sobran aperturas"
    sino:
        Mostrar "Ok"
El algoritmo está basado en el uso de una pila para darle más fuerza a ese tema en la última parte del cursado. Es sencillo, aunque tiene algunos detalles que deberán analizar con calma para no complicarse innecesariamente. Piensen. Compartan ideas. Usen el Foro General del Curso para consultar. Pregunten en los grupos de WSP. No duerman. Ya falta poco. ¡Un esfuerzo más!

### 3

En este desafío se propone el desarrollo y prueba de un programa para resolver un problema de conteo de palabras que vienen distribuidas en una matriz de caracteres.

Se tiene una matriz de caracteres ya creada (que luego se indicará cómo debe ser obtenida) y un listado de palabras. Su tarea es crear un programa que busque en la matriz las palabras provenientes del listado. Las palabras pueden aparecer horizontalmente (solo de izquierda a derecha) o verticalmente (solo de arriba hacia abajo). Por simplicidad, el orden de la matriz es de 64x64. El programa debe obtener y mostrar la cantidad de veces que aparece cada palabra del listado en la matriz.

Para la creación de la matriz se provee un módulo generador.py (que puede descargar comprimido haciendo click en el nombre del módulo o también haciendo click aquí) ya programado por los docentes de la Cátedra, conteniendo una función generar_matriz() que los estudiantes obligatoriamente deberán usar para crear la matriz que servirá como fuente para detectar las palabras pedidas.

Su tarea:

a.) Cree un proyecto nuevo en PyCharm para desarrollar el programa que necesitará en este desafío.

b.) Descargue y descomprima el archivo generador.py provisto por la Cátedra, e inclúyalo en el proyecto que acaba de crear.

c.) Cree un programa dentro del proyecto, e importe el módulo generador.py en ese programa.

d.) En el programa que desarrolle, debe definir una lista de cadenas (con las palabras tal cual se indican más abajo) y luego invocar a la función generador.generar_matriz() pasándole como parámetro la lista de palabras que acaba de definir, para crear y obtener la matriz de caracteres que tiene que procesar. Todo debe hacerse en la forma que se indica a continuación:

palabras = [
               "libro", "ventana", "cielo", "mariposa", "camino", "esperanza",
               "nube", "sol", "luz", "silencio", "noche", "flor"
]
matriz = generador.generar_matriz(palabras)
e.) La secuencia anterior asignará en la variable matriz una referencia a una matriz de caracteres cuadrada, de orden 64*64 con caracteres aleatoriamente dispuestos, pero conteniendo en alguna parte las  cadenas de la lista palabras que se envió como parámetro. Esas palabras podrán estar contenidas entre 0 y 8 veces cada una, siempre en forma horizontal de izquierda a derecha, o en forma vertical de arriba hacia abajo.

f.) La invocación matriz = generador.generar_matriz(palabras) creará exactamente la misma matriz cada vez que la ejecute, por lo que no debe preocuparse: sus datos serán siempre los mismos, siempre y cuando el parámetro sea una lista definida exactamente como se muestra en el modelo. Con otras cadenas en esa lista la matriz generada será diferente: asegúrese de invocar a la función pasando ESA lista como parámetro, con ESAS cadenas, en el MISMO orden que se muestra en el modelo. 

g.) En el mismo programa, implemente un algoritmo para contar la cantidad de veces que cada palabra de la lista aparece en la matriz. Puede definir el algoritmo de conteo como prefiera, o puede implementar el algoritmo que se sugiere en el pseudocódigo que se indica más abajo.  

h.) Recuerden que al tratarse de un desafío de programación, se les pedirá al final que suban el código fuente que hayan desarrollado, pero solo por razones de completitud de la tarea, y por si en algún momento fuese necesario hacer alguna revisión de ese fuente (por el motivo que sea). Para el desarrollo de sus programa, los estudiantes pueden usar las herramientas y técnicas del lenguaje que consideren oportunas, sin restricción de ningún tipo. Solo resuélvanlo. Como quieran. Como puedan. Como les parezca.



Un esquema de pesudocódigo para algoritmo general podría ser el siguiente:

0.) Defina una clase FrecuenciaPalabra para registros/objetos con dos atributos: self.palabra y self.cantidad. En cada objeto de esta clase, se almacenará una palabra (en el atributo self.palabra), y la cantidad de veces que esa palabra fue detectada en la matriz (en el atributo self.cantidad).

1.) Defina la lista palabras, con las cadenas que se indicaron en el modelo de más arriba.

2.) Invoque a la función generador.generar_matriz(), para crear la matriz en la forma que se indicó en el modelo de más arriba.

3.) Defina un vector frecuencias inicialmente vacío. En este vector se guardarán luego objetos de la clase FrecuenciaPalabra a medida que sea necesario.

4.) Para cada palabra en la lista palabras:

4.1.) Buscar palabra en la matriz, tanto en forma vertical como horizontal, y contar cada aparición en el contador cantidad.
4.2.) Crear un registro/objeto de tipo FrecuenciaPalabra, con la palabra que se buscó y con el valor cantidad que haya obtenido.
4.3.) Agregar ese objeto al vector frecuencias.

5.) Mostrar el arreglo frecuencias (todas las palabras acompañadas de su frecuencia de aparición en la matriz).

Obviamente, deberán ser prolijos y precisos para armar el proyecto, importar el módulo, crear la lista de palabras, crear la matriz, y desarrollar el programa. Ya deben haber notado que en el pseudocódigo general que les acabamos de plantear, queda para ustedes completamente la forma de implementar el paso 4.1... Tómenlo con calma. Piensen. Compartan ideas. Usen el Foro General del Curso para consultar. Pregunten en los grupos de WSP. No duerman. 

### 1

Las actividades designadas como Desafíos (o Desafíos de Programación) son retos de programación, mediante los cuales se solicita a los alumnos plantear un script / programa en Python que resuelva uno o más problemas dados, procesar ciertos datos fijos con esos programas, y luego, simplemente, subir al aula virtual los resultados que haya obtenido para que sean validados. Se pedirá que suban el código fuente del programa que desarrollen, a los efectos de cualquier control posterior que sea necesario realizar, por cualquier motivo. Un desafío, además, incluye alguna pregunta de opciones múltiples, o de escritura de una respuesta de texto, que pueden (o no) sumar a la calificación.

Cuando haya vencido el plazo para subir las respuestas, los profesores publicarán los programas cuya estructura se sugiere como solución para el desafío, de forma que los alumnos puedan (por sus propios medios) controlar y comparar contra sus propias soluciones.

Este primer Desafío es sencillo y lo asumimos como una forma de "entrada en calor" para enfrentar este tipo de evaluaciones. El enunciado del problema a resolver es el siguiente:

Desarrolle un programa o script Python que permita cargar por teclado un número entero (que puede ser negativo, cero o positivo), de no más de tres dígitos.

Obviamente, el número cargado estará en base 10 (es decir, estará compuesto por dígitos entre el 0 y 9). El programa debe convertir ese número en base 10, a su correspondiente valor en base 9 (es decir, un número en que los "dígitos" serán valores entre 0 y 8).

Por ejemplo, si el número en base 10 cargado es 998, entonces el programa deberá mostrar el valor 1328 (que es el número 998 en base 10, convertido a base 9).

Existen varias vías para hacer la conversión de un número en una base, a su correspondiente en otra base. La más difundida es la que se conoce como conversión por divisiones sucesivas: Si asumimos que la base de conversión es 9, se divide en forma entera al número original por 9. Si el cociente es mayor o igual a 9, se vuelve a dividir en forma entera el cociente parcial por 9, y así se prosigue hasta dar con un cociente menor a 9. Ese último cociente será el primer dígito de la izquierda del número cambiado de base. Y los otros dígitos se obtienen tomando los restos de las divisiones que se hicieron, en orden inverso al de las divisiones.

Si tomamos el ejemplo del número original 998 en base 10, el proceso sería:

 998 // 9 = 110 con resto de 8.
110 // 9  = 12   con resto de 2.
12 // 9    = 1     con resto de 3.
Y como el último cociente es 1 (menor a 9), el proceso se detiene allí. El número 998 (base 10) convertido a base 9 será 1328: el último cociente es el primer dígito, y los restos 3, 2 y 8 (en ese orden) serán los dígitos que faltan.

Si el número de entrada fuese negativo, entonces se toma su valor absoluto (el valor en positivo), se convierte en forma normal como se acaba de describir, y al resultado final se le agrega el signo menos (o se le cambia el signo).

Es relativamente simple probar (aunque no lo haremos aquí) que si el número de entrada (en base 10) tiene solo tres dígitos de largo (positivo o negativo, pero con no más de 3 dígitos), entonces incluso en el peor caso bastará con a lo sumo 3 divisiones para hacer la conversión. El ejemplo que hemos mostrado más arriba justamente necesita solo tres divisiones.

En este primer desafío, asumiremos que el usuario cargará un número compuesto solo por dígitos del 0 al 9, y eventualmente un signo menos adelante. El alumno no debe preocuparse por casos extraños en el que usuario cargue letras o caracteres que no sean ni dígitos ni el signo menos. Pero sí podrá ocurrir que el usuario cargue un número de más de tres dígitos: si ese fuese el caso, el programa deberá mostrar un mensaje que diga "Valor no admitido".

A los efectos de ayudar a organizar la ideas y favorecer que los alumnos puedan desarrollar un programa en forma rápida, les dejamos aquí una propuesta de solución en pseudocódigo. Los detalles finos de este proceso, obviamente, quedan a cargo de los estudiantes (un proceso en pseudocódigo, al fin y al cabo, es un organizador de ideas, pero luego hay que implementar esas ideas en un lenguaje de programación...)


Proceso de conversión de base 10 a base 9:
    1.) Cargar el valor en base 10 en la variable num_base_10.
    2.) Si num_base_10 tiene tres o menos dígitos:
            2.1.) Sea str_base_9 una cadena inicialmente vacía, para ir armando el número dígito a dígito.
            2.2.) Si num_base_10 es negativo:
                2.2.1.) Sea num_base_10 el valor absoluto del mismo num_base_10.
                2.2.2.) Agregar un signo menos delante de la cadena str_base_9.

            2.3.) Sea cociente1 = num_base_10 // 9
            2.4.) Sea digito4 = num_base_10 % 9

            2.5.) Sea cociente2 = cociente1 // 9
            2.6.) Sea digito3 = cociente1 % 9

            2.7.) Sea digito1 = cociente2 // 9
            2.8.) Sea digito2 = cociente2 % 9

            2.9.) Sea str_base_9 la concatenación de su valor anterior, más digito1, digito2, digito3 y digito4.
            2.10.) Sea num_base_9 = conversión a int de la cadena str_base_9.
            2.11.) Mostrar num_base_10
        sino:
            2.12.) Mostrar "Valor no admitido"
Fin
El modelo en pseudocódigo que acabamos de mostrar es solo una sugerencia. Si al estudiante se le ocurre otra manera de hacerlo, o quiere intentar resolver el problema por su cuenta sin mirar el pseudocódigo, es perfectamente válido. Cuando haya obtenido los resultados, ingrese en este mismo desafío, y en cada pregunta o ítem se le pedirá que registre los resultados que haya obtenido para diversos valores de entrada (que serán indicados en esas mismas preguntas).

En algún momento (como ya fue indicado) le será requerido subir el archivo con su código fuente o programa, y responder además algunas preguntas.

Es completamente obvio que cualquier estudiante puede calcular las respuestas pedidas sin hacer un programa Python, usando en cambio una calculadora o haciendo cuentas con papel y lápiz. También es completamente obvio que un estudiante puede simplemente copiarle las respuestas a algún estudiante que tenga una idea equivocada de lo que significa la palabra "compañerismo". O recurrir a cualquier otro truco imaginable No crean que somos tontos (no lo somos...). Los docentes no podemos controlar estrictamente si están haciendo su trabajo en forma honesta o no. Hacer su trabajo con honestidad y dedicación es una cuestión de honor hacia ustedes mismos, y de respeto hacia el profesional que serán dentro de algunos años. Y también es completamente obvio que si nunca hacen un esfuerzo por tratar de hacer cada actividad en forma correcta y completa, luego tendrán serios problemas cuando tengan que hacer los parciales (en los que los docentes sí controlamos cada cosa que hacen...)

Cada alumno tendrá un total de 5(cinco) intentos disponibles hasta subir las respuestas correctas. Cuando haya agotado las cinco posibilidades, o bien si logra registrar las respuestas correctas antes de usar sus cinco intentos, entonces la nota final que le corresponderá por este desafío será la mayor nota que haya obtenido en los intentos que haya usado.

Cuando haya vencido la fecha final para realizar este desafío, será publicada en el aula virtual la solución de programación sugerida por los profesores (es decir, será publicado el programa Python para resolver el problema). Les deseamos el mayor de los éxitos, y sobre todo, esperamos que disfruten la experiencia de plantear el programa.

### 2

Enunciado y Consignas:

En este Desafío 02 se propone el desarrollo y prueba de un programa que implemente el cálculo de los valores de la que se conoce como Operación de Kaprekar (o bien Secuencia de Kaprekar), El matemático indio Dattatreya Ramachandra Kaprekar estudió las propiedades de ciertos números (que a la postre fueron designados como Constantes de Kaprekar), que surgen de la aplicación de un proceso elemental (la Operación de Kaprekar), que es el que se pide implementar aquí.

La idea general de la Operación de Kaprekar es partir de un número entero inicial positivo en base 10, y aplicar sobre él en forma sucesiva los siguientes pasos:

Obtener un número mayor, que resulte de ordenar en forma descendente los dígitos del número inicial.
Obtener un número menor, que resulte de ordenar en forma ascendente los dígitos del número inicial.
Restar mayor - menor.
Repetir la operación sobre el valor obtenido en esa resta.
Detener el proceso cuando se llegue a una Constante de Kaprekar.
Dependiendo de la cantidad de dígitos que tenga el número inicial, se obtendrán distintas Constantes de Kaprekar. Si el número inicial es positivo y  de 4 dígitos, el proceso repetitivo anterior (en general) llevará a la obtención del número 6174. Ejemplo:

inicial = 5423
paso 1: 5432 - 2345 = 3087
paso 2: 8730 - 378 = 8352
paso 3: 8532 - 2358 = 6174
Pero si se aplica otra vez el proceso sobre este último número el resultado será nuevamente 6174 (pues queda 7641 - 1467 = 6174). Los números a los que converge el proceso aplicando una y otra vez la Operación de Kaprekar, son los que se conocen como Constantes de Kaprekar. Para números enteros positivos de cuatro dígitos en base 10, el número 6174 es una Constante de Kaprekar que se obtiene siempre y cuando los dígitos del numero inicial no sean todos iguales y se retengan los ceros en el proceso. Si los dígitos fuesen todos iguales el proceso obviamente converge a 0 (y el 0 entonces es una Constante de Kaprekar trivial).

En cuanto a la retención de los ceros en los cálculos, podemos ver con un ejemplo lo que ocurre. Si el número inicial fuese el 2301, entonces la resta (reteniendo los ceros) sería:

inicial = 2301
3210 - 0123 = 3210 - 123 = 3087 
8730 - 378 = 8352
8532 - 2358 = 6174
y como puede ver, en este caso en tres pasos se llega al 6174. La retención del cero implica que si el número de partida tiene uno o más ceros, esos ceros se retienen en la formación del número mayor (dígitos ordenados de mayor a menor), aunque es irrelevante si se retienen o no en la formación del menor (dígitos ordenados de menor a mayor).

Pero si se opta por NO retener los ceros, entonces deben eliminarse tanto en el mayor como en el menor:

inicial = 2301
321 - 123 = 198
981 - 189 = 792
972 - 279 = 693
963 - 369 = 594
954 - 459 = 495 
954 - 459 = 495
Y como se puede ver, si los números a lo largo del proceso son siempre de tres dígitos, entonces el proceso converge al número 495... que es una Constante de Kaprekar para números de tres dígitos diferentes. Para distintas cantidades de dígitos, el proceso podría converger a 0 o a constantes de Kaprekar diferentes a estas, o bien podría converger a un ciclo de varios números.

Su tarea es desarrollar un programa que permita aplicar la Operación de Kaprekar (reteniendo los ceros) en todos los números positivos de 4 dígitos en base 10 (todos los números en [1000, 9999]) y obtenga los resultados generales que se piden a continuación:

Cantidad de veces que el proceso se detuvo en 6174.
Cantidad de veces que el proceso se detuvo en 0 (lea la observación que figura en el resultado 3 más abajo... vale acá también...)
Longitud del ciclo más largo (en cantidad de vueltas o iteraciones) entre todos los números (puede saber de antemano cuánto dará este resultado simplemente explorando un poco la WEB o preguntándole a una IA... pero haga el programa de todos modos... no afloje...)
Promedio entero de iteraciones empleadas para procesar todos los números (total de iteraciones // cantidad de números).
Como verá, no le hemos pedido que elimine los ceros (ni debe hacerlo) al aplicar la Operación de Kaprekar, pues eso habría cambiado los resultados abriendo el juego a la aparición de otras constantes o de ciclos que harían más complejo el proceso. Pero cada estudiante puede (obviamente) desafiarse a sí mismo e intentar expandir el programa que aquí se pide, para eliminar los ceros y ver qué pasa. 

Cada alumno tendrá 5 intentos disponibles para cargar sus respuestas correctas, y como siempre, quedará como nota final la mayor que haya obtenido.

A continuación, le dejamos un breve y muy general esquema de pseudocódigo para el planteo de una función que aplica la Operación de Kaprekar sobre un número inicial tomado como parámetro, y retorna (para ese único número) la cantidad de pasos que empleó hasta converger, y la constante en la cuál convergió. Puede mirar este pseudocódigo si lo desea o le hace falta, o puede no mirarlo e intentar resolver el problema con sus propias ideas. Y por supuesto, este pseudocódigo no muestra el proceso para el Desafío 02 completo, sino solo para la función que aplica la operación a UN número. El estudiante deberá programar el resto y aplicar esta función (si decide usarla) en la forma en que crea conveniente:

def kaprekar(inicial):
    Sea la tupla constantes_krapekar = (0, 6174)
    Sea actual = inicial
    Sea pasos = 0
    Mientras actual no pertenezca a la tupla constantes_krapekar:
        Sea la lista digitos: agregar en digitos uno por uno los dígitos de num.
        ordenar en forma descendente la lista digitos.
        Sea mayor = el número completo representado por la lista digitos ordenada en forma descendente.

        ordenar en forma ascendente la lista digitos.
        Sea menor = el número completo representado por la lista digitos ordenada en forma ascendente.

        Sea actual = mayor - menor
        pasos += 1

    Retornar pasos, actual
Que lo disfruten. 