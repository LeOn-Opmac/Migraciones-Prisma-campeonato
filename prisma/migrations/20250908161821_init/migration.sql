-- DropForeignKey
ALTER TABLE `jugador` DROP FOREIGN KEY `jugador_equipo_id_fkey`;

-- DropForeignKey
ALTER TABLE `partido` DROP FOREIGN KEY `partido_campeonatoId_fkey`;

-- DropForeignKey
ALTER TABLE `partido` DROP FOREIGN KEY `partido_equipoLocalId_fkey`;

-- DropForeignKey
ALTER TABLE `partido` DROP FOREIGN KEY `partido_equipoVisitanteId_fkey`;

-- DropIndex
DROP INDEX `jugador_equipo_id_fkey` ON `jugador`;

-- DropIndex
DROP INDEX `partido_campeonatoId_fkey` ON `partido`;

-- DropIndex
DROP INDEX `partido_equipoLocalId_fkey` ON `partido`;

-- DropIndex
DROP INDEX `partido_equipoVisitanteId_fkey` ON `partido`;
