const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

async function main() {
  // Clear existing data
  await prisma.aspirasi.deleteMany({});
  await prisma.inputAspirasi.deleteMany({});
  await prisma.siswa.deleteMany({});
  await prisma.kategori.deleteMany({});
  await prisma.admin.deleteMany({});

  // Seed Admin
  await prisma.admin.create({
    data: {
      username: 'admin',
      password: 'password123',
    },
  });

  // Seed Kategori
  await prisma.kategori.createMany({
    data: [
      { ket_kategori: 'Kebersihan' },
      { ket_kategori: 'Fasilitas Kelas' },
      { ket_kategori: 'Fasilitas Umum (Toilet, dll)' },
      { ket_kategori: 'Laboratorium/Perpustakaan' },
      { ket_kategori: 'Lainnya' },
    ],
  });

  // Seed Siswa
  await prisma.siswa.createMany({
    data: [
      { nis: 1001, kelas: 'XII RPL 1' },
      { nis: 1002, kelas: 'XII RPL 1' },
      { nis: 1003, kelas: 'XII TKJ 1' },
      { nis: 1004, kelas: 'XII TKJ 2' },
      { nis: 1005, kelas: 'XII TKR 1' },
    ],
  });

  console.log('Database seeded successfully!');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
