import "dotenv/config";
import bcrypt from "bcrypt";
import { PrismaClient } from "../generated/prisma/client.ts";
import { PrismaPg } from "@prisma/adapter-pg";

const adapter = new PrismaPg({
  connectionString: process.env.DATABASE_URL,
});

const prisma = new PrismaClient({ adapter });

async function main() {
  // ==========================================
  // 1. CREATE PERMISSIONS
  // ==========================================

  const permissionNames = [
    "view_dashboard",
    "manage_users",
    "manage_properties",
    "manage_roles",
    "manage_permissions",
  ];

  const permissions = {};

  for (const name of permissionNames) {
    permissions[name] = await prisma.permission.upsert({
      where: { name },
      update: {},
      create: {
        name,
      },
    });
  }

  // ==========================================
  // 2. CREATE ROLES
  // ==========================================

  const memberRole = await prisma.role.upsert({
    where: { name: "member" },
    update: {},
    create: {
      name: "member",
      description: "Default role for self-registered users",
    },
  });

  const adminRole = await prisma.role.upsert({
    where: { name: "admin" },
    update: {},
    create: {
      name: "admin",
      description: "Manages users, properties and listings",
    },
  });

  // ==========================================
  // 3. MEMBER ROLE PERMISSION
  // ==========================================

  await prisma.rolePermission.upsert({
    where: {
      roleId_permissionId: {
        roleId: memberRole.id,
        permissionId: permissions.view_dashboard.id,
      },
    },
    update: {},
    create: {
      roleId: memberRole.id,
      permissionId: permissions.view_dashboard.id,
    },
  });

  // ==========================================
  // 4. ADMIN ROLE PERMISSIONS
  // ==========================================

  for (const name of permissionNames) {
    await prisma.rolePermission.upsert({
      where: {
        roleId_permissionId: {
          roleId: adminRole.id,
          permissionId: permissions[name].id,
        },
      },
      update: {},
      create: {
        roleId: adminRole.id,
        permissionId: permissions[name].id,
      },
    });
  }

  // ==========================================
  // 5. CREATE ADMIN USER
  // ==========================================

  const adminPassword = process.env.ADMIN_PASSWORD;

  if (!adminPassword) {
    throw new Error("ADMIN_PASSWORD is not defined in your .env file.");
  }

  const hashedPassword = await bcrypt.hash(adminPassword, 12);

  const adminUser = await prisma.user.upsert({
    where: {
      email: "admin@espi.com.ph",
    },
    update: {
      firstName: "ESPI",
      lastName: "Administrator",
      password: hashedPassword,
      isActive: true,
      emailVerified: true,
      membershipStatus: "PLATINUM",
    },
    create: {
      firstName: "ESPI",
      lastName: "Administrator",
      email: "admin@espi.com.ph",
      password: hashedPassword,
      referralCode: "ESPIADMIN",
      membershipStatus: "PLATINUM",
      privacyConsent: true,
      consentDate: new Date(),
      privacyNoticeVersion: "v1.0-2026",
      isActive: true,
      emailVerified: true,
      roles: {
        create: {
          roleId: adminRole.id,
        },
      },
    },
  });

  // ==========================================
  // 6. ENSURE ADMIN ROLE IS ATTACHED
  // ==========================================

  await prisma.userRole.upsert({
    where: {
      userId_roleId: {
        userId: adminUser.id,
        roleId: adminRole.id,
      },
    },
    update: {},
    create: {
      userId: adminUser.id,
      roleId: adminRole.id,
    },
  });

  // Dummy users for Users Pyramid testing
  const dummyUsers = [
    {
      firstName: "Juan",
      middleName: "Santos",
      lastName: "Dela Cruz",
      email: "juan.dummy@example.com",
      referralCode: "DUMMY001",
      membershipStatus: "BRONZE",
    },
    {
      firstName: "Maria",
      middleName: "Reyes",
      lastName: "Santos",
      email: "maria.dummy@example.com",
      referralCode: "DUMMY002",
      membershipStatus: "SILVER",
    },
    {
      firstName: "Pedro",
      middleName: "Garcia",
      lastName: "Ramos",
      email: "pedro.dummy@example.com",
      referralCode: "DUMMY003",
      membershipStatus: "GOLD",
    },
    {
      firstName: "Angela",
      middleName: "Cruz",
      lastName: "Mendoza",
      email: "angela.dummy@example.com",
      referralCode: "DUMMY004",
      membershipStatus: "PLATINUM",
    },
    {
      firstName: "Mark",
      middleName: "Villanueva",
      lastName: "Aquino",
      email: "mark.dummy@example.com",
      referralCode: "DUMMY005",
      membershipStatus: "BRONZE",
    },
    {
      firstName: "Carlo",
      middleName: "Reyes",
      lastName: "Garcia",
      email: "carlo.dummy@example.com",
      referralCode: "DUMMY006",
      membershipStatus: "SILVER",
    },
    {
      firstName: "Sofia",
      middleName: "Cruz",
      lastName: "Bautista",
      email: "sofia.dummy@example.com",
      referralCode: "DUMMY007",
      membershipStatus: "GOLD",
    },
    {
      firstName: "Daniel",
      middleName: "Lopez",
      lastName: "Fernandez",
      email: "daniel.dummy@example.com",
      referralCode: "DUMMY008",
      membershipStatus: "BRONZE",
    },
    {
      firstName: "Isabella",
      middleName: "Santos",
      lastName: "Reyes",
      email: "isabella.dummy@example.com",
      referralCode: "DUMMY009",
      membershipStatus: "PLATINUM",
    },
    {
      firstName: "Gabriel",
      middleName: "Mendoza",
      lastName: "Torres",
      email: "gabriel.dummy@example.com",
      referralCode: "DUMMY010",
      membershipStatus: "GOLD",
    },
    {
      firstName: "Andrea",
      middleName: "Garcia",
      lastName: "Flores",
      email: "andrea.dummy@example.com",
      referralCode: "DUMMY011",
      membershipStatus: "SILVER",
    },
    {
      firstName: "Miguel",
      middleName: "Aquino",
      lastName: "Castro",
      email: "miguel.dummy@example.com",
      referralCode: "DUMMY012",
      membershipStatus: "BRONZE",
    },
    {
      firstName: "Patricia",
      middleName: "Ramos",
      lastName: "Villanueva",
      email: "patricia.dummy@example.com",
      referralCode: "DUMMY013",
      membershipStatus: "PLATINUM",
    },
    {
      firstName: "Joshua",
      middleName: "Lim",
      lastName: "Navarro",
      email: "joshua.dummy@example.com",
      referralCode: "DUMMY014",
      membershipStatus: "GOLD",
    },
    {
      firstName: "Camille",
      middleName: "Dizon",
      lastName: "Rivera",
      email: "camille.dummy@example.com",
      referralCode: "DUMMY015",
      membershipStatus: "SILVER",
    },
    {
      firstName: "Nathan",
      middleName: "Garcia",
      lastName: "Morales",
      email: "nathan.dummy@example.com",
      referralCode: "DUMMY016",
      membershipStatus: "BRONZE",
    },
    {
      firstName: "Nicole",
      middleName: "Reyes",
      lastName: "Aquino",
      email: "nicole.dummy@example.com",
      referralCode: "DUMMY017",
      membershipStatus: "GOLD",
    },
    {
      firstName: "Adrian",
      middleName: "Santos",
      lastName: "Castillo",
      email: "adrian.dummy@example.com",
      referralCode: "DUMMY018",
      membershipStatus: "PLATINUM",
    },
    {
      firstName: "Bianca",
      middleName: "Cruz",
      lastName: "Domingo",
      email: "bianca.dummy@example.com",
      referralCode: "DUMMY019",
      membershipStatus: "SILVER",
    },
    {
      firstName: "Christian",
      middleName: "Flores",
      lastName: "Martinez",
      email: "christian.dummy@example.com",
      referralCode: "DUMMY020",
      membershipStatus: "BRONZE",
    },
    {
      firstName: " Samantha",
      middleName: "Lopez",
      lastName: "Perez",
      email: "samantha.dummy@example.com",
      referralCode: "DUMMY021",
      membershipStatus: "GOLD",
    },
    {
      firstName: "Vincent",
      middleName: "Ramos",
      lastName: "Gonzales",
      email: "vincent.dummy@example.com",
      referralCode: "DUMMY022",
      membershipStatus: "PLATINUM",
    },
    {
      firstName: "Denise",
      middleName: "Mendoza",
      lastName: "Santiago",
      email: "denise.dummy@example.com",
      referralCode: "DUMMY023",
      membershipStatus: "SILVER",
    },
    {
      firstName: "Patrick",
      middleName: "Villanueva",
      lastName: "Bautista",
      email: "patrick.dummy@example.com",
      referralCode: "DUMMY024",
      membershipStatus: "BRONZE",
    },
    {
      firstName: "Katherine",
      middleName: "Aquino",
      lastName: "Del Rosario",
      email: "katherine.dummy@example.com",
      referralCode: "DUMMY025",
      membershipStatus: "GOLD",
    },
  ];

  // Create dummy users and assign Member role
  for (const user of dummyUsers) {
    await prisma.user.upsert({
      where: {
        email: user.email,
      },
      update: {},
      create: {
        ...user,
        isActive: true,
        emailVerified: true,
        roles: {
          create: {
            role: {
              connect: {
                name: "member",
              },
            },
          },
        },
      },
    });
  }

  console.log("5 dummy users seeded successfully!");

  console.log(
    'Seed complete: "member" and "admin" roles + permissions are ready.',
  );

  console.log(`Admin user created/updated: ${adminUser.email}`);
}

main()
  .catch((error) => {
    console.error(error);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
