// const usersRequests = [
//   {
//     sender_user_id: "b1493a75-1ea0-4407-8087-e5b6edc79806", // adrian_ward
//     to_user_id: "c65d9608-8b22-4a9c-b419-83e36ecef228", // alex_morgan
//   },
//   {
//     sender_user_id: "de2373d0-b93a-41c1-901f-c874e39f7220", // stella_morgan
//     to_user_id: "5b33202a-8483-4f58-b246-400c7f8af8e0", // daniel_anderson
//   },
//   {
//     sender_user_id: "aecedfed-1efe-4bc8-b609-5eb5ade8aa66", // nora_reed
//     to_user_id: "bfa78dc8-e88d-453e-9f88-8b966e1ca1bc", // lucas_miller
//   },
//   {
//     sender_user_id: "ead44856-fde7-4a8c-a8d1-ae73b9580ff4", // penelope_richardson
//     to_user_id: "e739af14-9ecd-4ec9-8f97-6c46f9d7577a", // michael_wilson
//   },
//   {
//     sender_user_id: "179bf13f-d4a7-40c3-9f59-135aca9e55b6", // aurora_murphy
//     to_user_id: "b2a9d4fd-28ab-4a0e-9ca5-74d18e030d55", // noah_lewis
//   },
//   {
//     sender_user_id: "45c27e71-a05b-4513-86a7-902641007ee2", // violet_rivera
//     to_user_id: "2372d32e-22b2-4234-98ca-da4a135fa99c", // james_martinez
//   },
//   {
//     sender_user_id: "4a1f0a08-a1c3-4ab0-9b4d-8611b6e8dd10", // luna_young
//     to_user_id: "1050c8dd-be69-47b4-b172-8a244551fa80", // ryan_bell
//   },
//   {
//     sender_user_id: "a4c888ee-0ec3-41b7-ad16-8cbc870f6cf6", // grace_green
//     to_user_id: "ff04711c-6851-40b3-b640-92441357ca02", // dylan_cox
//   },
//   {
//     sender_user_id: "c61c875f-284f-4a83-8d47-cac6aa06d6c2", // scarlett_campbell
//     to_user_id: "52aaf2f6-5d67-4ae7-b127-625dc4a9204d", // benjamin_allen
//   },
//   {
//     sender_user_id: "4d09f650-ee54-4340-9031-8de9c7813d3e", // chloe_adams
//     to_user_id: "b1493a75-1ea0-4407-8087-e5b6edc79806", // adrian_ward
//   },
// ];

export const seed = async (client) => {
  for (const request of usersRequests) {
    await client.query(
      `INSERT INTO users_requests (
        sender_user_id,
        to_user_id
      )
      VALUES ($1, $2)
      ON CONFLICT DO NOTHING`,
      [request.sender_user_id, request.to_user_id],
    );
  }
};
