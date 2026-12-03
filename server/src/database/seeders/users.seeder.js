import bcrypt from "bcrypt";

const users = [
  {
    firstname: "Alex",
    lastname: "Morgan",
    username: "alex_morgan",
    email: "alex.morgan@example.com",
  },
  {
    firstname: "Daniel",
    lastname: "Anderson",
    username: "daniel_anderson",
    email: "daniel.anderson@example.com",
  },
  {
    firstname: "Michael",
    lastname: "Wilson",
    username: "michael_wilson",
    email: "michael.wilson@example.com",
  },
  {
    firstname: "Sophia",
    lastname: "Taylor",
    username: "sophia_taylor",
    email: "sophia.taylor@example.com",
  },
  {
    firstname: "Emma",
    lastname: "Brown",
    username: "emma_brown",
    email: "emma.brown@example.com",
  },
  {
    firstname: "Oliver",
    lastname: "Davis",
    username: "oliver_davis",
    email: "oliver.davis@example.com",
  },
  {
    firstname: "Lucas",
    lastname: "Miller",
    username: "lucas_miller",
    email: "lucas.miller@example.com",
  },
  {
    firstname: "Isabella",
    lastname: "Garcia",
    username: "isabella_garcia",
    email: "isabella.garcia@example.com",
  },
  {
    firstname: "James",
    lastname: "Martinez",
    username: "james_martinez",
    email: "james.martinez@example.com",
  },
  {
    firstname: "Charlotte",
    lastname: "Robinson",
    username: "charlotte_robinson",
    email: "charlotte.robinson@example.com",
  },
  {
    firstname: "Ethan",
    lastname: "Clark",
    username: "ethan_clark",
    email: "ethan.clark@example.com",
  },
  {
    firstname: "Amelia",
    lastname: "Rodriguez",
    username: "amelia_rodriguez",
    email: "amelia.rodriguez@example.com",
  },
  {
    firstname: "Noah",
    lastname: "Lewis",
    username: "noah_lewis",
    email: "noah.lewis@example.com",
  },
  {
    firstname: "Mia",
    lastname: "Lee",
    username: "mia_lee",
    email: "mia.lee@example.com",
  },
  {
    firstname: "William",
    lastname: "Walker",
    username: "william_walker",
    email: "william.walker@example.com",
  },
  {
    firstname: "Ava",
    lastname: "Hall",
    username: "ava_hall",
    email: "ava.hall@example.com",
  },
  {
    firstname: "Benjamin",
    lastname: "Allen",
    username: "benjamin_allen",
    email: "benjamin.allen@example.com",
  },
  {
    firstname: "Luna",
    lastname: "Young",
    username: "luna_young",
    email: "luna.young@example.com",
  },
  {
    firstname: "Henry",
    lastname: "King",
    username: "henry_king",
    email: "henry.king@example.com",
  },
  {
    firstname: "Ella",
    lastname: "Wright",
    username: "ella_wright",
    email: "ella.wright@example.com",
  },
  {
    firstname: "Alexander",
    lastname: "Scott",
    username: "alexander_scott",
    email: "alexander.scott@example.com",
  },
  {
    firstname: "Grace",
    lastname: "Green",
    username: "grace_green",
    email: "grace.green@example.com",
  },
  {
    firstname: "Sebastian",
    lastname: "Baker",
    username: "sebastian_baker",
    email: "sebastian.baker@example.com",
  },
  {
    firstname: "Chloe",
    lastname: "Adams",
    username: "chloe_adams",
    email: "chloe.adams@example.com",
  },
  {
    firstname: "Jack",
    lastname: "Nelson",
    username: "jack_nelson",
    email: "jack.nelson@example.com",
  },
  {
    firstname: "Lily",
    lastname: "Carter",
    username: "lily_carter",
    email: "lily.carter@example.com",
  },
  {
    firstname: "Daniel",
    lastname: "Mitchell",
    username: "daniel_mitchell",
    email: "daniel.mitchell@example.com",
  },
  {
    firstname: "Zoe",
    lastname: "Perez",
    username: "zoe_perez",
    email: "zoe.perez@example.com",
  },
  {
    firstname: "Matthew",
    lastname: "Roberts",
    username: "matthew_roberts",
    email: "matthew.roberts@example.com",
  },
  {
    firstname: "Aria",
    lastname: "Turner",
    username: "aria_turner",
    email: "aria.turner@example.com",
  },
  {
    firstname: "David",
    lastname: "Phillips",
    username: "david_phillips",
    email: "david.phillips@example.com",
  },
  {
    firstname: "Scarlett",
    lastname: "Campbell",
    username: "scarlett_campbell",
    email: "scarlett.campbell@example.com",
  },
  {
    firstname: "Joseph",
    lastname: "Parker",
    username: "joseph_parker",
    email: "joseph.parker@example.com",
  },
  {
    firstname: "Layla",
    lastname: "Evans",
    username: "layla_evans",
    email: "layla.evans@example.com",
  },
  {
    firstname: "Samuel",
    lastname: "Edwards",
    username: "samuel_edwards",
    email: "samuel.edwards@example.com",
  },
  {
    firstname: "Victoria",
    lastname: "Collins",
    username: "victoria_collins",
    email: "victoria.collins@example.com",
  },
  {
    firstname: "Gabriel",
    lastname: "Stewart",
    username: "gabriel_stewart",
    email: "gabriel.stewart@example.com",
  },
  {
    firstname: "Hannah",
    lastname: "Morris",
    username: "hannah_morris",
    email: "hannah.morris@example.com",
  },
  {
    firstname: "Andrew",
    lastname: "Rogers",
    username: "andrew_rogers",
    email: "andrew.rogers@example.com",
  },
  {
    firstname: "Nora",
    lastname: "Reed",
    username: "nora_reed",
    email: "nora.reed@example.com",
  },
  {
    firstname: "Christopher",
    lastname: "Cook",
    username: "christopher_cook",
    email: "christopher.cook@example.com",
  },
  {
    firstname: "Stella",
    lastname: "Morgan",
    username: "stella_morgan",
    email: "stella.morgan@example.com",
  },
  {
    firstname: "Ryan",
    lastname: "Bell",
    username: "ryan_bell",
    email: "ryan.bell@example.com",
  },
  {
    firstname: "Aurora",
    lastname: "Murphy",
    username: "aurora_murphy",
    email: "aurora.murphy@example.com",
  },
  {
    firstname: "Nathan",
    lastname: "Bailey",
    username: "nathan_bailey",
    email: "nathan.bailey@example.com",
  },
  {
    firstname: "Violet",
    lastname: "Rivera",
    username: "violet_rivera",
    email: "violet.rivera@example.com",
  },
  {
    firstname: "Leo",
    lastname: "Cooper",
    username: "leo_cooper",
    email: "leo.cooper@example.com",
  },
  {
    firstname: "Penelope",
    lastname: "Richardson",
    username: "penelope_richardson",
    email: "penelope.richardson@example.com",
  },
  {
    firstname: "Dylan",
    lastname: "Cox",
    username: "dylan_cox",
    email: "dylan.cox@example.com",
  },
  {
    firstname: "Evelyn",
    lastname: "Howard",
    username: "evelyn_howard",
    email: "evelyn.howard@example.com",
  },
  {
    firstname: "Adrian",
    lastname: "Ward",
    username: "adrian_ward",
    email: "adrian.ward@example.com",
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
