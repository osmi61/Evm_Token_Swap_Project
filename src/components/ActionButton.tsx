'use client'

import { ConnectButton } from '@rainbow-me/rainbowkit';
import { useSwitchChain, useChainId, useConfig } from 'wagmi';
import { base, cronos, cronosTestnet, mainnet } from 'viem/chains';
import Image from 'next/image';
import { approveAndBridge } from '@/utils/actions';
import { useWalletClient } from 'wagmi';
import { BNB_BRIDGE_CONTRACT, BNB_ChainId, TokenAddress } from '@/constants';
import { parseUnits } from 'viem';

export default function ConnectWalletButton({ swap } : any) {
  const { chains, switchChain, error } = useSwitchChain();
  const chainId = useChainId();
  const { data: walletClient } = useWalletClient();
  const amount = 100
  const TokenAmount = parseUnits("100", 18);
  const config = useConfig();

  const switchChainHandle = async () => {
    console.log("🚀 ~ switchChainHandle ~ walletClient:", walletClient)
    if (!walletClient) return;
    await approveAndBridge(TokenAddress, TokenAmount, "0x00E06bb01a9f11E898e8a981BF4f1Fc898082cf4", BNB_ChainId)
  }

  return (
    <ConnectButton.Custom>
      {({
        account,
        chain,
        openAccountModal,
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