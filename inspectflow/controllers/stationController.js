const Station = require("../models/Station");

exports.getStations = async (req, res, next) => {
    try {
        const stations = await Station.find()
            .sort({ code: 1 });

        res.render("stations", {
            title: "Inspection Stations",
            stations
        });
    } catch (error) {
        next(error);
    }
};