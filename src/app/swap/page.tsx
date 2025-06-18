'use client'

import SwapSide from "@/components/swap/SwapSide"
import { ArrowUpDown, Wallet2 } from "lucide-react"
import ActionButton from "@/components/ActionButton"
import { useCallback, useEffect, useState } from "react"
import { CHAIN_LIST } from "@/config"
import { useAccount, useConfig } from "wagmi"
import Image from "next/image"
import { toast } from "react-toastify"
import { Address } from "viem"
import { useRouter } from "next/navigation"
import { useAppContext } from "@/context/AppContext"

export default function Page() {
  const [baseChain, setBaseChain] = useState(0);
  console.log("🚀 ~ Page ~ baseChain:", baseChain)
  const [quoteChain, setQuoteChain] = useState(1);
  console.log("🚀 ~ Page ~ quoteChain:", quoteChain)
  const [baseAmount, setBaseAmount] = useState(0);
  console.log("🚀 ~ Page ~ baseAmount:", baseAmount)
  const [quoteAmount, setQuoteAmount] = useState(0);
  const [isSwapping, setIsSwapping] = useState(false);
  const { address } = useAccount();
  const router = useRouter();
  const config = useConfig();
  const { setIsQuateLoading, swapChange } = useAppContext();

  const handleBaseChainChange = (newChain: number) => {
    setBaseChain(newChain);
    // If the new base chain is the same as quote chain, change quote chain to a different one
    if (newChain === quoteChain) {
      const availableChains = CHAIN_LIST.filter((_, index) => index !== newChain);
      if (availableChains.length > 0) {
        const newQuoteChainIndex = CHAIN_LIST.indexOf(availableChains[0]);
        setQuoteChain(newQuoteChainIndex);
      }
    }
  };

  const changeQuote = async () => {
    // Here you would implement chain-specific quote logic
    setQuoteAmount(baseAmount); // Placeholder
  }

  useEffect(() => {
    const load = async () => {
      setIsQuateLoading(true);
      await changeQuote();

      setTimeout(() => {
        setIsQuateLoading(false);
      }, 1000)
    }
    if (baseChain === quoteChain) return;
    load();
  }, [config, baseChain, quoteChain, baseAmount]);

  const exchangeChain = () => {
    const base = baseChain;
    const quote = quoteChain;
    setBaseChain(quote);
    setQuoteChain(base);
  }

  const swap = useCallback(async () => {
    if (baseChain === quoteChain) return;
    setIsSwapping(true);
    // Here you would implement chain-specific swap logic
    setTimeout(() => {
      swapChange();
      toast.success("Transaction successfully finished");
      setIsSwapping(false);
    }, 2000);
  }, [baseChain, quoteChain, baseAmount, address, swapChange, setIsSwapping])

  return (
    <div className="flex justify-center items-center w-full h-[100vh] text-orange-400">
      <div className={`bg-gray-50/70 fixed w-full h-full z-50 ${isSwapping ? "block" : "hidden"}`}>
        <div className="flex justify-center items-center w-full h-full">
          <div className="relative aspect-square w-[100px]">
            <Image src="/loading.gif" fill alt="" />
          </div>
        </div>
      </div>
      <div className="relative w-[450px] px-5 pt-10 pb-4 mx-4 rounded-3xl backdrop-blur-sm"
      style={{background: "radial-gradient(62.63% 73.15% at 5.71% 3.02%, rgba(34, 147, 79, 0.198) 0%, rgba(30, 30, 30, 1) 100%)"}}>
        <div className="flex justify-center gap-2 px-8">
          <div className="rounded flex justify-center items-center text-3xl font-bold hover:cursor-pointer text-green-200">
            Chain Bridge
          </div>
        </div>
        <div className="mt-[10px] flex flex-col relative">
          <SwapSide setChain={handleBaseChainChange} chain={baseChain} opChain={quoteChain} amount={baseAmount} setAmount={setBaseAmount} isFirst={true} />
          <div onClick={exchangeChain} className="w-14 h-14 hover:cursor-pointer grid place-content-center rounded-full bg-green-600/20 backdrop-blur-sm shadow-3s absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-20">
            <Image src="/swap.png" fill alt="" />
          </div>
          <SwapSide className="mt-5" disabled setChain={setQuoteChain} chain={quoteChain} opChain={baseChain} amount={quoteAmount} setAmount={setQuoteAmount} />
        </div>
        <div className="mt-4" >
          <ActionButton swap={swap} sender={baseChain} reciever={quoteChain} amount={baseAmount} />
        </div>
      </div>
    </div>
  )
}