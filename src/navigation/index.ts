import arbitrumStylusData from "./arbitrum-stylus.json";
import cantonData from "./canton.json";
import ethereumEvmData from "./ethereum-evm.json";
import impactData from "./impact.json";
import { mergeDeveloperLibraries } from "./merge-developer-libraries";
import midnightData from "./midnight";
import polkadotData from "./polkadot.json";
import starknetData from "./starknet";
import stellarData from "./stellar.json";
import suiData from "./sui";
import tronData from "./tron.json";
import type { NavigationNode, NavigationTree } from "./types";
import uniswapData from "./uniswap.json";
import zamaData from "./zama.json";

// Type-safe imports with proper typing; shared Ecosystem Adapters + UIKit live in
// `shared/developer-libraries.json` and are merged in `mergeDeveloperLibraries`.
const ethereumEvm = mergeDeveloperLibraries(
	ethereumEvmData as NavigationNode[],
);
const arbitrumStylus = mergeDeveloperLibraries(
	arbitrumStylusData as NavigationNode[],
);
const stellar = mergeDeveloperLibraries(stellarData as NavigationNode[]);
const midnight = mergeDeveloperLibraries(midnightData as NavigationNode[]);
const starknet = starknetData as NavigationNode[];
const sui = suiData as NavigationNode[];
const tron = tronData as NavigationNode[];
const polkadot = mergeDeveloperLibraries(polkadotData as NavigationNode[]);
const zama = mergeDeveloperLibraries(zamaData as NavigationNode[]);
const uniswap = uniswapData as NavigationNode[];
const canton = cantonData as NavigationNode[];
const impact = impactData as NavigationNode[];

// Create separate navigation trees for each blockchain
export const ethereumEvmTree: NavigationTree = {
	name: "Ethereum & EVM",
	children: ethereumEvm,
};

export const arbitrumStylusTree: NavigationTree = {
	name: "Arbitrum Stylus",
	children: arbitrumStylus,
};

export const stellarTree: NavigationTree = {
	name: "Stellar",
	children: stellar,
};

export const midnightTree: NavigationTree = {
	name: "Midnight",
	children: midnight,
};

export const starknetTree: NavigationTree = {
	name: "Starknet",
	children: starknet,
};

export const suiTree: NavigationTree = {
	name: "Sui",
	children: sui,
};

export const tronTree: NavigationTree = {
	name: "Tron",
	children: tron,
};

export const zamaTree: NavigationTree = {
	name: "Zama FHEVM",
	children: zama,
};

export const uniswapTree: NavigationTree = {
	name: "Uniswap Hooks",
	children: uniswap,
};

export const polkadotTree: NavigationTree = {
	name: "Polkadot",
	children: polkadot,
};

export const cantonTree: NavigationTree & { $id: string } = {
	$id: "canton",
	name: "Canton",
	children: canton,
};

export const impactTree: NavigationTree = {
	name: "OpenZeppelin Impact",
	children: impact,
};

export * from "./types";
