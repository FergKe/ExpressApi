import mongoose from "mongoose";
import Coder from "../models/coder.model.js";
import Manager from "../models/manager.model.js";
import Challenge from "../models/challenge.model.js"
import Submission from "../models/submission.model.js"
import { coderData, ManagerData, submissionData, challengeData } from "./seed-data.js";
import { MONGO_URI } from "../config/env.js";

async function seedDB () {
    await mongoose.connect(MONGO_URI);
    console.log("MongoDB Connected!")

    await Coder.deleteMany({});
    await Manager.deleteMany({});

    await Coder.create(coderData);
    await Manager.create(ManagerData);

    const coders = await Coder.find()

    coders.forEach(async (coder) => {
        const num = Math.floor(Math.random() * 10) +1;
        
        console.log(coder.id, num)
        await Coder.updateOne({ _id: coder.id }, { $set: { score: num }})
    });

    await Coder.updateOne

    const dummyManager =  await Manager.findOne({email: "sons@gmail.com"});
    const dummyManagerId = dummyManager.id;

    const dummyCoder = await Coder.findOne({email: "widowghast@gmail.com"});
    const dummyCoderId = dummyCoder.id;

    challengeData.managerId = dummyManagerId;
    await Challenge.create(challengeData);

    const dummyChallenge = await Challenge.findOne({title: "Fire Ball Spell"});
    const dummyChallengeId = dummyChallenge.id;

    submissionData.challengeId = dummyChallengeId;
    submissionData.coderId = dummyCoderId;
    await Submission.create(submissionData);

    console.log("Database Seeded")
    mongoose.connection.close();
};

seedDB();