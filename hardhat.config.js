import "@nomicfoundation/hardhat-toolbox";
import {HardhatUserConfig} from "hardhat/config";

const {PRIVATE_KEY, ETHERSCAN_KEY, SEPOLIA_URL_KEY} = process.env;

export const HardhatUserConfig = {
 solidity: "0.8.30",

 networks: {
  sepolia: {
   url: SEPOLIA_URL_KEY,
   accounts: [`0x${PRIVATE_KEY}`],
 },
  etherscan: {
    apiKey: {
      sepolia: ETHERSCAN_KEY,
    }
  }
 }
};
