export const FEE_COLLECTOR_ADDRESS = "0x0000000000000000000000000000000000000000" as const;

export const FEE_COLLECTOR_ABI = [
  {
    "inputs": [
      { "internalType": "bytes32", "name": "actionId", "type": "bytes32" },
      { "internalType": "uint256", "name": "feeAmount", "type": "uint256" }
    ],
    "name": "payFee",
    "outputs": [],
    "stateMutability": "nonpayable",
    "type": "function"
  }
] as const;
