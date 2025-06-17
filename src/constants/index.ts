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

export const ETH_RPC_ENDPOINT = String(retrieveEnvVariable('ETH_RPC_ENDPOINT'));
export const BSC_RPC_ENDPOINT = String(retrieveEnvVariable('BSC_RPC_ENDPOINT'));
export const BASE_RPC_ENDPOINT = String(retrieveEnvVariable('BASE_RPC_ENDPOINT'));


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


export const TokenAddress = "0xd9c3fb58258beb3193de98361532f84b542fc891";
export const BNB_BRIDGE_CONTRACT = "0x5c29b06630cf8fd83924aa5b934f0db37f9209d5";
