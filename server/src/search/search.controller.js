import { getDiscoverDataService } from "./search.service.js";

export const getDiscoverDataController = async (req, res, next) => {
  try {
    const { type } = req.params;
    const { page, limit } = req.newQueries;
    const { userID } = req;

    const discoverData = await getDiscoverDataService(
      userID,
      type,
      page,
      limit,
    );

    res.status(200).json(discoverData);
  } catch (error) {
    console.log(error);
    next(error);
  }
};
