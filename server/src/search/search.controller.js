export const getDiscoverDataController = async (req, res, next) => {
  try {
    const { type } = req.params;
    const { page, limit } = req.newQueries;

    console.log({ type, page, limit });

    res.status(200).json({ message: "result" });
  } catch (error) {
    console.log(error);
    next(error);
  }
};
