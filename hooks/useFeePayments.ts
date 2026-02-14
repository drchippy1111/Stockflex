import { useAccount, useWriteContract, useWaitForTransactionReceipt } from "wagmi";
import { parseUnits } from "viem";
import { useState } from "react";
import { FEE_COLLECTOR_ADDRESS, FEE_COLLECTOR_ABI } from "@/lib/contracts/addresses";

const USDC_DECIMALS = 6;

export function useFeePayment(action: "connect" | "trade" | "ipo") {
  const { address } = useAccount();
  const [txHash, setTxHash] = useState<`0x${string}` | null>(null);

  const feeAmount = action === "ipo"
    ? parseUnits("300", USDC_DECIMALS)
    : parseUnits("1", USDC_DECIMALS);

  const actionId = {
    connect: "0x" + Buffer.from("wallet_connect").toString("hex").padEnd(64, "0"),
    trade: "0x" + Buffer.from("trade_action").toString("hex").padEnd(64, "0"),
    ipo: "0x" + Buffer.from("ipo_submit").toString("hex").padEnd(64, "0"),
  }[action] as `0x${string}`;

  const { writeContractAsync } = useWriteContract();

  const pay = async () => {
    if (!address) throw new Error("Wallet not connected");

    const hash = await writeContractAsync({
      address: FEE_COLLECTOR_ADDRESS,
      abi: FEE_COLLECTOR_ABI,
      functionName: "payFee",
      args: [actionId, feeAmount],
    });

    setTxHash(hash);
    return hash;
  };

  const receipt = useWaitForTransactionReceipt({ hash: txHash });

  return { pay, receipt, isLoading: !!txHash && !receipt.data, txHash };
}
