import {
    getStatisticsService,
    getStatisticsByCategoryService,
    getHeatMapService
} from "../services/statistics.services.js"


export const getStatistics = async (req, res) => {
    try {
        const id = req.user.sub
        const statistics = await getStatisticsService(id);
        
        if ( !statistics ) {
            res.status(404).json({ message: "No Statistics" });
        };

        res.status(200).json(statistics);

    } catch (error) {
        res.status(404).json({ message: error.message });
    }
}

export const getStatisticsByCategory = async (req, res) => {
    try {
        const category = req.params.category;
        console.log("here")
        console.log(category)
        const statisticsByCategory = await getStatisticsByCategoryService(category)
        
        if ( !statisticsByCategory ) {
            res.status(404).json({ message: "No statistics by category" });
        };

        res.status(200).json(statisticsByCategory);

    } catch (error) {
        res.status(404).json({ message: error.message });
    }
}

export const getHeatMap = async (req, res) => {
    try {
        const { startDate, endDate } = req.params;
        const id = req.user.sub

        if (!startDate || !endDate) {
            return res.status(400).json({ message: "Please provide both start and end dates" });
        }

        const heatMap = await getHeatMapService(startDate, endDate, id)

        if ( !heatMap ) {
            res.status(404).json({ message: "No heatMap" })
        }

        res.status(200).json(heatMap);

    } catch (error) {
        res.status(404).json({ message: error.message });
    }
}