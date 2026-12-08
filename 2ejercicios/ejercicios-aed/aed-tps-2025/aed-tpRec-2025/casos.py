class Caso:

    def __init__(self, id, titulo, investigador, motivo, complejidad, uso_ia):
        self.id_caso = id
        self.titulo = titulo
        self.docente_investigador = investigador
        self.motivo = motivo
        self.complejidad_deteccion = complejidad
        self.uso_ia = uso_ia

    def __str__(self):
        uso = "No"
        if self.uso_ia:
            uso = "Sí"

        return (
            f"Id: {self.id_caso} |"
            f" Título: {self.titulo} |"
            f" Doc. Investigador: {self.docente_investigador} |"
            f" Motivo: {convertir_motivo_a_descripcion(self.motivo)} |"
            f" Complejidad: {convertir_complejidad_a_descripcion(self.complejidad_deteccion)} |"
            f" Uso IA: {uso}"
        )


MOTIVOS = (
    "Uso de diccionarios",
    "Cambio del tipo de una variable",
    "Uso de contadores en lugar de vectores de conteo",
    "Utilización incorrecta de estructuras condicionales",
    "Uso de while True",
    "Falta de aplicación de PEP-8",
    "Otros"
)


def convertir_motivo_a_descripcion(motivo):
    desc = None
    if 1 <= motivo <= len(MOTIVOS):
        desc = MOTIVOS[motivo - 1]

    return desc


COMPLEJIDADES = ('Muy fácil', 'Fácil', 'Intermedia', 'Difícil', 'Muy difícil')


def convertir_complejidad_a_descripcion(comp):
    desc = None
    if 1 <= comp <= len(COMPLEJIDADES):
        desc = COMPLEJIDADES[comp - 1]

    return desc


def convertir_linea_a_caso(linea):
    campos = linea.strip().split(';')
    return Caso(
        campos[0], campos[1], campos[2],
        int(campos[3]), int(campos[4]),
        bool(int(campos[5]))
    )
