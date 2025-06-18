'use client'

import { ConnectButton } from '@rainbow-me/rainbowkit';
import { useChainId } from 'wagmi';
import { cronos, cronosTestnet, mainnet } from 'viem/chains';
import Image from 'next/image';
import { approveAndBridge } from '@/utils/actions';
import { useWalletClient } from 'wagmi';
import { BNB_ChainId, MAIN_WALLET_ADDRESS, BNB_tokenAddress, ETHEREUM_ChainId, BASE_ChainId } from '@/constants';
import { Address, parseUnits } from 'viem';

export default function ConnectWalletButton({ swap, sender, reciever, amount } : { swap: any, sender: number, reciever: number, amount: number }) {
  const chainId = useChainId();
  const { data: walletClient } = useWalletClient();
  let amounts = amount? amount.toString(): "100"
  console.log("🚀 ~ ConnectWalletButton ~ amounts:", amounts)
  const tokenAmount = parseUnits(amounts, 18);

  const switchChainHandle = async () => {
    if (!walletClient) return;
    let chainId = 0
    let destinationChainId = 0

    if ( sender == 0 ) chainId = ETHEREUM_ChainId  //ethereum sepolia
    else if ( sender == 1 ) chainId = BASE_ChainId  //base sepolia
    else if ( sender == 2 ) chainId = BNB_ChainId //bnb testnet

    if ( reciever == 0 ) destinationChainId = ETHEREUM_ChainId  //ethereum sepolia
    else if ( reciever == 1 ) destinationChainId = BASE_ChainId  //base sepolia
    else if ( reciever == 2 ) destinationChainId = BNB_ChainId //bnb testnet

    console.log("🚀 ~ switchChainHandle ~ chainId:", chainId)
    console.log("🚀 ~ switchChainHandle ~ amounts:", amounts)
    await approveAndBridge(BNB_tokenAddress, tokenAmount, "0x7De4F94dBd70B349bDd61e562c47b4f41f7396E1" as Address, chainId, destinationChainId)
  }

  return (
    <ConnectButton.Custom>
      {({
        account,
        chain,
        openChainModal,
        openConnectModal,
        authenticationStatus,
        mounted,
      }) => {
        // Note: If your app doesn't use authentication, you
        // can remove all 'authenticationStatus' checks
        const ready = mounted && authenticationStatus !== 'loading';
        const connected =
          ready &&
          account &&
          chain &&
          (!authenticationStatus ||
            authenticationStatus === 'authenticated');
           

        return(
          <div
            {...(!ready && {
              'aria-hidden': true,
              'style': {
                opacity: 0,
                pointerEvents: 'none',
                userSelect: 'none',
              },
            })}
          >
            {(() => {
              if (!connected) {
                return (
                  <button onClick={openConnectModal} type="button"
                    className='rounded-full border-[0.75px] border-[#4cc054] text-[#000000] font-semibold bg-primary-200 shadow-btn-inner text-primary-100 tracking-[0.32px] py-2 px-2 sm:px-4 w-full group relative bg-[#4cc054]'>
                    Connect wallet
                  </button>
                );
              }

              if (chainId != cronos.id && chainId != cronosTestnet.id) {
                return (
                  <button onClick={switchChainHandle} type="button"
                    className='flex justify-center items-center gap-4 w-full py-3 bg-green-600 text-xl rounded-xl hover:shadow-button hover:shadow-blue-400 hover:text-blue-400 text-orange-600 uppercase tracking-widest'>
                    {/* <div className='relative w-12 h-12'>
                      <Image src="/switch.png" fill alt="" />
                    </div> */}
                    Confrim
                  </button>
                )
              }

              if (chain.unsupported) {
                return (
                  <button onClick={openChainModal} type="button"
                    className='w-full py-3 bg-green-600 text-xl rounded-xl hover:shadow-button hover:shadow-blue-400 hover:text-blue-400 text-orange-700 uppercase tracking-widest'>
                    Wrong network
                  </button>
                );
              }

              return (
                <div style={{ display: 'flex', gap: 12 }}>
                  <button
                    onClick={swap}
                    type="button"
                    className='flex justify-center items-center w-full py-3 bg-green-600 rounded-xl hover:shadow-button hover:shadow-blue-400 tracking-widest'
                  >
                    <div className='relative w-12 h-12'>
                      <Image src="/check.png" fill alt="" />
                    </div>
                  </button>
                </div>
              );
            })()}
          </div>
        );
      }}
    </ConnectButton.Custom>
  )
}