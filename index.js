const { PrismaClient } = require('@prisma/client');

const prisma = new PrismaClient();

async function main() {
  // Insertar un equipo
  const equipo = await prisma.equipo.create({
    data: {
      nombre: 'Equipo A',
      ciudad: 'Ciudad A',
    },
  });
  console.log('Equipo creado:', equipo);

  // Insertar un jugador
  const jugador = await prisma.jugador.create({
    data: {
      nombre: 'Juan Pérez',
      edad: 25,
      equipo_id: equipo.id,
    },
  });
  console.log('Jugador creado:', jugador);

  // Insertar un campeonato
  const campeonato = await prisma.campeonato.create({
    data: {
      nombre: 'Campeonato 2025',
      fecha_inicio: new Date('2025-09-01'),
      fecha_fin: new Date('2025-09-15'),
    },
  });
  console.log('Campeonato creado:', campeonato);

  // Insertar un partido
  const partido = await prisma.partido.create({
    data: {
      campeonatoId: campeonato.id,
      equipoLocalId: equipo.id,
      equipoVisitanteId: equipo.id, // Mismo equipo para ejemplo, ajusta si hay más
      fecha: new Date('2025-09-10'),
      resultado: '2-1',
    },
  });
  console.log('Partido creado:', partido);
}

main()
  .catch((e) => {
    console.error('Error al agregar datos:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });