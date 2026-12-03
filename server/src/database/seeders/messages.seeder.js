const messages = [
  // ==========================================
  // PRIVATE CHAT 1
  // alex_morgan - daniel_anderson
  // Blocked at 18:35
  // ==========================================
  {
    chat_id: "2c229dbb-2145-4d22-af0d-ee87a390ad39",
    sender_id: "c65d9608-8b22-4a9c-b419-83e36ecef228",
    content: "Hey Daniel, how have you been?",
    created_at: "2026-12-02T18:20:00-06:00",
  },
  {
    chat_id: "2c229dbb-2145-4d22-af0d-ee87a390ad39",
    sender_id: "5b33202a-8483-4f58-b246-400c7f8af8e0",
    content: "Pretty good! Just been busy with work lately.",
    created_at: "2026-12-02T18:25:00-06:00",
  },

  // ==========================================
  // PRIVATE CHAT 2
  // michael_wilson - sophia_taylor
  // ==========================================
  {
    chat_id: "6c354e5c-314a-4a99-bca4-b54a0903cf86",
    sender_id: "e739af14-9ecd-4ec9-8f97-6c46f9d7577a",
    content: "Did you check out that new movie?",
    created_at: "2026-12-02T18:21:00-06:00",
  },
  {
    chat_id: "6c354e5c-314a-4a99-bca4-b54a0903cf86",
    sender_id: "968223c3-5c1a-4fe2-abb4-2d2b194b6922",
    content: "Not yet! I was thinking about watching it this weekend.",
    created_at: "2026-12-02T18:27:00-06:00",
  },

  // ==========================================
  // PRIVATE CHAT 3
  // emma_brown - oliver_davis
  // Blocked at 18:48
  // ==========================================
  {
    chat_id: "99d7b37e-0ced-477a-b317-99ea6d383abe",
    sender_id: "cfd0a636-8bcc-41af-92fc-8b28f87f0d3e",
    content: "Hey Oliver, did you get the playlist?",
    created_at: "2026-12-02T18:24:00-06:00",
  },
  {
    chat_id: "99d7b37e-0ced-477a-b317-99ea6d383abe",
    sender_id: "23a3ac18-cbfb-4a63-bd75-de93ceb58db6",
    content: "Yes, thanks! There are some really good songs in there.",
    created_at: "2026-12-02T18:38:00-06:00",
  },

  // ==========================================
  // PRIVATE CHAT 4
  // lucas_miller - isabella_garcia
  // ==========================================
  {
    chat_id: "64e0f11b-f4e5-4f6b-a53c-fa70207db67c",
    sender_id: "bfa78dc8-e88d-453e-9f88-8b966e1ca1bc",
    content: "Are you still working on that photography project?",
    created_at: "2026-12-02T18:26:00-06:00",
  },
  {
    chat_id: "64e0f11b-f4e5-4f6b-a53c-fa70207db67c",
    sender_id: "50eeba35-4668-4b3d-bc78-03ac563fc3e4",
    content: "Yes! Almost finished with the first collection.",
    created_at: "2026-12-02T18:34:00-06:00",
  },

  // ==========================================
  // PRIVATE CHAT 5
  // james_martinez - charlotte_robinson
  // Blocked at 19:05
  // ==========================================
  {
    chat_id: "220e224e-6c9e-47f7-9d11-95be21e0472b",
    sender_id: "2372d32e-22b2-4234-98ca-da4a135fa99c",
    content: "I wanted to ask you about tomorrow's plans.",
    created_at: "2026-12-02T18:30:00-06:00",
  },
  {
    chat_id: "220e224e-6c9e-47f7-9d11-95be21e0472b",
    sender_id: "d684b4bd-fa8e-4327-9fa2-0fa8fec3a5a6",
    content: "Sure, what's up?",
    created_at: "2026-12-02T18:55:00-06:00",
  },

  // ==========================================
  // PRIVATE CHAT 6
  // ethan_clark - amelia_rodriguez
  // Blocked at 19:18
  // ==========================================
  {
    chat_id: "1e7de853-57fc-4871-9424-a1873af905be",
    sender_id: "80d9fea4-7f57-43a3-8c28-242e5d7498aa",
    content: "Have you finished the assignment?",
    created_at: "2026-12-02T18:40:00-06:00",
  },
  {
    chat_id: "1e7de853-57fc-4871-9424-a1873af905be",
    sender_id: "d4ea3ccc-137e-46ee-b346-ad19eca698d6",
    content: "I am still working on the last part.",
    created_at: "2026-12-02T19:10:00-06:00",
  },

  // ==========================================
  // PRIVATE CHAT 7
  // noah_lewis - mia_lee
  // ==========================================
  {
    chat_id: "32cf25da-ac13-4ac2-89a5-0b8088217bba",
    sender_id: "b2a9d4fd-28ab-4a0e-9ca5-74d18e030d55",
    content: "I found an interesting article about PostgreSQL.",
    created_at: "2026-12-02T18:29:00-06:00",
  },
  {
    chat_id: "32cf25da-ac13-4ac2-89a5-0b8088217bba",
    sender_id: "72732979-7ad2-4650-8e16-1395f5c92c35",
    content: "Send it over! I have been learning more about databases.",
    created_at: "2026-12-02T18:36:00-06:00",
  },

  // ==========================================
  // PRIVATE CHAT 8
  // william_walker - ava_hall
  // Blocked at 19:32
  // ==========================================
  {
    chat_id: "b28c1d67-f081-4956-b72c-6225ae53e001",
    sender_id: "67c626ac-6048-4ca5-ac47-21cb7de30271",
    content: "Are we still meeting this evening?",
    created_at: "2026-12-02T18:45:00-06:00",
  },
  {
    chat_id: "b28c1d67-f081-4956-b72c-6225ae53e001",
    sender_id: "c4527252-ff27-4bb7-8447-42ebc5ce3e3c",
    content: "I think we should postpone it.",
    created_at: "2026-12-02T19:20:00-06:00",
  },

  // ==========================================
  // PRIVATE CHAT 9
  // benjamin_allen - luna_young
  // ==========================================
  {
    chat_id: "f7f77134-8b04-4e70-a032-327f842f93f3",
    sender_id: "52aaf2f6-5d67-4ae7-b127-625dc4a9204d",
    content: "Have you played the new update?",
    created_at: "2026-12-02T18:32:00-06:00",
  },
  {
    chat_id: "f7f77134-8b04-4e70-a032-327f842f93f3",
    sender_id: "4a1f0a08-a1c3-4ab0-9b4d-8611b6e8dd10",
    content: "Not yet, maybe we can try it together later.",
    created_at: "2026-12-02T18:39:00-06:00",
  },

  // ==========================================
  // PRIVATE CHAT 10
  // henry_king - ella_wright
  // ==========================================
  {
    chat_id: "ed69b72c-47b0-4635-896f-dc5e04d292aa",
    sender_id: "42af4b6f-eeb1-4d84-9d05-be88b9333a78",
    content: "Do you know any good places to eat around here?",
    created_at: "2026-12-02T18:37:00-06:00",
  },
  {
    chat_id: "ed69b72c-47b0-4635-896f-dc5e04d292aa",
    sender_id: "9edc8ee6-a00c-40fb-8a52-3aa558b39f79",
    content: "I know a nice little restaurant. I can send you the location.",
    created_at: "2026-12-02T18:44:00-06:00",
  },

  // ==========================================
  // PRIVATE CHAT 11
  // alexander_scott - grace_green
  // Blocked at 19:45
  // ==========================================
  {
    chat_id: "2c195ac7-b74a-486f-9370-5f201be54376",
    sender_id: "220103a8-5fec-4d85-a97b-95307762f7dd",
    content: "I think we should talk about the project.",
    created_at: "2026-12-02T19:00:00-06:00",
  },
  {
    chat_id: "2c195ac7-b74a-486f-9370-5f201be54376",
    sender_id: "a4c888ee-0ec3-41b7-ad16-8cbc870f6cf6",
    content: "Okay, let me know when you are available.",
    created_at: "2026-12-02T19:35:00-06:00",
  },

  // ==========================================
  // PRIVATE CHAT 12
  // sebastian_baker - chloe_adams
  // ==========================================
  {
    chat_id: "d852d8a8-d8ac-43b0-abfa-17065d969109",
    sender_id: "3e0cf9d7-9862-44e8-b577-dcb4f02573e9",
    content: "I started reading that book you recommended.",
    created_at: "2026-12-02T18:42:00-06:00",
  },
  {
    chat_id: "d852d8a8-d8ac-43b0-abfa-17065d969109",
    sender_id: "4d09f650-ee54-4340-9031-8de9c7813d3e",
    content: "What do you think so far?",
    created_at: "2026-12-02T18:50:00-06:00",
  },

  // ==========================================
  // PRIVATE CHAT 13
  // jack_nelson - lily_carter
  // ==========================================
  {
    chat_id: "15dd3f41-5163-46c8-a627-17d4754a0e37",
    sender_id: "b90ecb51-9800-44e5-ad7a-4f7c46026bb9",
    content: "Hey Lily! How was your day?",
    created_at: "2026-12-02T18:48:00-06:00",
  },
  {
    chat_id: "15dd3f41-5163-46c8-a627-17d4754a0e37",
    sender_id: "00025ff6-0301-4514-844b-5e7ccc35030d",
    content: "It was good, just a little tiring. How about yours?",
    created_at: "2026-12-02T18:56:00-06:00",
  },

  // ==========================================
  // PRIVATE CHAT 14
  // daniel_mitchell - zoe_perez
  // ==========================================
  {
    chat_id: "6d6d271e-f3bb-48e7-9b22-16bee9ddf31e",
    sender_id: "92b77f1b-497d-48a0-8cfd-53df12634ad5",
    content: "Did you see the latest tech news?",
    created_at: "2026-12-02T18:53:00-06:00",
  },
  {
    chat_id: "6d6d271e-f3bb-48e7-9b22-16bee9ddf31e",
    sender_id: "484690c7-c88b-45e9-9931-22f3c281f157",
    content: "Yes! There are some interesting developments.",
    created_at: "2026-12-02T19:02:00-06:00",
  },

  // ==========================================
  // PRIVATE CHAT 15
  // matthew_roberts - aria_turner
  // ==========================================
  {
    chat_id: "425b984b-db0b-4f0f-8e62-407cee4d4ecf",
    sender_id: "5688f1c8-d944-4cf1-84ea-c4a2a8f00b6a",
    content: "Are you going to the event this weekend?",
    created_at: "2026-12-02T19:00:00-06:00",
  },
  {
    chat_id: "425b984b-db0b-4f0f-8e62-407cee4d4ecf",
    sender_id: "5924deb2-d60f-481b-a547-56fe8a453659",
    content: "Yes, I already signed up!",
    created_at: "2026-12-02T19:08:00-06:00",
  },

  // ==========================================
  // PRIVATE CHAT 16
  // david_phillips - scarlett_campbell
  // ==========================================
  {
    chat_id: "7e2890dd-5321-4e79-981e-affd5b8474d4",
    sender_id: "e47b4eba-8930-4b73-830c-e98b8f20025f",
    content: "I finally fixed that bug.",
    created_at: "2026-12-02T19:06:00-06:00",
  },
  {
    chat_id: "7e2890dd-5321-4e79-981e-affd5b8474d4",
    sender_id: "c61c875f-284f-4a83-8d47-cac6aa06d6c2",
    content: "Nice! What was causing it?",
    created_at: "2026-12-02T19:14:00-06:00",
  },

  // ==========================================
  // PRIVATE CHAT 17
  // joseph_parker - layla_evans
  // ==========================================
  {
    chat_id: "d7bf56de-7011-4f94-ad09-35e18092ef81",
    sender_id: "56478b4e-533a-411f-8893-f920bfb3492c",
    content: "Do you have any plans for tomorrow?",
    created_at: "2026-12-02T19:12:00-06:00",
  },
  {
    chat_id: "d7bf56de-7011-4f94-ad09-35e18092ef81",
    sender_id: "2a4fcbf9-c534-4a30-bcec-1fb2a0373b21",
    content: "Nothing specific yet. Why?",
    created_at: "2026-12-02T19:20:00-06:00",
  },

  // ==========================================
  // PRIVATE CHAT 18
  // samuel_edwards - victoria_collins
  // ==========================================
  {
    chat_id: "e99f30bd-b1e6-48bf-bc18-aa59d8472e33",
    sender_id: "05cc48ef-c664-4f59-b987-f8a957939381",
    content: "I found a useful resource for our studies.",
    created_at: "2026-12-02T19:18:00-06:00",
  },
  {
    chat_id: "e99f30bd-b1e6-48bf-bc18-aa59d8472e33",
    sender_id: "c8e1a08c-5725-477a-8066-15b46ea8f9b7",
    content: "That would be great. Can you share it?",
    created_at: "2026-12-02T19:26:00-06:00",
  },

  // ==========================================
  // PRIVATE CHAT 19
  // gabriel_stewart - hannah_morris
  // ==========================================
  {
    chat_id: "2b1e9a64-0f81-423a-86e7-5f1ab2fa2b03",
    sender_id: "7265ac9f-f992-4dc0-bc6f-646949ee88ff",
    content: "Have you listened to the new album?",
    created_at: "2026-12-02T19:24:00-06:00",
  },
  {
    chat_id: "2b1e9a64-0f81-423a-86e7-5f1ab2fa2b03",
    sender_id: "9ad83cad-6c7f-4a00-9954-9207efd38eeb",
    content: "Yes! I really liked the first few tracks.",
    created_at: "2026-12-02T19:32:00-06:00",
  },

  // ==========================================
  // PRIVATE CHAT 20
  // andrew_rogers - nora_reed
  // ==========================================
  {
    chat_id: "4f4615ca-f52f-4f27-a910-bafbe1cf94b7",
    sender_id: "0713ee02-7017-411b-9f50-05b538d726a9",
    content: "Are you free later this week?",
    created_at: "2026-12-02T19:30:00-06:00",
  },
  {
    chat_id: "4f4615ca-f52f-4f27-a910-bafbe1cf94b7",
    sender_id: "aecedfed-1efe-4bc8-b609-5eb5ade8aa66",
    content: "Thursday afternoon should work for me.",
    created_at: "2026-12-02T19:38:00-06:00",
  },

  // ==========================================
  // PRIVATE CHAT 21
  // christopher_cook - stella_morgan
  // ==========================================
  {
    chat_id: "88e66638-1ab9-4909-a98e-e40783c1f57d",
    sender_id: "b2639e87-dfe9-4797-8e27-3568b33fa5ef",
    content: "I have been looking for a new hobby lately.",
    created_at: "2026-12-02T19:36:00-06:00",
  },
  {
    chat_id: "88e66638-1ab9-4909-a98e-e40783c1f57d",
    sender_id: "de2373d0-b93a-41c1-901f-c874e39f7220",
    content: "You should try photography. It is really fun!",
    created_at: "2026-12-02T19:44:00-06:00",
  },

  // ==========================================
  // PRIVATE CHAT 22
  // ryan_bell - aurora_murphy
  // ==========================================
  {
    chat_id: "454dd3ef-d3a4-40dc-aebd-a9fc5229f7be",
    sender_id: "1050c8dd-be69-47b4-b172-8a244551fa80",
    content: "Did you finish watching the series?",
    created_at: "2026-12-02T19:42:00-06:00",
  },
  {
    chat_id: "454dd3ef-d3a4-40dc-aebd-a9fc5229f7be",
    sender_id: "179bf13f-d4a7-40c3-9f59-135aca9e55b6",
    content: "Almost! I have two episodes left.",
    created_at: "2026-12-02T19:50:00-06:00",
  },

  // ==========================================
  // PRIVATE CHAT 23
  // nathan_bailey - violet_rivera
  // ==========================================
  {
    chat_id: "14ff68e0-26aa-43f6-a47e-d9c592415f2a",
    sender_id: "02cb7a65-4eac-41e3-8c1d-4b9e62598ac7",
    content: "I might join the study session tomorrow.",
    created_at: "2026-12-02T19:48:00-06:00",
  },
  {
    chat_id: "14ff68e0-26aa-43f6-a47e-d9c592415f2a",
    sender_id: "45c27e71-a05b-4513-86a7-902641007ee2",
    content: "You should! We could use another person.",
    created_at: "2026-12-02T19:56:00-06:00",
  },

  // ==========================================
  // PRIVATE CHAT 24
  // leo_cooper - penelope_richardson
  // ==========================================
  {
    chat_id: "a016ea2f-8b11-40b1-b493-ba38b749f293",
    sender_id: "d7ba1edb-a695-4e71-b399-ed094df04fd2",
    content: "Have you seen the latest game announcement?",
    created_at: "2026-12-02T19:54:00-06:00",
  },
  {
    chat_id: "a016ea2f-8b11-40b1-b493-ba38b749f293",
    sender_id: "ead44856-fde7-4a8c-a8d1-ae73b9580ff4",
    content: "Not yet, I will check it out tonight.",
    created_at: "2026-12-02T20:02:00-06:00",
  },

  // ==========================================
  // PRIVATE CHAT 25
  // dylan_cox - evelyn_howard
  // ==========================================
  {
    chat_id: "7c3c1e99-f548-436a-8dac-cb2f0b6c761c",
    sender_id: "ff04711c-6851-40b3-b640-92441357ca02",
    content: "Hey Evelyn, do you have a minute?",
    created_at: "2026-12-02T20:00:00-06:00",
  },
  {
    chat_id: "7c3c1e99-f548-436a-8dac-cb2f0b6c761c",
    sender_id: "79fbd5bc-52ed-46b5-a4bd-b7b8f08b4936",
    content: "Of course! What's going on?",
    created_at: "2026-12-02T20:08:00-06:00",
  },

  // ==========================================
  // GROUP 1: THE DEV CORNER
  // ==========================================
  {
    chat_id: "c329814a-b1f9-41fe-b381-2ca839b1fe28",
    sender_id: "c65d9608-8b22-4a9c-b419-83e36ecef228",
    content:
      "Welcome everyone! Let's use this group to share ideas and help each other with development.",
    created_at: "2026-12-02T18:22:00-06:00",
  },
  {
    chat_id: "c329814a-b1f9-41fe-b381-2ca839b1fe28",
    sender_id: "bfa78dc8-e88d-453e-9f88-8b966e1ca1bc",
    content: "Sounds good! What technologies is everyone working with?",
    created_at: "2026-12-02T18:31:00-06:00",
  },
  {
    chat_id: "c329814a-b1f9-41fe-b381-2ca839b1fe28",
    sender_id: "80d9fea4-7f57-43a3-8c28-242e5d7498aa",
    content: "Mostly JavaScript, Node.js and PostgreSQL for me.",
    created_at: "2026-12-02T18:43:00-06:00",
  },

  // ==========================================
  // GROUP 2: WEEKEND PLANS
  // ==========================================
  {
    chat_id: "338f9dff-69c9-46f6-8bd3-9562c47e0ea7",
    sender_id: "968223c3-5c1a-4fe2-abb4-2d2b194b6922",
    content: "Hey everyone! Any ideas for this weekend?",
    created_at: "2026-12-02T18:25:00-06:00",
  },
  {
    chat_id: "338f9dff-69c9-46f6-8bd3-9562c47e0ea7",
    sender_id: "cfd0a636-8bcc-41af-92fc-8b28f87f0d3e",
    content: "We could go somewhere outdoors if the weather is nice.",
    created_at: "2026-12-02T18:40:00-06:00",
  },
  {
    chat_id: "338f9dff-69c9-46f6-8bd3-9562c47e0ea7",
    sender_id: "50eeba35-4668-4b3d-bc78-03ac563fc3e4",
    content: "I like that idea. Let's decide on a place tomorrow.",
    created_at: "2026-12-02T18:52:00-06:00",
  },

  // ==========================================
  // GROUP 3: GAMING SQUAD
  // ==========================================
  {
    chat_id: "deab6169-658a-4a50-9688-b15f4241daf7",
    sender_id: "e739af14-9ecd-4ec9-8f97-6c46f9d7577a",
    content: "Who's up for a gaming session tonight?",
    created_at: "2026-12-02T18:28:00-06:00",
  },
  {
    chat_id: "deab6169-658a-4a50-9688-b15f4241daf7",
    sender_id: "23a3ac18-cbfb-4a63-bd75-de93ceb58db6",
    content: "I'm in! We should try the new game mode.",
    created_at: "2026-12-02T18:41:00-06:00",
  },
  {
    chat_id: "deab6169-658a-4a50-9688-b15f4241daf7",
    sender_id: "2372d32e-22b2-4234-98ca-da4a135fa99c",
    content: "Let me know what time you guys are thinking.",
    created_at: "2026-12-02T18:55:00-06:00",
  },

  // ==========================================
  // GROUP 4: MUSIC LOVERS
  // ==========================================
  {
    chat_id: "c46dbc0b-da30-46b9-a467-a1665a4a7faf",
    sender_id: "cfd0a636-8bcc-41af-92fc-8b28f87f0d3e",
    content:
      "Welcome to Music Lovers! Share whatever you've been listening to lately.",
    created_at: "2026-12-02T18:32:00-06:00",
  },
  {
    chat_id: "c46dbc0b-da30-46b9-a467-a1665a4a7faf",
    sender_id: "d4ea3ccc-137e-46ee-b346-ad19eca698d6",
    content: "I've been listening to a lot of indie music recently.",
    created_at: "2026-12-02T18:46:00-06:00",
  },
  {
    chat_id: "c46dbc0b-da30-46b9-a467-a1665a4a7faf",
    sender_id: "72732979-7ad2-4650-8e16-1395f5c92c35",
    content: "We should make a shared playlist!",
    created_at: "2026-12-02T19:00:00-06:00",
  },

  // ==========================================
  // GROUP 5: PHOTOGRAPHY CLUB
  // ==========================================
  {
    chat_id: "b0944433-e672-42f0-9f7e-49155d597550",
    sender_id: "bfa78dc8-e88d-453e-9f88-8b966e1ca1bc",
    content:
      "Welcome! Feel free to share your photography tips and ideas here.",
    created_at: "2026-12-02T18:35:00-06:00",
  },
  {
    chat_id: "b0944433-e672-42f0-9f7e-49155d597550",
    sender_id: "50eeba35-4668-4b3d-bc78-03ac563fc3e4",
    content: "I've been experimenting with natural lighting lately.",
    created_at: "2026-12-02T18:49:00-06:00",
  },
  {
    chat_id: "b0944433-e672-42f0-9f7e-49155d597550",
    sender_id: "220103a8-5fec-4d85-a97b-95307762f7dd",
    content: "Golden hour is still my favorite time to take pictures.",
    created_at: "2026-12-02T19:03:00-06:00",
  },

  // ==========================================
  // GROUP 6: STUDY GROUP
  // ==========================================
  {
    chat_id: "b9287390-df0f-4118-bee0-6eb6fb75fa7a",
    sender_id: "50eeba35-4668-4b3d-bc78-03ac563fc3e4",
    content: "Let's share what we're studying this week.",
    created_at: "2026-12-02T18:38:00-06:00",
  },
  {
    chat_id: "b9287390-df0f-4118-bee0-6eb6fb75fa7a",
    sender_id: "b2a9d4fd-28ab-4a0e-9ca5-74d18e030d55",
    content: "I'm focusing on databases and backend development.",
    created_at: "2026-12-02T18:53:00-06:00",
  },
  {
    chat_id: "b9287390-df0f-4118-bee0-6eb6fb75fa7a",
    sender_id: "52aaf2f6-5d67-4ae7-b127-625dc4a9204d",
    content: "I'm reviewing algorithms. Maybe we can help each other.",
    created_at: "2026-12-02T19:07:00-06:00",
  },

  // ==========================================
  // GROUP 7: TECH TALK
  // ==========================================
  {
    chat_id: "f465b6be-3319-428f-a86a-85adc2e6619e",
    sender_id: "b2a9d4fd-28ab-4a0e-9ca5-74d18e030d55",
    content: "What new technologies have caught your attention lately?",
    created_at: "2026-12-02T18:42:00-06:00",
  },
  {
    chat_id: "f465b6be-3319-428f-a86a-85adc2e6619e",
    sender_id: "92b77f1b-497d-48a0-8cfd-53df12634ad5",
    content: "I've been exploring TypeScript and its type system.",
    created_at: "2026-12-02T18:57:00-06:00",
  },
  {
    chat_id: "f465b6be-3319-428f-a86a-85adc2e6619e",
    sender_id: "56478b4e-533a-411f-8893-f920bfb3492c",
    content: "I've been looking into performance improvements in Node.js.",
    created_at: "2026-12-02T19:11:00-06:00",
  },

  // ==========================================
  // GROUP 8: DAILY CONVERSATIONS
  // ==========================================
  {
    chat_id: "b02523ac-18bb-44e4-9e6d-0276942381d5",
    sender_id: "72732979-7ad2-4650-8e16-1395f5c92c35",
    content: "Hey everyone! How's your day going?",
    created_at: "2026-12-02T18:45:00-06:00",
  },
  {
    chat_id: "b02523ac-18bb-44e4-9e6d-0276942381d5",
    sender_id: "c4527252-ff27-4bb7-8447-42ebc5ce3e3c",
    content: "Pretty good so far. Just taking a break.",
    created_at: "2026-12-02T19:00:00-06:00",
  },
  {
    chat_id: "b02523ac-18bb-44e4-9e6d-0276942381d5",
    sender_id: "9edc8ee6-a00c-40fb-8a52-3aa558b39f79",
    content: "Same here! It's been a busy day.",
    created_at: "2026-12-02T19:15:00-06:00",
  },
];

export const seed = async (client) => {
  for (const message of messages) {
    await client.query(
      `INSERT INTO messages (
        chat_id,
        message_type,
        sender_id,
        content,
        created_at
      )
      VALUES ($1, $2, $3, $4, $5)
      ON CONFLICT DO NOTHING`,
      [
        message.chat_id,
        "user",
        message.sender_id,
        message.content,
        message.created_at,
      ],
    );
  }
};
