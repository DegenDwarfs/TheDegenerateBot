import { ethers } from "ethers";
import { infuraID, infuraSecret } from "./dotenv";

export const provider = new ethers.providers.InfuraProvider(
    "homestead", {
        projectId: infuraID,
        projectSecret: infuraSecret
    }
);