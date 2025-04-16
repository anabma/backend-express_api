// run command: npx prisma db seed
// to seed the data to the database

import { PrismaClient, Prisma, Course, GameFormat } from "@prisma/client";
import fs from "fs";
import path from "path";

const prisma = new PrismaClient();

/*
ADJUSTABLE PARAMETERS
*/
// Adjust this to desired amount of organizations to generate
const ORGS_AMOUNT = 10;
// Change this to the [min, max] amount of users that should be generated per organization
const USER_AMOUNT_RANGE = [5, 15];
// Available subscription models
const SEAT_LIMIT_OPTIONS = [10, 25, 50, 70, 100];

// Data to pull from to generate random values
const genData = {
  organizations: loadFromTxt("organizations.txt"),
  firstNames: loadFromTxt("firstNames.txt"),
  lastNames: loadFromTxt("lastNames.txt"),
  passwords: loadFromTxt("passwords.txt"),
  colors: loadFromTxt("colors.txt")
}

  // Load courses from JSON
  type CourseCreate = Prisma.CourseCreateInput;
  const courses = loadFromJson<CourseCreate[]>("courses.json");

  // Load game formats from JSON
  type GameFormatCreate = Prisma.GameFormatCreateInput;
  const gameFormats = loadFromJson<GameFormatCreate[]>("gameFormats.json");

/**
 * Loads data from a text file with entries separated by new lines.
 * Filters out empty lines and lines starting with "//".
 * 
 * @param {string} filename - The name of the file in the seed_data folder (without path)
 * @returns {string[]} An array of strings, each representing one line from the file
 * @example
 * const firstNames = loadFromTxt("firstNames.txt");
 */
function loadFromTxt(filename: string): string[] {
  const filePath = path.join(__dirname, "seed_data", filename);
  
  try {
    // Read the file content and split by new lines
    const fileContent = fs.readFileSync(filePath, "utf-8");
    
    // Split by new line and filter out any empty lines
    return fileContent
      .split('\n')
      .map(line => line.trim())
      .filter(line => line && !line.startsWith("//"));
  } catch (error) {
    console.error(`Error reading file ${filename}:`, error);
    return [];
  }
}

/**
 * Loads and parses data from a JSON file.
 * 
 * @template T - The type of data expected from the JSON file
 * @param {string} filename - The name of the file in the seed_data folder (without path)
 * @returns {T} The parsed JSON data
 * @throws {Error} If the file cannot be read or parsed
 * @example
 * type CourseCreate = Prisma.CourseCreateInput;
 * const courses = loadFromJson<CourseCreate[]>("courses.json");
 */
function loadFromJson<T>(filename: string): T {
  const filePath = path.join(__dirname, "seed_data", filename);
  
  try {
    const fileContent = fs.readFileSync(filePath, "utf-8");
    return JSON.parse(fileContent) as T;
  } catch (error) {
    console.error(`Error reading JSON file ${filename}:`, error);
    throw error;
  }
}

/**
 * Returns random item(s) from the provided array.
 * 
 * @param {string[]} array - The array to pick random items from
 * @param {number} [amount=1] - Number of random items to return
 * @returns {string|string[]} A single string if amount is 0, otherwise an array of strings
 * @remarks
 * - If amount is 0, it defaults to 1
 * - When amount is 0, returns a single string instead of an array
 * @example
 * // Get a single random first name
 * const firstName = getRandom(firstNames, 0) as string;
 * 
 * // Get 3 random last names
 * const lastNames = getRandom(lastNames, 3) as string[];
 */
function getRandom(array: string[], amount: number = 1): string | string[] {
  if (amount === 0) amount = 1;
  let returnData: string[] = [];

  for (let i = 0; i < amount; i++) {
    const randomArrayItem = array[Math.floor(Math.random() * array.length)];
    returnData.push(randomArrayItem);
  }

  return amount === 1 ? returnData[0] : returnData;
}

/**
 * Main function for database seeding.
 * Creates courses, organizations, and users with random data.
 * 
 * @returns {Promise<void>}
 */
async function main(): Promise<void> {
  // Get ORGS_AMOUNT random organization names from list
  const organizations = getRandom(genData.organizations, ORGS_AMOUNT);

  // Create game formats
  for (const format of gameFormats) {
    const existingFormat = await prisma.gameFormat.findFirst({
      where: { name: format.name }
    });

    if (!existingFormat) {
      const newFormat = await prisma.gameFormat.create({
        data: {
          name: format.name,
          ages: format.ages
        }
      });
    }
  }

  // Create courses
  // Save them in an array to create orgCourses later
  let savedCourses: Course[] = [];

  for (const course of courses) {
    const existingCourse = await prisma.course.findFirst({
      where: { name: course.name }
    });

    if (!existingCourse) {
      const formatName = (() => {
        if (!course.format) return "";
        if (typeof course.format === "string") return course.format;
        // Handle case where format might be from JSON with different structure
        return (course.format as any).name || "";
      })();
      
      const existingFormat = await prisma.gameFormat.findFirst({
        where: { name: formatName }
      });

      const newCourse = await prisma.course.create({
        data: {
          name: course.name,
          description: course.description,
          learnifierId: course.learnifierId || "default-id",
          // Instead of directly using "format", use proper connection syntax
          ...(existingFormat 
            ? { gameFormatId: existingFormat.id } 
            : {})
        }
      });

      savedCourses.push(newCourse);
    }
  }

  // Loop through the list of organizations to create
  for (const org of organizations) {
    // Generate a random int amount of users based on values in USER_AMOUNT_RANGE
    const randomUserAmount = Math.floor(Math.random() * (USER_AMOUNT_RANGE[1] - USER_AMOUNT_RANGE[0] + 1) +  USER_AMOUNT_RANGE[0]);

    // Check if organization exists first
    const existingOrganization = await prisma.organization.findUnique({
      where: { name: org },
      include: {
        profile: true,
        subscription: true
      }
    });
    
    // If the organization doesn't exist, create a new one:
    if (!existingOrganization) {
      // Pick a random subscription model
      const seatLimit = SEAT_LIMIT_OPTIONS[Math.floor(Math.random() * SEAT_LIMIT_OPTIONS.length)];
      // Pick random values to assign to the admin user's attributes
      const randomFirstName = getRandom(genData.firstNames, 0) as string;
      const randomLastName = getRandom(genData.lastNames, 0) as string;
      const randomPassword = getRandom(genData.passwords, 0) as string;

      // Create an admin for the organization
      const adminUser = await prisma.user.upsert({
        where: { 
          email: `${randomFirstName}.${randomLastName}@email.com`.toLowerCase()
        },
        update: {},
        create: {
          email: `${randomFirstName}.${randomLastName}@email.com`.toLowerCase(),
          firstName: randomFirstName,
          lastName: randomLastName,
          password: randomPassword,
          role: "ADMIN"
        }
      });

      // Create the organization
      const organization = await prisma.organization.create({
        data: {
          name: org,
          ownerId: adminUser.id,
          profile: {
            create: {
              logo: "logo.png",
              colors: JSON.stringify(getRandom(genData.colors, 2)),
              introText: "Välkommen till vår förening!"
            }
          },
          subscription: {
            create: {
              seatLimit,
              paymentInfo: "stripe_info"
            }
          }
        }
      });
    
      // Assign organization to admin user
      await prisma.user.update({
        where: { id: adminUser.id },
        data: { organizationId: organization.id }
      });
      
      let occupiedSeats = 0; // Keep track of how many seats are occupied
      
      // Create orgCourses from all available courses
      for (const course of savedCourses) {
        const orgCourse = await prisma.orgCourse.create({
          data: {
            courseId: course.id,
            organizationId: organization.id,
            introText: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum."
          }
        });
      }

      // Generate random amount (within provided range) of users that belong to the organization
      for (let i = 0; i < randomUserAmount; i++) {
        const randomFirstName = getRandom(genData.firstNames, 0) as string;
        const randomLastName = getRandom(genData.lastNames, 0) as string;
        const randomPassword = getRandom(genData.passwords, 0) as string;

        const regularUser = await prisma.user.upsert({
          where: { 
            email: `${randomFirstName}.${randomLastName}@email.com`.toLowerCase()
          },
          update: {},
          create: {
            email: `${randomFirstName}.${randomLastName}@email.com`.toLowerCase(),
            firstName: randomFirstName,
            lastName: randomLastName,
            password: randomPassword,
            role: "USER",
            organizationId: organization.id
          }
        });

        // Assign user to a seat if there are seats available
        if (occupiedSeats < seatLimit) {
          const seat = await prisma.seat.create({
            data: {
              organizationId: organization.id,
              userId: regularUser.id
            }
          });

          occupiedSeats++;
        }
      }
    }
  }

  console.log("Database has been seeded.");
}

/**
 * Entry point for the seed script.
 * Executes the main function and handles any errors.
 */
main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });