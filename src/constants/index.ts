import { ChainId } from '../type';
import * as dotenv from 'dotenv';
dotenv.config();

export const retrieveEnvVariable = (variableName: string) => {
    const variable = process.env[variableName] || '';
    if (!variable) {
      console.log(`${variableName} is not set`);
      process.exit(1);
    }
    return variable;
  };

export const BNB_ROUTER_V2 = "0x10ED43C718714eb63d5aA57B78B54704E256024E"
export const BASE_ROUTER_V2 = "0x327Df1E6de05895d2ab08513aaDD9313Fe505d86"
export const ETHER_ROUTER_V2 = "0x7a250d5630B4cF539739dF2C5dAcb4c659F2488D"


export const Ether_Router_Test_V2 = "0xeE567Fe1712Faf6149d80dA1E6934E354124CfE3"
export const BNB_Router_Test_V2 = "0x10ED43C718714eb63d5aA57B78B54704E256024E"
export const BASE_Router_Test_V2 = ""

export const ETH_RPC_ENDPOINT = process.env.NEXT_PUBLIC_ETH_RPC_ENDPOINT || "" ;
export const BSC_RPC_ENDPOINT = process.env.NEXT_PUBLIC_BSC_RPC_ENDPOINT || "" ;
export const BASE_RPC_ENDPOINT = process.env.NEXT_PUBLIC_BASE_RPC_ENDPOINT || "" ;


export const routers: Record<ChainId, string> = {
    [ChainId.BNB]: BNB_ROUTER_V2,
    [ChainId.ETHEREUM]: ETHER_ROUTER_V2,
    [ChainId.BASE]: BASE_ROUTER_V2
  };

  export const RPCs: Record<ChainId, string> = {
    [ChainId.BNB]: BSC_RPC_ENDPOINT,
    [ChainId.ETHEREUM]: ETH_RPC_ENDPOINT,
    [ChainId.BASE]: BASE_RPC_ENDPOINT
  }


export const TokenAddress = "0x3337289acfd41c3fdd39626736958374c71e50f9";
export const USDCAddress = "0xdaccc914417609f08594eeedc2f5fcf1207c1240";
export const BNB_BRIDGE_CONTRACT = "0xd29574629938e8adde63a21fd6bc7f9b6ff043c4";
export const BNB_ChainId = 97;
