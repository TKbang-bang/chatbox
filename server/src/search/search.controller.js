import { getDiscoverDataService } from "./search.service.js";

export const getDiscoverDataController = async (req, res, next) => {
  try {
    const { t, q, page, limit } = req.newQueries;
    const { userID } = req;

    const discoverData = await getDiscoverDataService({
      userID,
      type: t,
      q,
      page,
      limit,
    });

    res.status(200).json(discoverData);
  } catch (error) {
    console.log(error);
    next(error);
  }
};

export const getChatSearchCotroller = async (req, res, next) => {
  try {
    const { word } = req.params;
    const { userID } = req;

    res.status(200).json({ message: "server" });
  } catch (error) {
    next(error);
  }
};
