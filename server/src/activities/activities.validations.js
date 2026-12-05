import ServerError from "../middlewares/server.error.js";

export const requestTypeValidation = (type) => {
  if (!type) throw new ServerError("Type is required", 400);

  const allowedTypes = ["user", "group"];

  if (typeof type != "string")
    throw new ServerError("Type must be string", 400);
  if (!allowedTypes.includes(type)) throw new ServerError("Invalid type", 400);
};

export const typesValidation = (type) => {
  if (!type) throw new ServerError("Type is required", 400);

  const allowedTypes = ["users", "groups"];

  if (typeof type != "string")
    throw new ServerError("Type must be string", 400);
  if (!allowedTypes.includes(type)) throw new ServerError("Invalid type", 400);
};

export const UUIDValidation = (id) => {
  if (!id) throw new ServerError("Id is required", 400);

  if (typeof id != "string") throw new ServerError("Inavlid id", 400);

  const lilIds = id.split("-");

  if (lilIds.length != 5) throw new ServerError("Inavlid id", 400);
  if (lilIds[0].length != 8) throw new ServerError("Inavlid id", 400);
  if (lilIds[1].length != 4 || lilIds[2].length != 4 || lilIds[3].length != 4)
    throw new ServerError("Inavlid id", 400);
  if (lilIds[4].length != 12) throw new ServerError("Inavlid id", 400);
};
