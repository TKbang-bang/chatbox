import bcrypt from "bcrypt";

const users = [
  {
    firstname: "Eric",
    lastname: "John",
    username: "iameric",
    email: "ericjohn@gmail.com",
  },
  {
    firstname: "Michael",
    lastname: "Smith",
    username: "mikesmith",
    email: "michael.smith@gmail.com",
  },
  {
    firstname: "James",
    lastname: "Wilson",
    username: "jameswilson",
    email: "james.wilson@gmail.com",
  },
  {
    firstname: "Daniel",
    lastname: "Brown",
    username: "danielbrown",
    email: "daniel.brown@gmail.com",
  },
  {
    firstname: "David",
    lastname: "Miller",
    username: "davidmiller",
    email: "david.miller@gmail.com",
  },
  {
    firstname: "Robert",
    lastname: "Taylor",
    username: "roberttaylor",
    email: "robert.taylor@gmail.com",
  },
  {
    firstname: "William",
    lastname: "Anderson",
    username: "williamanderson",
    email: "william.anderson@gmail.com",
  },
  {
    firstname: "Thomas",
    lastname: "Martin",
    username: "thomasmartin",
    email: "thomas.martin@gmail.com",
  },
  {
    firstname: "Joseph",
    lastname: "Jackson",
    username: "josephjackson",
    email: "joseph.jackson@gmail.com",
  },
  {
    firstname: "Charles",
    lastname: "White",
    username: "charleswhite",
    email: "charles.white@gmail.com",
  },
  {
    firstname: "Oliver",
    lastname: "Harris",
    username: "oliverharris",
    email: "oliver.harris@gmail.com",
  },
  {
    firstname: "Benjamin",
    lastname: "Clark",
    username: "benjaminclark",
    email: "benjamin.clark@gmail.com",
  },
  {
    firstname: "Henry",
    lastname: "Lewis",
    username: "henrylewis",
    email: "henry.lewis@gmail.com",
  },
  {
    firstname: "Alexander",
    lastname: "Walker",
    username: "alexwalker",
    email: "alexander.walker@gmail.com",
  },
  {
    firstname: "Matthew",
    lastname: "Hall",
    username: "matthewhall",
    email: "matthew.hall@gmail.com",
  },
  {
    firstname: "Lucas",
    lastname: "Allen",
    username: "lucasallen",
    email: "lucas.allen@gmail.com",
  },
  {
    firstname: "Ethan",
    lastname: "Young",
    username: "ethanyoung",
    email: "ethan.young@gmail.com",
  },
  {
    firstname: "Mason",
    lastname: "King",
    username: "masonking",
    email: "mason.king@gmail.com",
  },
  {
    firstname: "Logan",
    lastname: "Wright",
    username: "loganwright",
    email: "logan.wright@gmail.com",
  },
  {
    firstname: "Jacob",
    lastname: "Scott",
    username: "jacobscott",
    email: "jacob.scott@gmail.com",
  },
  {
    firstname: "Noah",
    lastname: "Green",
    username: "noahgreen",
    email: "noah.green@gmail.com",
  },
  {
    firstname: "Liam",
    lastname: "Adams",
    username: "liamadams",
    email: "liam.adams@gmail.com",
  },
  {
    firstname: "Aiden",
    lastname: "Baker",
    username: "aidenbaker",
    email: "aiden.baker@gmail.com",
  },
  {
    firstname: "Ryan",
    lastname: "Nelson",
    username: "ryannelson",
    email: "ryan.nelson@gmail.com",
  },
  {
    firstname: "Nathan",
    lastname: "Carter",
    username: "nathancarter",
    email: "nathan.carter@gmail.com",
  },
  {
    firstname: "Emma",
    lastname: "Johnson",
    username: "emmajohnson",
    email: "emma.johnson@gmail.com",
  },
  {
    firstname: "Olivia",
    lastname: "Williams",
    username: "oliviawilliams",
    email: "olivia.williams@gmail.com",
  },
  {
    firstname: "Sophia",
    lastname: "Jones",
    username: "sophiajones",
    email: "sophia.jones@gmail.com",
  },
  {
    firstname: "Isabella",
    lastname: "Garcia",
    username: "isabellagarcia",
    email: "isabella.garcia@gmail.com",
  },
  {
    firstname: "Ava",
    lastname: "Rodriguez",
    username: "avarodriguez",
    email: "ava.rodriguez@gmail.com",
  },
  {
    firstname: "Mia",
    lastname: "Martinez",
    username: "miamartinez",
    email: "mia.martinez@gmail.com",
  },
  {
    firstname: "Charlotte",
    lastname: "Hernandez",
    username: "charlottehernandez",
    email: "charlotte.hernandez@gmail.com",
  },
  {
    firstname: "Amelia",
    lastname: "Lopez",
    username: "amelialopez",
    email: "amelia.lopez@gmail.com",
  },
  {
    firstname: "Harper",
    lastname: "Gonzalez",
    username: "harpergonzalez",
    email: "harper.gonzalez@gmail.com",
  },
  {
    firstname: "Evelyn",
    lastname: "Wilson",
    username: "evelynwilson",
    email: "evelyn.wilson@gmail.com",
  },
  {
    firstname: "Abigail",
    lastname: "Moore",
    username: "abigailmoore",
    email: "abigail.moore@gmail.com",
  },
  {
    firstname: "Emily",
    lastname: "Thomas",
    username: "emilythomas",
    email: "emily.thomas@gmail.com",
  },
  {
    firstname: "Ella",
    lastname: "Jackson",
    username: "ellajackson",
    email: "ella.jackson@gmail.com",
  },
  {
    firstname: "Elizabeth",
    lastname: "Thompson",
    username: "elizabeththompson",
    email: "elizabeth.thompson@gmail.com",
  },
  {
    firstname: "Sofia",
    lastname: "Robinson",
    username: "sofiarobinson",
    email: "sofia.robinson@gmail.com",
  },
  {
    firstname: "Grace",
    lastname: "Walker",
    username: "gracewalker",
    email: "grace.walker@gmail.com",
  },
  {
    firstname: "Chloe",
    lastname: "Perez",
    username: "chloeperez",
    email: "chloe.perez@gmail.com",
  },
  {
    firstname: "Victoria",
    lastname: "Hall",
    username: "victoriahall",
    email: "victoria.hall@gmail.com",
  },
  {
    firstname: "Lily",
    lastname: "Young",
    username: "lilyyoung",
    email: "lily.young@gmail.com",
  },
  {
    firstname: "Hannah",
    lastname: "Allen",
    username: "hannahallen",
    email: "hannah.allen@gmail.com",
  },
  {
    firstname: "Zoe",
    lastname: "King",
    username: "zoeking",
    email: "zoe.king@gmail.com",
  },
  {
    firstname: "Natalie",
    lastname: "Wright",
    username: "nataliewright",
    email: "natalie.wright@gmail.com",
  },
  {
    firstname: "Layla",
    lastname: "Scott",
    username: "laylascott",
    email: "layla.scott@gmail.com",
  },
  {
    firstname: "Addison",
    lastname: "Green",
    username: "addisongreen",
    email: "addison.green@gmail.com",
  },
  {
    firstname: "Audrey",
    lastname: "Baker",
    username: "audreybaker",
    email: "audrey.baker@gmail.com",
  },
  {
    firstname: "Claire",
    lastname: "Nelson",
    username: "clairenelson",
    email: "claire.nelson@gmail.com",
  },
  {
    firstname: "Leo",
    lastname: "Cruz",
    username: "leocruz",
    email: "leo.cruz@gmail.com",
  },
  {
    firstname: "Gabriel",
    lastname: "Rivera",
    username: "gabrielrivera",
    email: "gabriel.rivera@gmail.com",
  },
  {
    firstname: "Adrian",
    lastname: "Torres",
    username: "adriantorres",
    email: "adrian.torres@gmail.com",
  },
  {
    firstname: "Julian",
    lastname: "Flores",
    username: "julianflores",
    email: "julian.flores@gmail.com",
  },
  {
    firstname: "Isaac",
    lastname: "Gomez",
    username: "isaacgomez",
    email: "isaac.gomez@gmail.com",
  },
  {
    firstname: "Dylan",
    lastname: "Diaz",
    username: "dylandiaz",
    email: "dylan.diaz@gmail.com",
  },
  {
    firstname: "Aaron",
    lastname: "Reyes",
    username: "aaronreyes",
    email: "aaron.reyes@gmail.com",
  },
  {
    firstname: "Christopher",
    lastname: "Morales",
    username: "chrismorales",
    email: "christopher.morales@gmail.com",
  },
  {
    firstname: "Samuel",
    lastname: "Ortiz",
    username: "samuelortiz",
    email: "samuel.ortiz@gmail.com",
  },
];

export const seed = async (client) => {
  const hashedPassword = await bcrypt.hash("123456ab", 10);

  for (const user of users) {
    await client.query(
      `INSERT INTO users (
        firstname,
        lastname,
        username,
        email,
        password
      )
      VALUES ($1, $2, $3, $4, $5)
      ON CONFLICT DO NOTHING`,
      [
        user.firstname,
        user.lastname,
        user.username,
        user.email,
        hashedPassword,
      ],
    );
  }
};
