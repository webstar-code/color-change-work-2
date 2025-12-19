import { useAccount, useNetwork } from 'wagmi'
import { getChainId } from 'config/constants/exchange'
import BigNumber from 'bignumber.js'
import { SWAP } from 'config/constants/tokens'
import { FAST_INTERVAL } from 'config/constants'
import { BigNumber as EthersBigNumber } from '@ethersproject/bignumber'
import { Zero } from '@ethersproject/constants'
import useSWR from 'swr'
import { BIG_ZERO } from 'utils/bigNumber'
import { bscRpcProvider } from 'utils/providers'
import { useTokenContract } from './useContract'
import { useSWRContract } from './useSWRContract'


const useTokenBalance = (tokenAddress: string) => {
  const { address } = useAccount()

  const contract = useTokenContract(tokenAddress, false)
  const { data, status, ...rest } = useSWRContract(
    address
      ? {
        contract,
        methodName: 'balanceOf',
        params: [address],
      }
      : null,
    {
      refreshInterval: FAST_INTERVAL,
    },
  )

  return {
    ...rest,
    fetchStatus: status,
    balance: data ? new BigNumber(data.toString()) : BIG_ZERO,
  }
}

export const useGetBnbBalance = () => {
  const { address } = useAccount()
  const { status, data, mutate } = useSWR([address, 'bnbBalance'], async () => {
    return bscRpcProvider.getBalance(address)
  })

  return { balance: data || Zero, fetchStatus: status, refresh: mutate }
}

export const useGetCakeBalance = () => {
  const { chain } = useNetwork()
  const chainId = getChainId(chain);
  const { balance, fetchStatus } = useTokenBalance(SWAP[chainId]?.address)

  // TODO: Remove ethers conversion once useTokenBalance is converted to ethers.BigNumber
  return { balance: EthersBigNumber.from(balance.toString()), fetchStatus }
}

export default useTokenBalance
