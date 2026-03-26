import Challenge from '../models/challenge.model.js'
import submission from '../models/submission.model.js';


export const getStatisticsService = async (user) => {
    try { 
        const id = user.id;
        const challengeList = await Challenge.aggregate([
            {
                $group: {
                    _id: "$level",
                    count: { $sum: 1 } 
                },
                
            },
            {
                $group: {
                    _id: null,
                    kvs: {
                        $push: {
                            k: {
                                $concat: [
                                    "total",
                                    { $toUpper: "$_id" },
                                    "ChallengesSolved"
                                ]
                            },
                            v: "$count"
                        }
                    }
                }
            },
            {
                $replaceRoot: {
                    newRoot: { $arrayToObject: "$kvs"}
                }
            }
        ])
        console.log(challengeList)
        const solvedChallenageList = await Coder.aggregate([
            {
                $match: {
                _id: ObjectId('697fcdfc2312ced8d5a0fcf6')
            }
            },
            {
                $lookup: {
                from: "challenges",
                localField: "solved",
                foreignField: "_id",
                as: "solvedChallenges"
                }
            },
            {
                $unwind: "$solvedChallenges"
            },
            {
                $group: {
                _id: "$solvedChallenges.level",
                total: {$sum: 1}
                }
            },
            {
                $group: {
                    _id: null,
                    kvs: {
                        $push: {
                            k: {
                                $concat: ["total", {$toUpper: "$_id"}, "SolvedChallenges"]
                            },
                        v: "$total"
                        }
                    }
                }
            },
        {
            $replaceRoot: {
                newRoot:{$arrayToObject: "$kvs"}
            }
        }
        ])

        return {challengeList, solvedChallenageList}

    } catch ( error ) {
        error.status = 500 
        error.message = "Error getting statistics"
        throw error
    }
}
export const getStatisticsByCategoryService = async (category) => {
    try {
        const result = await Challenge.aggregate([
            { $match: { category: category } },
            { $group: { _id: "$category", count: { $sum: 1 } } }
        ])
        return result

    } catch ( error ) {
        error.message = "Error getting statistics by category"
        error.status = 500
        throw error
    }
}
export const getHeatMapService = async (startDate, endDate, id) => {
    try {
        const start = new Date(startDate)
        const end = new Date(endDate)
        const heatmap = await submission.aggregate([
            {
                $match: {
                    coderId: ObjectId('69810e6d4106500620945fdc'),
                    passed: true,
                    createdAt: {$gte: start, $lte: end}
                }
            },
            {
                $addFields: {
                    submittedAt: {
                        $dateToString: {
                            format: "%Y/%m/%d",
                            date: "$createdAt"
                        }
                    }
                }
            },
            {
                $group: {
                    _id: "$submittedAt",
                    count: { $sum: 1},
                }
            },
            {
                $project: {
                    _id: 0,
                    date: "$_id",
                    count: "$count"
                }
            }
        ]);

        return heatmap

    } catch ( error ) {
        error.message = "Server Error"
        error.status = 500
        throw error
    }
}

// filter the passed submissions based on the coder 
// filter the solved challenges based the startDate and endDate 
// if createdAt or is >= startDate and <= endDate then include in search