import { getDefaultConfig } from '@rainbow-me/rainbowkit';
import {
  mainnet,
  polygon,
  arbitrum,
  base,
  sepolia,
  cronos,
  bsc,
} from 'wagmi/chains';

// Get project ID from environment variable or use a default one
const projectId = 'YOUR_PROJECT_ID';

export const config = getDefaultConfig({
  appName: 'Token Bridge',
  projectId,
  chains: [
    mainnet,
    polygon,
    arbitrum,
    base,
    bsc,
    cronos,
    ...(process.env.NEXT_PUBLIC_ENABLE_TESTNETS === 'true' ? [sepolia] : []),
  ],
  ssr: true,
});
