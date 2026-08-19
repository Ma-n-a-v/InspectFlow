const Inspection =
    require("../models/Inspection");

exports.getInspectionHistory =
    async (req, res, next) => {
        try {
            const inspections =
                await Inspection.find()
                    .populate("station")
                    .sort({
                        createdAt: -1
                    })
                    .limit(100);

            res.render(
                "inspections",
                {
                    title:
                        "Inspection History",

                    inspections
                }
            );
        } catch (error) {
            next(error);
        }
    };