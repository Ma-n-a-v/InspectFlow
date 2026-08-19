const Inspection = require("../models/Inspection");

const Station = require("../models/Station");


exports.getDashboard =
    async (req, res, next) => {
        try {
            const [
                total,
                passed,
                failed,
                stations,
                recentInspections
            ] =
                await Promise.all([
                    Inspection.countDocuments(),
                    Inspection.countDocuments({
                        result: "PASS"
                    }),
                    
                    Inspection.countDocuments({
                        result: "FAIL"
                    }),

                    Station.find()
                        .sort({
                            code: 1
                        }),

                    Inspection.find()
                        .populate(
                            "station"
                        )
                        .sort({
                            createdAt: -1
                        })
                        .limit(10)

                ]);


            res.render(
                "dashboard",
                {
                    title: "Production Dashboard",
                    total,
                    passed,
                    failed,
                    stations,
                    recentInspections
                }
            );

        } catch (error) {
            next(error);
        }
    };